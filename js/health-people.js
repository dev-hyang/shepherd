import { isOwner } from "./core/auth.js";
import { t } from "./core/i18n.js";
import { S } from "./core/state.js";
import { toast } from "./core/util.js";
import * as hl from "./hl.js";
import { closeSheet, openForm } from "./sheet.js";
import { render } from "./views.js";

/* ============ 家人档案：没有账号的人（爷爷奶奶、外公外婆……），由家主代为记录 ============
   表 hl_people 由 baby-log/supabase/migrations/030_shepherd_hl_people.sql 建立；他们名下的健康记录 subject = "p:<id>"，
   只有家主看得到（数据库策略挡着，普通成员连这个人都不会出现在人员列表里）。
   他们本人以后登录、认领自己的档案是下一个版本的事。 */
const RELATIONS = [["grandfather_p", "爷爷"], ["grandmother_p", "奶奶"], ["grandfather_m", "外公"], ["grandmother_m", "外婆"], ["other", "其他家人"]];
const relLabel = r => (RELATIONS.find(x => x[0] === r) || [])[1] || "";
/** 能不能添加：家主，并且 030 已执行 */
const canAdd = () => isOwner();

function openPerson(p, onDone){
  if (!S.hl.peopleOk) { toast(t("先在 Supabase 执行 baby-log 的 030_shepherd_hl_people.sql，然后刷新")); return; }
  const key = p ? "p:" + p.id : null, n = key ? hl.recordCount(key) : 0;
  openForm(p ? t("编辑家人") : t("添加家人"), [
    { k: "relation", label: "关系", type: "sel", opts: RELATIONS, redraw: true },
    { k: "name", label: "称呼", type: "text", ph: "例如：爷爷、外婆、张奶奶" },
    { k: "birth", label: "出生日期", type: "date", past: true, hint: "可不填；填了才能按年龄看正常范围" },
    { k: "hint", type: "html", html: () => `<p class="small muted" style="margin:0">${t("只有家主看得到这个人的健康记录；他们不需要登录。")}</p>` }
  ], { relation: p ? p.relation || "other" : "grandmother_m", name: p ? p.name : "", birth: p ? p.birth || "" : "" }, async d => {
    const name = (d.name || "").trim() || relLabel(d.relation) || t("家人");
    const row = await hl.save("people", { ...(p ? { id: p.id } : {}), name, relation: d.relation || "other", birth: d.birth || null });
    closeSheet(); toast(t("已保存"));
    if (onDone) onDone(row);
  }, p ? async () => {
    const msg = n ? t("删除「{name}」，并同时删除名下的 {n} 条健康记录？不能恢复。", { name: p.name, n }) : t("删除「{name}」？", { name: p.name });
    if (!confirm(msg)) return;
    await hl.removePerson(p.id); closeSheet(); toast(t("已删除"));
    if (onDone) onDone(null);
  } : null);
}

/** 档案页底部：家主可以添加家人；看的是家人档案时可以改称呼 / 关系 / 生日、删除 */
function peopleBlockHTML(who){
  const edit = who.elder ? `<button class="ui-btn" data-hl="person-edit">${t("编辑家人信息")}</button>` : "";
  const add = canAdd() ? `<button class="ui-btn" data-hl="person-new">${t("＋ 添加家人")}</button>` : "";
  const note = who.elder ? `<p class="small muted">${t("这是家人档案：只有家主看得到，他们不用登录。")}</p>` : "";
  return `${note}${edit || add ? `<div class="ui-acts btns">${edit}${add}</div>` : ""}`;
}

/** 点击处理：返回 true 表示已处理 */
function personAct(act, ui){
  if (act === "person-new") { openPerson(null, row => { if (row) { ui.who = "p:" + row.id; ui.view = "profile"; } render(); }); return true; }
  if (act === "person-edit") {
    const w = hl.person(ui.who), p = w && S.hl.people.find(x => x.id === w.pid);
    if (p) openPerson(p, row => { if (!row) ui.who = null; render(); });
    return true;
  }
  return false;
}

export { peopleBlockHTML, personAct, canAdd };
