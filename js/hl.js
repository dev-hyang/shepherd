import { SB, memberName } from "./core/auth.js";
import { t } from "./core/i18n.js";
import { S } from "./core/state.js";
import { ageYears } from "./health-lib.js";
import { readPaged, toast } from "./core/util.js";

/* ============ 家人健康 · 数据层（在线优先） ============
   表由 baby-log/supabase/migrations/026_shepherd_health.sql 建立；表不存在时 S.hl.error = "missing"，只有健康页提示，其余照常。
   家人之间全部可见（同一家庭的 active 成员读写这家人的健康记录；没家庭时只有自己）。family_id 由数据库的守卫触发器填。
   数据量小（一家人一年几十次就诊、几百条化验和测量）：登录后整批读进内存（readPaged，不被 1000 行截断），在内存里算走势和待办。
   孩子：列表读小月亮的 children 表（没有就读 families.settings.children），身高体重读 entries 里 type = 'baby' 的记录，只读。
   这里不和爱家小助手关联：那是另一个 Supabase 项目。 */
S.hl = { loaded: false, error: null, people: [], peopleOk: false, profiles: [], visits: [], labs: [], measures: [], templates: [], activity: [], plansOk: false, kids: [], growth: {} };

const TABLES = { profiles: "hl_profiles", visits: "hl_visits", labs: "hl_labs", measures: "hl_measures" };
/* 阶段 2–4（迁移 027）：自建模版、训练 / 饮食记录。没建这两张表时 plansOk = false：内置模版照常能看，只是不能记录；026 的功能不受影响 */
const PLAN_TABLES = { templates: "hl_templates", activity: "hl_activity" };
/* 家人档案（迁移 030）：没有账号的人（爷爷奶奶等），只有家主能读写；subject = "p:<hl_people.id>"。表没建时 peopleOk = false，只是不能添加 */
const PEOPLE_TABLE = "hl_people";
const ALL_TABLES = { ...TABLES, ...PLAN_TABLES, people: PEOPLE_TABLE };
const me = () => S.user.id;
const missingTable = err => err && (err.code === "42P01" || err.code === "PGRST205" || /schema cache|does not exist/i.test(err.message || ""));
async function run(p, msg){ const { data, error } = await p; if (error) { console.error(error); toast(t(msg || "云端保存失败") + (error.message ? "：" + String(error.message).slice(0, 80) : "")); throw error; } return data; }
/** 这家人的行：family_id = 我的家庭，或者我自己记的（没家庭时、或者加入家庭前记的） */
const scope = q => (S.family ? q.or(`family_id.eq.${S.family.id},created_by.eq.${me()}`) : q.eq("created_by", me()));

