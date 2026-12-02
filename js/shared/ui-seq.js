/* 上一个 / 下一个（统一控件）：在详情页里接着看清单里的前一条 / 后一条，不用退回清单再找。
 * 【母版在 home-pantry/shared/】姊妹站要用时各留逐字相同的副本 js/shared/ui-seq.js（到时在 check-shared.mjs 的 MOTHERS 登记）。
 * 文件不引用站内模块：翻译好的文字、怎么跳转都由调用方传进来。样式在 shared/ui.css 的 .ui-seq*。
 *
 * 用法：
 *   清单 → 详情：进详情的那一刻 seqSave(key, 清单当前完整的、按画出来的顺序排好的 id 列表)
 *     （要存完整结果，不是「继续加载」截断后画出来的那一部分；进详情不是从这张清单来的就 seqClear(key)）
 *   服务器分页的清单：seqSave(key, ids, 还有下一页吗)；详情页 seqNav(…, has, seqHasMore(key))；到已读的最后一条时「下一个」带 labels.moreHash（调用方去读下一页再跳）
 *   详情页：const nav = seqNav(seqLoad(key), id, has)   // has(id) = 这条还在不在（别处删了就跳过）；清单里没有这条 → null，不显示
 *     seqHTML(nav, { prev, next, group }, variant, hashOf)  // variant = "card"（名称卡里，电脑）| "bar"（手机底部悬浮条）；hashOf(id) → 详情页网址
 *   启动一次：seqBind((网址) => 跳转)                     // 全站启动一次：点按钮 + 键盘 ← →（输入框里不触发）
 * 快照存在 sessionStorage（刷新详情页还在），读写失败退回内存。 */
const PREFIX = "hmh-seq:", MAX = 5000;
const mem = new Map();
/** 清单还有没读完的下一页（花费 / 收入这类服务器分页的清单）：翻到已读到的最后一条时，「下一个」改成「再读一页」 */
export const SEQ_MORE = "more";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function seqSave(key, ids, more = false) {
  const list = Array.isArray(ids) ? ids.slice(0, MAX) : [];
  mem.set(key, list); mem.set(key + ":more", !!more);
  try { sessionStorage.setItem(PREFIX + key, JSON.stringify(list)); sessionStorage.setItem(PREFIX + key + ":more", more ? "1" : ""); } catch { /* 存不了就只留内存 */ }
}
export function seqClear(key) { mem.delete(key); mem.delete(key + ":more"); try { sessionStorage.removeItem(PREFIX + key); sessionStorage.removeItem(PREFIX + key + ":more"); } catch { /* 忽略 */ } }
export function seqHasMore(key) {
  if (mem.has(key + ":more")) return mem.get(key + ":more");
  try { return sessionStorage.getItem(PREFIX + key + ":more") === "1"; } catch { return false; }
}
export function seqLoad(key) {
  if (mem.has(key)) return mem.get(key);
  try { const v = JSON.parse(sessionStorage.getItem(PREFIX + key) || "null"); if (Array.isArray(v)) { mem.set(key, v); return v; } } catch { /* 忽略 */ }
  return [];
}

/** 当前这条在快照里的位置和前后各一条；has 过滤掉已经不存在的；当前这条不在快照里 / 快照太短（< 2 条）→ null */
export function seqNav(ids, id, has = () => true, more = false) {
  if (!Array.isArray(ids) || !ids.includes(id)) return null;
  const list = ids.filter((x) => x === id || has(x)), i = list.indexOf(id);
  if (list.length < 2) return null;
  const last = i === list.length - 1;
  return { prev: i > 0 ? list[i - 1] : null, next: !last ? list[i + 1] : more ? SEQ_MORE : null, index: i, total: list.length, more: !!more };
}

/** labels = { prev, next, group }（都是调用方翻译好的文字，如「上一件」「下一件」「在当前清单里切换物品」）；
 *  hashOf(id) = 这条详情页的网址（#/item/xx），写在按钮的 data-seq-go 上，seqBind 的回调直接拿到它 */
export function seqHTML(nav, labels, variant = "card", hashOf = (id) => id) {
  if (!nav) return "";
  const sm = variant === "bar" ? "" : " data-size=\"sm\"";   // 名称卡里和旁边的 ⋯ 按钮同一个小号；手机浮条用默认高度
  const target = (id) => (id === SEQ_MORE ? labels.moreHash || "#seq-more" : hashOf(id));
  const btn = (dir, id, label, sym) => `<button type="button" class="ui-btn" data-tone="ghost"${sm} data-seq-dir="${dir}"${id ? ` data-seq-go="${esc(target(id))}"` : " disabled"} aria-label="${esc(label)}" title="${esc(label)}">${sym}</button>`;
  return `<div class="ui-seq" data-variant="${variant === "bar" ? "bar" : "card"}" role="group" aria-label="${esc(labels.group || "")}">${btn("prev", nav.prev, labels.prev, "‹")}<span class="ui-seq-n" aria-live="polite">${nav.index + 1} / ${nav.total}${nav.more ? "+" : ""}</span>${btn("next", nav.next, labels.next, "›")}</div>`;
}

/** 启动一次：点按钮、键盘 ← →（输入框 / 下拉 / 带修饰键时不触发）都调 onGo(网址) */
export function seqBind(onGo) {
  if (typeof document === "undefined" || window.__uiSeqBound) return;
  window.__uiSeqBound = true;
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-seq-go]"); if (!b || b.disabled) return;
    e.preventDefault(); onGo(b.dataset.seqGo);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    const el = e.target; if (el?.closest?.("input, textarea, select, [contenteditable], dialog, [role=dialog]")) return;
    const b = document.querySelector(`.ui-seq [data-seq-dir="${e.key === "ArrowLeft" ? "prev" : "next"}"][data-seq-go]`);
    if (b) { e.preventDefault(); onGo(b.dataset.seqGo); }
  });
}
