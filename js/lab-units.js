/* ============ 化验单位换算 · 纯逻辑（不碰 DOM / 网络，tests/lab-units.test.mjs 有单测） ============
   中国的化验单用 SI 单位（胆固醇 mmol/L、肌酐 µmol/L、血红蛋白 g/L…），美国的用传统单位（mg/dL、g/dL…）。
   内置项目（data/health-ref.js 的 LABS）的单位和默认范围是美制；这里按「所选单位」（us / metric）把读到的数值、单位、参考范围一起换算：
   - 单子上写的单位认得 → 换成所选单位的数值和范围；
   - 单位没写：只对换算倍数很大的项目（胆固醇、血糖、肌酐、血红蛋白…），按数值大小猜；猜不出就当美制；
   - 单位认不得 / 不是内置项目 → 原样不动。
   牧羊人和家庭学堂同一份（check-shared.mjs 会比）。 */
import { LABS } from "./data/health-ref.js";

/* 公制单位：code → [公制单位, 1 个公制单位 = 多少美制单位]。没列出的项目两边单位相同 */
const M = {
  total_chol: ["mmol/L", 38.67], ldl: ["mmol/L", 38.67], hdl: ["mmol/L", 38.67], non_hdl: ["mmol/L", 38.67], vldl: ["mmol/L", 38.67],
  trig: ["mmol/L", 88.57], glucose: ["mmol/L", 18.016], bun: ["mmol/L", 2.801], calcium: ["mmol/L", 4.008],
  creatinine: ["µmol/L", 1 / 88.4], bilirubin: ["µmol/L", 1 / 17.104], uric: ["µmol/L", 1 / 59.48],
  protein: ["g/L", 0.1], albumin: ["g/L", 0.1], hgb: ["g/L", 0.1], mchc: ["g/L", 0.1],
  vit_d: ["nmol/L", 1 / 2.496], b12: ["pmol/L", 1.355], iron: ["µmol/L", 5.587], ft4: ["pmol/L", 1 / 12.87]
};
const SAME = v => v;
/* 另一些常见写法（换成美制数值的函数）；单位写法先经 normU 统一 */
const EXTRA = {
  hct: [["l/l", v => v * 100]], crp: [["mg/dl", v => v * 10]], a1c: [["mmol/mol", v => v / 10.929 + 2.15]],
  wbc: [["109/l", SAME], ["10e9/l", SAME], ["k/µl", SAME]], plt: [["109/l", SAME], ["10e9/l", SAME], ["k/µl", SAME]], rbc: [["1012/l", SAME], ["10e12/l", SAME], ["m/µl", SAME]],
  ferritin: [["µg/l", SAME]], psa: [["µg/l", SAME]], tsh: [["µiu/ml", SAME], ["miu/l", SAME]]
};
const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
const normU = u => String(u || "").toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => SUP[c]).replace(/[μ]/g, "µ").replace(/[\s×^*]+/g, "")
  .replace(/^u(mol|g|iu)/, "µ$1").replace("mg/100ml", "mg/dl").replace("毫摩尔/升", "mmol/l").replace("微摩尔/升", "µmol/l").replace("克/升", "g/l").replace("毫克/分升", "mg/dl");
const sig = v => (v == null ? null : Number((+v).toPrecision(3)));

/** 单子上的单位 → { to: 换成美制数值的函数, us: 本来就是美制单位吗 }；认不得返回 null */
function kindOf(code, unit){
  const u = normU(unit), ref = LABS[code]; if (!ref || !u) return null;
  if (u === normU(ref.unit)) return { to: SAME, us: true };
  if (M[code] && u === normU(M[code][0])) return { to: v => v * M[code][1], us: false };
  const e = (EXTRA[code] || []).find(x => x[0] === u);
  return e ? { to: e[1], us: false } : null;
}
const fromUs = (code, v, sys) => (v == null ? null : sys === "metric" && M[code] ? v / M[code][1] : v);
/** 这一项在所选单位下显示用的单位 */
const labUnit = (code, sys) => (sys === "metric" && M[code] ? M[code][0] : LABS[code] ? LABS[code].unit : "");
/* 成人按性别不同的常见参考范围（美制单位，[low, high]，null = 没有这一侧）；没列出的项目男女一样（用 LABS 里的）。
   来源：常见化验室（Roche / Mayo 等）成人范围的共同取值；各家略有差异，单子上印了范围就以单子为准。 */