async function loadHealth(){
  if (!S.user || S.user.is_anonymous) return;
  S.hl.error = null;
  const order = { profiles: "subject", visits: "day", labs: "day", measures: "day" };
  const res = await Promise.all(Object.entries(TABLES).map(([k, tb]) => readPaged(() => scope(SB.client.from(tb).select("*")).order(order[k]).order("id"))));
  const bad = res.find(r => r.error);
  if (bad) { console.error(bad.error); S.hl.error = missingTable(bad.error) ? "missing" : "error"; S.hl.loaded = false; return; }
  Object.keys(TABLES).forEach((k, i) => { S.hl[k] = res[i].data || []; });
  // 训练 / 饮食记录只读近 400 天（够算走势和本周），自建模版全读
  const since = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
  const [tp, ac] = await Promise.all([
    readPaged(() => scope(SB.client.from(PLAN_TABLES.templates).select("*")).order("name").order("id")),
    readPaged(() => scope(SB.client.from(PLAN_TABLES.activity).select("*")).gte("day", since).order("day").order("id"))
  ]);
  S.hl.plansOk = !tp.error && !ac.error;
  if (!S.hl.plansOk) console.warn("[health] 027 not applied?", (tp.error || ac.error).message);
  S.hl.templates = tp.data || []; S.hl.activity = ac.data || [];
  const pp = await readPaged(() => SB.client.from(PEOPLE_TABLE).select("*").order("created_at").order("id"));
  S.hl.peopleOk = !pp.error; S.hl.people = pp.data || [];
  await loadKids();
  S.hl.loaded = true;
}
/** 小月亮的孩子和成长记录（只读）。读不到（没家庭 / 表没建）就没有孩子，不算错误 */
async function loadKids(){
  S.hl.kids = []; S.hl.growth = {};
  if (!S.family) return;
  const st = S.family.settings || {};
  let kids = [];
  const r = await SB.client.from("children").select("id, name, birth, sort").eq("family_id", S.family.id).order("sort").order("id");
  if (!r.error && r.data && r.data.length) kids = r.data.map(c => ({ id: c.id, name: c.name || "", birth: c.birth || "" }));
  else kids = (Array.isArray(st.children) ? st.children : []).filter(c => c && c.id && !c.archived).map(c => ({ id: c.id, name: c.name || "", birth: c.birth || "" }));
  S.hl.kids = kids;
  if (!kids.length) return;
  const legacy = st.legacyChild || kids[0].id;
  const g = await readPaged(() => SB.client.from("entries").select("id, ts, data").eq("family_id", S.family.id).eq("type", "baby").eq("deleted", false).order("ts").order("id"));
  if (g.error) { console.warn("[health] growth", g.error.message); return; }
  for (const e of g.data || []) {
    const d = e.data || {}, kg = +d.weight || null, cm = +d.length || null; if (!kg && !cm) continue;
    const cid = d.child && kids.some(k => k.id === d.child) ? d.child : legacy;
    const day = new Date(+e.ts).toISOString().slice(0, 10);
    (S.hl.growth[cid] ||= []).push({ day, weight_kg: kg, height_cm: cm });
  }
}

/* ---- 家里的人：我 → 其他大人 → 家人档案（家主才看得到）→ 孩子 ---- */
function people(){
  const out = [];
  if (S.user) out.push({ key: "u:" + me(), name: memberName(me()), kid: false, me: true });
  for (const uid of Object.keys(S.members || {})) if (uid !== (S.user && S.user.id)) out.push({ key: "u:" + uid, name: memberName(uid), kid: false });
  for (const x of S.hl.people) out.push({ key: "p:" + x.id, name: x.name || t("家人"), kid: false, elder: true, birth: x.birth || "", relation: x.relation || "", pid: x.id });
  for (const k of S.hl.kids) out.push({ key: "c:" + k.id, name: k.name || t("孩子"), kid: true, birth: k.birth });
  return out;
}
const person = key => people().find(p => p.key === key) || null;
/** 这个人的性别 / 年龄（给化验默认范围用）；档案里没填就是 undefined */
function labCtxOf(key){
  const w = person(key) || {}, p = (profileOf(key) || {}).data || {};
  return { sex: p.sex, age: ageYears(w.kid || w.elder ? w.birth : p.birth, S.day) };
}
/** 头像（emoji）：孩子按性别 👧 / 👦；家人档案按关系（爷爷外公 👴、奶奶外婆 👵），其他按档案里填的性别；没填就用中性的 */
function avatarOf(p){
  const sex = ((profileOf(p.key) || {}).data || {}).sex;
  if (p.kid) return sex === "f" ? "👧" : sex === "m" ? "👦" : "🧒";
  if (p.elder) return /^grandmother/.test(p.relation) ? "👵" : /^grandfather/.test(p.relation) ? "👴" : sex === "f" ? "👵" : sex === "m" ? "👴" : "🧓";
  return sex === "f" ? "👩" : sex === "m" ? "👨" : "🧑";
}
const profileOf = key => S.hl.profiles.find(p => p.subject === key) || null;
/** 这个人的全部记录（给 health-lib 用） */
function dataOf(key){
  const kidId = key.startsWith("c:") ? key.slice(2) : null;
  return {
    visits: S.hl.visits.filter(x => x.subject === key), labs: S.hl.labs.filter(x => x.subject === key),
    measures: S.hl.measures.filter(x => x.subject === key), growth: kidId ? S.hl.growth[kidId] || [] : [],
    activity: S.hl.activity.filter(x => x.subject === key)
  };
}

