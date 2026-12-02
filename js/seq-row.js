/* 详情页的「上一个 / 下一个」两段 HTML（控件见 shared/ui-seq.js；母版在 home-pantry）：
 * row = 电脑上靠右的一行（手机上隐藏，见 app.css 的 .seq-row），bar = 手机底部浮条；快照里没有这条就都是空字符串。 */
import { seqHTML, seqLoad, seqNav } from "./shared/ui-seq.js";

export function seqPair(key, id, { hashOf, labels, has }) {
  const nav = seqNav(seqLoad(key), id, has);
  if (!nav) return { row: "", bar: "" };
  return { row: `<div class="seq-row">${seqHTML(nav, labels, "card", hashOf)}</div>`, bar: seqHTML(nav, labels, "bar", hashOf) };
}