const BY_SEX = {
  hdl: { m: [40, null], f: [50, null] }, hgb: { m: [13.5, 17.5], f: [12, 15.5] }, hct: { m: [41, 53], f: [36, 46] }, rbc: { m: [4.5, 5.9], f: [4.1, 5.1] },
  creatinine: { m: [0.7, 1.3], f: [0.6, 1.1] }, uric: { m: [3.4, 7], f: [2.4, 6] }, ferritin: { m: [24, 336], f: [11, 307] }, iron: { m: [65, 175], f: [50, 170] },
  alt: { m: [0, 41], f: [0, 33] }, ast: { m: [0, 40], f: [0, 32] }, alp: { m: [40, 129], f: [35, 104] }
};
/** 内置默认单位和参考范围（按所选单位）。who = { sex: "f" | "m" | …, age }：成人按性别取范围；未满 18 岁没有通用默认范围（孩子各年龄差别大），只用单子上印的 */
function labDefaults(code, sys, who = {}){
  const x = LABS[code]; if (!x) return null;
  const kid = who.age != null && who.age < 18, bs = BY_SEX[code] && BY_SEX[code][who.sex];
  const lo = kid ? null : bs ? bs[0] : x.low, hi = kid ? null : bs ? bs[1] : x.high;
  return { unit: labUnit(code, sys), low: lo == null ? null : sig(fromUs(code, lo, sys)), high: hi == null ? null : sig(fromUs(code, hi, sys)) };
}
/** 单位没写时，按数值离哪种单位的常见范围更近来猜（只对倍数 ≥ 8 的项目）；猜不出返回 null */
function guessKind(code, value){
  const ref = LABS[code], m = M[code]; if (!ref || !m || !(m[1] >= 8 || m[1] <= 1 / 8) || !(value > 0)) return null;
  const mid = ref.low != null && ref.high != null ? (ref.low + ref.high) / 2 : ref.high != null ? ref.high / 2 : ref.low * 1.5;
  if (!(mid > 0)) return null;
  const dUs = Math.abs(Math.log(value / mid)), dMetric = Math.abs(Math.log(value * m[1] / mid));
  return dMetric < dUs ? { to: v => v * m[1], us: false } : { to: SAME, us: true };
}

/** 换算一项化验：code 是内置代码（没有就原样返回）；返回 { value, unit, lo, hi, converted }，converted = 数值被改过 */
function convertLab(code, value, unit, lo, hi, sys){
  const same = { value, unit: unit || "", lo, hi, converted: false };
  if (!LABS[code] || value == null) return same;
  const k = unit ? kindOf(code, unit) : guessKind(code, +value);
  if (!k) return same;   // 单位认不得 / 没写又猜不出：不乱换（当作已经是所选单位）
  const to = target => (v => (v == null ? null : sig(fromUs(code, k.to(+v), target))));
  const f = to(sys), outUnit = labUnit(code, sys), changed = !k.us || (sys === "metric" && !!M[code]);
  return { value: f(value), unit: outUnit, lo: f(lo), hi: f(hi), converted: changed && normU(unit) !== normU(outUnit) };
}

/* ---- 化验单上的名字 → 内置代码 ---- */
const norm = x => String(x || "").toLowerCase().replace(/[^a-z0-9一-鿿]+/g, " ").trim();
const isCjk = s => /[一-鿿]/.test(s);
/** 先整名对：英文名、中文名、alias、代码；再按最长的 alias 包含（英文按词，中文按字）；对不上返回 "" */
function labCodeOf(name, code){
  if (code && LABS[code]) return code;
  const n = norm(name); if (!n) return "";
  const names = c => [c, LABS[c].en, LABS[c].name, ...(LABS[c].alias || [])].map(norm);
  for (const c of Object.keys(LABS)) if (names(c).includes(n)) return c;
  let best = "", len = 0;
  for (const c of Object.keys(LABS)) for (const a of names(c)) {
    const ok = isCjk(a) ? a.length >= 2 && n.includes(a) : a.length > 2 && (` ${n} `).includes(` ${a} `);
    if (ok && a.length > len) { best = c; len = a.length; }
  }
  return best;
}

export { convertLab, labDefaults, labUnit, labCodeOf, normU };