/* ---- 写：成功后更新内存 ---- */
const put = (list, row) => { const i = list.findIndex(x => x.id === row.id); if (i >= 0) list[i] = row; else list.push(row); return row; };
async function save(kind, row){
  const tb = ALL_TABLES[kind], body = { ...row }; delete body.family_id; delete body.created_by; delete body.created_at; delete body.updated_at;
  // 迁移 028 没执行时就诊表没有 place / location / ai 三列：去掉再存一次（只是这三项不保存），并提示一次
  const go = b => (row.id ? SB.client.from(tb).update(b).eq("id", row.id).select().single() : SB.client.from(tb).insert(b).select().single());
  let r = await go(body);
  if (r.error && kind === "visits" && /place|location|ai|column/i.test(r.error.message || "") && ("place" in body || "location" in body || "ai" in body)) {
    const b2 = { ...body }; delete b2.place; delete b2.location; delete b2.ai;
    r = await go(b2);
    if (!r.error && !S.hl.warned028) { S.hl.warned028 = true; toast(t("地点和 AI 解读没存上：请在 Supabase 执行 baby-log 的 028_shepherd_visit_place_ai.sql")); }
  }
  const data = await run(Promise.resolve(r));
  return put(S.hl[kind], data);
}
async function saveMany(kind, rows){
  if (!rows.length) return [];
  const data = await run(SB.client.from(ALL_TABLES[kind]).insert(rows).select());
  for (const r of data || []) put(S.hl[kind], r);
  return data || [];
}
async function remove(kind, id){
  await run(SB.client.from(ALL_TABLES[kind]).delete().eq("id", id), "删除失败");
  S.hl[kind] = S.hl[kind].filter(x => x.id !== id);
  if (kind === "visits") S.hl.labs = S.hl.labs.map(x => (x.visit_id === id ? { ...x, visit_id: null } : x));   // 和数据库的 on delete set null 一致
}
async function saveProfile(key, data){
  const cur = profileOf(key);
  return save("profiles", cur ? { ...cur, data } : { subject: key, data });
}

/* ---- 实时：家人在别的设备上改了 ---- */
function attachRealtime(ch, onChange){
  const wanted = Object.entries(ALL_TABLES).filter(([k]) => (k === "people" ? S.hl.peopleOk : k in TABLES || S.hl.plansOk));
  for (const [k, tb] of wanted) ch.on("postgres_changes", { event: "*", schema: "public", table: tb }, payload => {
    if (payload.eventType === "DELETE") { const o = payload.old || {}; S.hl[k] = S.hl[k].filter(x => x.id !== o.id); }
    else if (payload.new && payload.new.id) put(S.hl[k], payload.new);
    onChange();
  });
}

/** 删一份家人档案：连同它名下的全部健康记录一起删（调用前已让用户确认） */
async function removePerson(id){
  const key = "p:" + id;
  for (const k of ["activity", "labs", "visits", "measures", "profiles"]) {
    await run(SB.client.from(ALL_TABLES[k]).delete().eq("subject", key), "删除失败");
    S.hl[k] = S.hl[k].filter(x => x.subject !== key);
  }
  await remove("people", id);
}
const recordCount = key => ["visits", "labs", "measures", "activity"].reduce((n, k) => n + S.hl[k].filter(x => x.subject === key).length, 0);

export { loadHealth, people, person, avatarOf, labCtxOf, profileOf, dataOf, save, saveMany, remove, saveProfile, attachRealtime, removePerson, recordCount };
