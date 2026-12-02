/* 从详情回到清单：恢复刚才的滚动位置（健康 → 就诊 / 化验）。
 * rememberScroll(key) 在点进详情前记一下；restoreScrollFor(key) 在清单画完后恢复，返回 true = 有位置可恢复。
 * 页面是分批加载的，返回那一刻页面可能还不够高：每一帧试一次，到位（或试满 ~0.5 秒）就停；用户自己开始滚动 / 触摸就立刻放手。 */
const mem = {};
const MAX_FRAMES = 30;

export function rememberScroll(key) { mem[key] = window.scrollY; }

export function restoreScrollFor(key) {
  const y = mem[key]; delete mem[key];
  if (!(y > 0)) return false;
  let tries = 0, stop = false;
  const off = () => { stop = true; window.removeEventListener("wheel", off); window.removeEventListener("touchstart", off); window.removeEventListener("keydown", off); };
  window.addEventListener("wheel", off, { passive: true }); window.addEventListener("touchstart", off, { passive: true }); window.addEventListener("keydown", off);
  const step = () => {
    if (stop) return;
    window.scrollTo(0, y);
    if (Math.abs(window.scrollY - y) > 2 && ++tries < MAX_FRAMES) requestAnimationFrame(step); else off();
  };
  requestAnimationFrame(step);
  return true;
}
