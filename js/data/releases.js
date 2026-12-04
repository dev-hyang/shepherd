/* ============ 发布日志的数据（我的 → 发布日志；新版本时今天页顶上提示几次） ============
   每次推送：升 APP_VERSION（js/core/config.js）并在最前面加一条，v 必须和 APP_VERSION 一样，否则今天页不提示。
   写给家人看的话：标题一句话，要点 1–4 条、每条一句，不写技术词。k：new 新功能 / better 改进 / fix 修复。
   页面和样式在 js/releases-ui.js（四个姊妹应用共用，别单独改）。 */
export const RELEASES = [
  { v: "2026-12-04.2", title: { zh: "内部整理：版本号检查脚本升级，页面没有变化", en: "Behind the scenes: version-check script upgraded; nothing changes on screen" }, items: [
    { k: "better", zh: "发布前的版本号检查脚本支持按月分文件的发布日志，和爱家小助手保持一致；页面和功能都没有变化。", en: "The pre-release version check now understands monthly release-note files, matching Home Pantry; nothing visible changes." },
  ] },
  { v: "2026-12-04.1", title: { zh: "新增「我的 → 姐妹站点」页，按 homeworks / sideworks 分组", en: "New Me → Sister sites page, grouped as homeworks / sideworks" }, items: [
    { k: "new", zh: "我的 → 姐妹站点：一个单独的页面，按 homeworks（家庭应用）和 sideworks（个人小工具）两组列出所有站点的链接。", en: "Me → Sister sites: a page of its own listing every site in two groups, homeworks (family apps) and sideworks (side projects)." },
    { k: "better", zh: "右上角的应用切换里不再有「稻种账本」（它归到 sideworks 了），在姐妹站点页里还能找到。", en: "Rice Seed Ledger no longer appears in the top-right app switcher (it now lives in sideworks); find it on the Sister sites page." },
    { k: "better", zh: "原来「我的」页底部的姐妹应用列表，换成一行进入新页面的入口。", en: "The sister-app list at the bottom of Me is now a single row that opens the new page." },
  ] },
  { v: "2026-12-02.1", title: { zh: "就诊详情：可以直接看上一次、下一次；返回清单回到原位", en: "Visit details: jump to the previous or next visit; going back keeps your place" }, items: [
    { k: "new", zh: "从健康 → 就诊的清单点进某次就诊后，页面右上（手机在屏幕下方）多了「‹ 3 / 12 ›」，一点就能接着看清单里的上一次、下一次，顺序和你进来时的搜索、筛选、排序一致。", en: "After opening a visit from Health → Visits, a ‹ 3 / 12 › control appears at the top right (at the bottom of the screen on a phone): tap it to move to the previous or next visit in the same searched, filtered, sorted list." },
    { k: "fix", zh: "从就诊或化验详情返回清单时，回到刚才看的位置，不再跳到最顶上。", en: "Going back from a visit or lab detail now returns you to where you were in the list instead of the very top." }
  ] },
  { v: "2026-11-30.2", title: { zh: "修复任务表单里下拉的文字被切掉", en: "Fixed dropdown text being clipped in the task form" }, items: [
    { k: "fix", zh: "新建 / 编辑任务时，大类、小类下拉里的文字现在上下居中，不再被框的下边遮住一部分。", en: "Category and Subcategory text in the task form is now vertically centered and no longer cut off." }
  ] },
  { v: "2026-11-30.1", title: { zh: "新建任务表单分段；本周要做的任务出现在任务首页", en: "Task form split into sections; this-week tasks show on the Tasks home" }, items: [
    { k: "better", zh: "新建 / 编辑任务的表单按「基本信息、分类、时间、重复、提醒、小步骤与备注」分段，大类、小类、类型改成统一的下拉。", en: "The task form is now split into sections, with Category, Subcategory and Type as dropdowns." },
    { k: "fix", zh: "选了「本周内 / 本月内」的任务，现在也会出现在任务首页的「今天要做」里。", en: "Tasks set to \"this week\" or \"this month\" now also appear under \"Today\" on the Tasks home." }
  ] },
  { v: "2026-11-29.4", title: { zh: "头像跟着性别；化验默认范围按性别和年龄", en: "Avatars follow gender; lab ranges by sex and age" }, items: [
    { k: "fix", zh: "健康页选人的头像按性别显示：女孩 / 男孩、爷爷外公 / 奶奶外婆、男 / 女（档案里填了性别）。", en: "Person avatars on the Health page now follow gender (girl / boy, grandpa / grandma, man / woman)." },
    { k: "better", zh: "化验单上没印参考范围时，成人按性别给默认范围（比如 HDL 女性 ≥ 50、男性 ≥ 40，血红蛋白、肌酐、尿酸等也分男女）；未满 18 岁不再套成人范围，只看单子上印的。", en: "When a report prints no reference range, adults get sex-specific defaults (e.g. HDL ≥ 50 for women, ≥ 40 for men); under 18 no adult default is applied." }
  ] },
  { v: "2026-11-29.3", title: { zh: "中文化验单自动换算单位", en: "Chinese lab reports are converted to your units" }, items: [
    { k: "fix", zh: "扫描录入中文体检 / 化验单时，会按你选的单位（美制 / 公制）自动换算数值和参考范围，不再把 mmol/L 的数字当成 mg/dL 记下来。", en: "Scanning a Chinese lab report now converts values and reference ranges to your unit setting, instead of storing mmol/L numbers as mg/dL." },
    { k: "better", zh: "能认出更多中文化验项目名（甘油三酯、肌酐、谷丙转氨酶等）；换算过的项目会在核对页标出单子上的原数值。", en: "Recognizes more Chinese test names, and shows the originally printed value on the review page for converted rows." }
  ] },
  { v: "2026-11-29.2", title: { zh: "内部整理（界面和用法不变）", en: "Behind-the-scenes tidy-up (no change to how it looks or works)" }, items: [
    { k: "better", zh: "同步了下拉框的内部小改动；界面和操作都和上一版一样。", en: "Synced a small internal change to dropdowns; nothing changes in how the app looks or works." }
  ] },
  { v: "2026-11-29.1", title: { zh: "备份里带上家人档案", en: "Backups now include family profiles" }, items: [
    { k: "better", zh: "家主做全家备份、还原时，会带上新添加的家人档案（爷爷奶奶等）和他们的健康记录。", en: "The owner's family backup and restore now include the added family profiles (grandparents etc.) and their health records." }
  ] },
  { v: "2026-11-28.3", title: { zh: "健康：可以添加没有账号的家人", en: "Health: add family members who don't have an account" }, items: [
    { k: "new", zh: "家主可以在健康页添加爷爷、奶奶、外公、外婆等家人，帮他们记就诊、化验和测量。", en: "The family owner can add grandparents and other relatives in Health and keep their visits, labs and measurements for them." },
    { k: "new", zh: "这些家人的健康记录只有家主看得到，其他家人看不到；他们自己不需要登录。", en: "Their health records are visible only to the owner, and they don't need to sign in." },
    { k: "better", zh: "使用前要先在 Supabase 执行 030 迁移，没执行时其他功能不受影响。", en: "Run migration 030 in Supabase first; everything else keeps working until then." }
  ] },
  { v: "2026-11-28.2", title: { zh: "内部整理（界面和用法不变）", en: "Behind-the-scenes tidy-up (no change to how it looks or works)" }, items: [
    { k: "better", zh: "整理了发布时的版本号检查；界面和操作都和上一版一样。", en: "Tidied up the release version checks; nothing changes in how the app looks or works." }
  ] },
  { v: "2026-11-28.1", title: { zh: "下拉框在屏幕上下放不下时自动调整", en: "Dropdowns now fit the screen" }, items: [
    { k: "better", zh: "下拉选项和「筛选」面板往下放不下时，会选上面或下面空间大的一边，并把框高缩到刚好放得下，选项多时框内出滚动条。", en: "Dropdowns and the filter panel open toward the side with more room and shrink to fit, scrolling inside when there are many options." }
  ] },
  { v: "2026-11-27.12", title: { zh: "⚙ 菜单上方放不下时向下展开", en: "The ⚙ menu opens downward when there's no room above" }, items: [
    { k: "fix", zh: "⚙ 菜单离屏幕顶部太近、上面放不下时，现在会改成向下展开，不再被顶部栏挡住或伸到屏幕外。", en: "When the ⚙ menu is too close to the top of the screen, it now opens downward instead of being hidden behind the top bar or running off screen." }
  ] },
  { v: "2026-11-27.11", title: { zh: "⚙ 菜单展开时显示在最上面", en: "The ⚙ menu now opens on top" }, items: [
    { k: "fix", zh: "点开顶部卡片下面的 ⚙ 后，菜单现在显示在最上层，不会再被上方的目录行 / 顶部小条挡住。", en: "The ⚙ menu under the top cards now opens above everything, instead of being cut off by the breadcrumb row or the top bar." }
  ] },
  { v: "2026-11-27.10", title: { zh: "「切换」视图按钮更好认", en: "The view switch button is easier to spot" }, items: [
    { k: "better", zh: "视图切换按钮前面加了「切换」小字和竖线，后面加了 ▾，一眼看出这是切换视图的按钮（和爱家小助手一样）。", en: "The view switch button now has a “Switch” label with a divider and a ▾, so it is clearly a view switcher (same as the Pantry app)." },
  ] },
  { v: "2026-11-27.9", title: { zh: "「今天」下面直接是四个页面；进度条慢慢走；轮播可绕回", en: "Today now holds its four pages directly; progress fills gradually; carousel wraps" }, items: [
    { k: "better", zh: "「目录」里不再有「习惯」这一层：今日打卡、回顾、记录、顶部卡片直接放在「今天」下面；路径栏和网址也跟着改成 今天 / 回顾 这样（旧网址仍能打开）。", en: "The Directory no longer has a Habits level: Check-in, Review, Records and Top cards sit directly under Today; the path bar and URLs follow (old URLs still work)." },
    { k: "fix", zh: "顶部卡片下面的进度横条现在是慢慢变长直到换下一张，而不是最后一下子变满。", en: "The progress dashes under the top cards now fill gradually before switching, instead of jumping to full at the end." },
    { k: "new", zh: "手指在最后一张卡片还往前滑，会回到第一张（在第一张往回滑则到最后一张）。", en: "Swiping forward on the last card wraps to the first (and backward on the first goes to the last)." }
  ] },
  { v: "2026-11-27.8", title: { zh: "记录点一行编辑、左滑删除；顶部卡片可循环、自动切换", en: "Tap a record to edit, swipe to delete; top cards loop and auto-advance" }, items: [
    { k: "better", zh: "今天页底部的记录和 习惯 / 记录：去掉每行的「编辑」「删除」按钮，改成点一行编辑、向左滑删除（任务那行是编辑任务、撤销完成）。", en: "In Today's records and Habits / Records the Edit and Delete buttons are gone: tap a row to edit, swipe left to delete (task rows: edit the task, undo completion)." },
    { k: "fix", zh: "吃药的记录不再显示「--:--」，也不再附带时间点。", en: "Medicine records no longer show --:-- or a time slot." },
    { k: "new", zh: "今天页顶部卡片下面有了 ‹ 进度横条 › ⚙：当前那条走满就自动换下一张，最后一张之后回到第一张；⚙ 里可选 5 / 10 / 15 / 30 秒、关闭自动切换，也能进「管理卡片」。", en: "Below the top cards: ‹ progress dashes › ⚙. The current dash fills and the next card appears, looping back after the last; ⚙ sets 5 / 10 / 15 / 30 s or turns it off, and opens Manage cards." },
    { k: "better", zh: "顶部卡片里的按钮行靠右对齐。", en: "The button row inside the top cards is right-aligned." },
    { k: "better", zh: "进度横条统一成一个控件：可以带序号（2 / 5）也可以不带，还能带 ‹ › 和 ⚙。", en: "The progress dashes are now one shared control: with or without a number (2 / 5), and optionally with ‹ › and ⚙." }
  ] },
  { v: "2026-11-27.7", title: { zh: "视图切换按钮前加了「切换」；两个视图用小药丸", en: "View-switch button says Switch; two views use a pill" }, items: [
    { k: "better", zh: "视图切换按钮前面加了小字「切换」，一眼看出这里可以切换。", en: "The view-switch button now has a small Switch label in front." },
    { k: "better", zh: "只有两个视图时（如 列表 / 时间轴）用并排的小药丸，两个以上才用下拉的切换条。", en: "With only two views (e.g. List / Timeline) a side-by-side pill is used; with more, the dropdown switch." }
  ] },
  { v: "2026-11-27.6", title: { zh: "记录列表统一成「列表 / 时间轴」", en: "Record lists unified as List / Timeline" }, items: [
    { k: "new", zh: "新增统一的记录列表（ui-reclist，样子取自宝宝日志）：每行「时间 · 色块 · 内容」，也可切换成带竖线和圆点的时间轴。", en: "New shared record list (ui-reclist, borrowed from Baby log): rows of time · colour · what, or a timeline with a line and dots." },
    { k: "better", zh: "今天页底部的「今天的记录」和 习惯 / 记录 都改用它，「表格」换成「列表」。", en: "Today's records and Habits / Records now use it; Table is replaced by List." }
  ] },
  { v: "2026-11-27.5", title: { zh: "今天页底部有了统一的「今天的记录」", en: "Today now ends with a unified Today's records list" }, items: [
    { k: "new", zh: "今天页最下面列出这一天做过的所有事：习惯、读经、祷告、完成的任务，按时间排，可以切换「表格 / 时间线」。", en: "The bottom of Today lists everything done that day — habits, reading, prayer, finished tasks — by time, as a Table or Timeline." },
    { k: "new", zh: "每一行都能「编辑」和「删除」；任务那一行是「编辑任务」和「撤销完成」。", en: "Every row can be edited and deleted; task rows offer Edit task and Undo." },
    { k: "better", zh: "「习惯 / 记录」里的每一行也多了「删除」。", en: "Rows in Habits / Records also gain a Delete button." }
  ] },
  { v: "2026-11-27.4", title: { zh: "习惯改名后，以前的记录保持当时的名字", en: "Renaming a habit no longer rewrites old records" }, items: [
    { k: "fix", zh: "每条打卡都会存下当时习惯的名字：比如以前吃「泰罗」、现在改成「布洛芬」，以前的记录仍然显示「泰罗」。", en: "Each check-in now stores the habit's name at the time: if you took Tylenol and later renamed it to Ibuprofen, old records still say Tylenol." },
    { k: "better", zh: "已经有的记录会在你下一次改名时，自动盖上改名前的名字；这次之前已经改过名的，需要在记录里手动改。", en: "Existing records get stamped with the old name the next time you rename; ones renamed before this update need a manual edit." },
    { k: "better", zh: "回顾里的「本周 / 4 周 / 12 周」改用视图切换条，去掉了「记录」按钮（用顶上的导航小卡片）。", en: "Review's This week / 4 weeks / 12 weeks uses the view switch; the Records button is gone (use the top nav cards)." },
    { k: "better", zh: "记录页去掉「补记」按钮，改用右下角的 ＋；「表格 / 时间线」也改成视图切换条。", en: "Records drops the Back-fill button for a + at the bottom right; Table / Timeline is now a view switch." }
  ] },
  { v: "2026-11-27.3", title: { zh: "今天 / 习惯拆成四个页面，顶上有导航小卡片", en: "Today / Habits split into four pages with top nav cards" }, items: [
    { k: "new", zh: "「习惯」下面现在有四个页面：今日打卡、回顾、记录、顶部卡片，每页最上面都有同一排导航小卡片，点一下就切换。", en: "Habits now has four pages — Check-in, Review, Records, Top cards — each with the same row of nav cards at the top." },
    { k: "better", zh: "进「习惯」（包括从今天页的卡片点进来）默认就是「今日打卡」；「目录」里也能看到这四页。", en: "Opening Habits (including from the Today cards) lands on Check-in; the Directory lists all four pages." },
    { k: "better", zh: "任务 / 计划里的「日 / 周 / 月」改用统一的视图切换条。", en: "Day / Week / Month in Tasks / Plan uses the shared view switch." }
  ] },
  { v: "2026-11-26.20", title: { zh: "筛选面板改成下拉，健康筛选合并成一条", en: "Filter panel uses dropdowns; Health filters merged into one bar" }, items: [
    { k: "better", zh: "各页的筛选面板里，每一项都改成「名字 + 下拉」，不再是一排按钮。", en: "In every filter panel each item is now a labelled dropdown instead of a row of chips." },
    { k: "better", zh: "健康页只有一条筛选栏：最左边是页面名（如「就诊」），然后是搜索框和「筛选」；人员、数值显示、类型、地点、排序等都在筛选面板里。", en: "Health has a single filter bar: page name (e.g. Visits) on the left, then search and Filter; person, value display, type, place and sort are all inside the panel." },
    { k: "better", zh: "去掉就诊页的「＋ 就诊」按钮，新增用右下角的 ＋。", en: "Removed the “+ Visit” button; use the + at the bottom right." }
  ] },
  { v: "2026-11-26.19", title: { zh: "目录按大类折叠", en: "Directory folds by section" }, items: [
    { k: "better", zh: "「目录」默认按大类收起：今天、任务、健康、祷告、我的；点右边的 › 展开其中一类，展开一类时其他的自动收起。", en: "Directory is collapsed by section by default (Today, Tasks, Health, Prayer, Me); tap › to expand one, which collapses the others." },
    { k: "better", zh: "点大类名字直接去那一页；当前页打勾，所在的大类用强调色提示。", en: "Tap a section name to open that page; the current page is checked and its section is tinted." }
  ] },
  { v: "2026-11-26.18", title: { zh: "视图切换改成和爱家小助手一样的按钮", en: "View switch now matches the pantry app" }, items: [
    { k: "better", zh: "「回顾 / 今日打卡」「行 / 时间线」「按天 / 按月」「分析范围」都换成统一的视图切换按钮：靠右的深色圆角按钮，点开选一种，选完收起。", en: "Review / Daily, Rows / Timeline, By day / month and analysis scope use one shared view-switch button: a dark rounded button on the right; pick a view and it closes." }
  ] },
  { v: "2026-11-26.17", title: { zh: "其他表单也按新版式排：日期、数字两两一行", en: "Other forms use the new layout: dates and numbers pair up" }, items: [
    { k: "better", zh: "任务、就诊、化验、测量、训练等表单：日期、时间、数字、下拉这类短字段两两一行（手机也是），少选项的用一排切换条。", en: "Task, visit, lab, measurement and workout forms: short fields (date, time, number, dropdown) pair up on one row, also on phones; short choices use one-row switches." }
  ] },
  { v: "2026-11-26.16", title: { zh: "习惯表单重新排版，表单控件统一", en: "Habit form re-laid out; form controls unified" }, items: [
    { k: "better", zh: "新增 / 编辑习惯：「每周 [3] 次」「每次 [30] 分钟」这类数字写成一行，同类的在电脑上并排；种类、服药时机改成下拉；每天 / 每周、仅自己 / 家人可见、周一到周日用一排切换条。", en: "New / edit habit: numbers read as one line (“Week [3] times”) and pair up on desktop; kind and timing are dropdowns; day/week, privacy and weekdays use one-row switches." },
    { k: "better", zh: "所有表单的输入框、下拉、选项按钮用同一个圆角和高度；选项很多的下拉可以打字搜索。", en: "All forms share one corner radius and height for inputs, dropdowns and option buttons; long dropdowns are searchable." },
    { k: "fix", zh: "英文界面的目录补上翻译。", en: "Directory labels are now translated in English." }
  ] },
  { v: "2026-11-26.15", title: { zh: "搜索、筛选、目录按钮和爱家小助手统一", en: "Search, Filter and Directory buttons match the pantry app" }, items: [
    { k: "better", zh: "搜索框、「筛选」和「目录」按钮一样高、一样的圆角和线条图标；筛选里选了几项，用小圆标显示个数。", en: "Search box, Filter and Directory buttons share one height, radius and line icons; the number of active filters shows as a small badge." },
    { k: "better", zh: "筛选面板和目录面板都有标题行；目录里当前页打勾。", en: "Filter and Directory panels have a title row; the current page is checked in Directory." }
  ] },
  { v: "2026-11-26.14", title: { zh: "路径栏统一：目录列全站页面，网址与路径一致，后退键可用", en: "Unified path bar: full-site Directory, URLs match the path, browser Back works" }, items: [
    { k: "better", zh: "每一页（包括今天、我的）顶上都有路径栏；去掉「返回」按钮，想上一层点路径，想回上一页用浏览器后退。", en: "Every page, including Today and Me, has the path bar; the Back button is gone — click the path to go up, use the browser Back to return." },
    { k: "better", zh: "「目录」列出整棵页面树（今天 / 习惯 / 记录…、任务、健康、祷告、我的），当前页打勾，任何页面都一样。", en: "Directory lists the whole page tree with the current page checked, the same on every page." },
    { k: "better", zh: "网址和路径一致，例如 #/today/habits/records、#/health/visits/…，刷新、收藏、前进后退都停在对应的页。", en: "URLs now match the path (e.g. #/today/habits/records, #/health/visits/…); refresh, bookmarks and Back/Forward land on the right page." }
  ] },
  { v: "2026-11-26.13", title: { zh: "所有页面电脑上一样宽", en: "Same page width everywhere on desktop" }, items: [
    { k: "better", zh: "今天、任务、健康、祷告、我的在电脑上用同一个内容宽度，不再有的宽有的窄；底部页签、顶部路径条、表单也一样宽。", en: "Today, Tasks, Health, Prayer and Me share one content width on desktop; the tab bar, mini bar and forms match." }
  ] },
  { v: "2026-11-26.12", title: { zh: "计时卡片回到今天首页，习惯页先看回顾", en: "Timer cards moved to Today; Habits opens on Review" }, items: [
    { k: "better", zh: "顶部「距上次」计时卡片搬到今天首页最上面，不再放在 今天 / 习惯 里。", en: "The top 'time since last' cards now sit at the top of the Today home page, not inside Today / Habits." },
    { k: "better", zh: "今天 / 习惯 用「回顾 | 今日打卡」切换：回顾（含最近 28 天）在前，读经的图不再显示。", en: "Today / Habits switches between Review and Daily check-ins: Review (with the last 28 days) comes first; scripture is no longer charted there." },
    { k: "new", zh: "新增统一的视图切换控件（ui-seg），其他页面以后都用它。", en: "New shared view-switch control (ui-seg) for use across pages." }
  ] },
  { v: "2026-11-26.11", title: { zh: "「我的」精简，路径栏目录按真实层级", en: "Me page trimmed; Directory follows the real page hierarchy" }, items: [
    { k: "better", zh: "「我的」只留设置、备份、日历订阅、介绍、发布日志和姊妹应用；习惯与用药、读经计划、灵修笔记、专注计时等入口在各自的页面里（今天 / 习惯、祷告）。", en: "Me now keeps only settings, backup, calendar, About, release notes and sister apps; habits, meds, reading plan, notes and focus timer live in their own pages." },
    { k: "better", zh: "子页的「目录」按真实层级列出：今天 / 习惯 / 记录 / 顶部卡片，我的 / 发布日志。", en: "On sub-pages the Directory lists the real hierarchy: Today / Habits / Records / Top cards, and Me / Release notes." }
  ] },
  { v: "2026-11-26.10", title: { zh: "健康各页统一：新增只留右下角 ＋，小按钮更好点", en: "Health pages unified: add via + only, easier small buttons" }, items: [
    { k: "better", zh: "化验、训练等页面里零散的「＋ 录入化验」「＋ 记一次」按钮去掉，新增统一用右下角的 ＋。", en: "Scattered add buttons on the Labs and Workout pages are gone; adding is always the + at the bottom right." },
    { k: "better", zh: "手机上的小标签按钮、目录按钮、路径文字，点按区域都扩大到不小于 44px（外观不变）。", en: "On phones, chips, the Directory button and breadcrumb links now have at least a 44px tap area (looks unchanged)." }
  ] },
  { v: "2026-11-26.9", title: { zh: "健康页：统一头部、数值默认遮挡、概览摘要卡", en: "Health: one header, values hidden by default, summary cards" }, items: [
    { k: "new", zh: "健康页顶部换成统一的样子：左上角「目录」跳到 概览 / 就诊 / 化验 / 测量 / 计划 / 训练 / 饮食 / 档案；「筛选」面板里选看谁（默认是你自己）和是否显示健康数值。", en: "The Health header is now the shared one: a Directory button for the sub-pages and a Filter panel to pick the person (you by default) and show or hide values." },
    { k: "new", zh: "健康数值默认遮挡（模糊）：体重、血压、化验结果、走势图等，每次进健康页都先遮上，在筛选面板里点「显示」才看得到。", en: "Health values (weight, blood pressure, lab results, charts…) are blurred by default each time you open Health; turn them on in the Filter panel." },
    { k: "new", zh: "概览顶部有四张摘要卡：待办、上次就诊、异常化验、近 30 天测量。", en: "The overview starts with four summary cards: to-do, last visit, abnormal labs, measurements in the last 30 days." },
    { k: "better", zh: "「记一笔」换成右下角的圆形 ＋，点开选就诊 / 化验 / 测量 / 训练。", en: "Add something is now the round + at the bottom right (visit / lab / measurement / workout)." }
  ] },
  { v: "2026-11-26.8", title: { zh: "任务 今日 / 清单 / 计划 重做", en: "Tasks: Today / List / Plan reworked" }, items: [
    { k: "better", zh: "今日页顶部多了当天进度卡（几月几日、完成几件、进度条）。", en: "Today now starts with a progress card (date, tasks done, progress bar)." },
    { k: "better", zh: "清单页的搜索和筛选换成统一的筛选条，「已完成」「放弃的」并进筛选里的「状态」，原来单独的「已完成」页去掉了。", en: "The list now uses the shared filter bar; Done and Dropped are a Status filter instead of a separate page." },
    { k: "better", zh: "新增 / 编辑任务的表单：日期和开始时间、预估时长并排，重复的间隔、几号写成「每隔 [ ] 个」「每月 [ ] 号」。", en: "The task form puts date, start time and duration side by side, and repeat settings read like sentences." }
  ] },
  { v: "2026-11-26.7", title: { zh: "任务首页 + 右下角新增按钮", en: "Tasks home dashboard + round add button" }, items: [
    { k: "new", zh: "任务有了首页：今日进度、逾期、近 7 天完成、收件箱四张卡，加上完成趋势图（按天 / 按月）、待办按分类的分布和马上要做的几件。", en: "Tasks now has a home: today's progress, overdue, last-7-day completions and inbox cards, a completion trend (by day / month), open tasks by category and what's next." },
    { k: "better", zh: "任务页用左上角的「目录」在 首页 / 今日 / 清单 / 计划 之间切换，原来的一排切换按钮去掉了。", en: "Tasks pages are now switched with the Directory button (Home / Today / List / Plan); the old row of tabs is gone." },
    { k: "better", zh: "所有「新任务」按钮换成右下角的圆形 ＋。", en: "Every New task button is now the round + at the bottom right." }
  ] },
  { v: "2026-11-26.6", title: { zh: "今天页只留五张卡 + 咩咩咩", en: "Today is now five cards plus Baa-baa" }, items: [
    { k: "new", zh: "今天页精简成五张卡：习惯、任务、读经、祷告、健康，点哪张进哪个页面；健康卡显示待办条数、上次就诊和异常化验的项数（不显示具体数值）。", en: "Today now shows five cards (Habits, Tasks, Reading, Prayer, Health), each opening its page. The Health card shows counts and dates only, never values." },
    { k: "new", zh: "咩咩咩直接在今天页提问，不用再进「我的」；问过的回答折叠成一行一条，可以点开、追问、复制或删除（只存在这台设备上）。", en: "Ask Baa-baa right on Today; past answers fold into one line each, with follow-up, copy and delete (kept on this device only)." },
    { k: "better", zh: "原来在今天页的内容都有了新位置：药物卡片和家人习惯在「今天 / 习惯」，三件大事、任务和家人的安排在「任务」，读经和灵修在「祷告」。", en: "Everything that used to sit on Today moved: medicine cards and family habits to Habits, big-three and tasks to Tasks, reading and notes to Prayer." }
  ] },
  { v: "2026-11-26.5", title: { zh: "祷告页重做：首页 + 读经 / 灵修 / 祷告", en: "Prayer page redone: home + Reading / Devotions / Prayer" }, items: [
    { k: "new", zh: "祷告页有了首页：读经、灵修、祷告三张卡，点进去是各自的页面，也可以用左上角的「目录」直接跳。", en: "The Prayer tab now has a home with three cards (Reading, Devotions, Prayer); open one, or jump with the Directory button." },
    { k: "better", zh: "读经页：今天这一段、连续天数、近 7 天读了几天、计划进度和最近 7 天的小格子。", en: "Reading page: today's passage, streak, days read this week, plan progress and a 7-day strip." },
    { k: "better", zh: "新增代祷、新增笔记改成右下角的圆形 ＋。", en: "Adding a prayer or a note now uses the round + at the bottom right." }
  ] },
  { v: "2026-11-26.4", title: { zh: "新页面「今天 / 习惯」，回顾并进来", en: "New Today / Habits page; Review merged in" }, items: [
    { k: "new", zh: "今天页的「今日习惯」和「家人」搬到新页面「今天 / 习惯」（点今天页的习惯卡进入），日期补记也在这里；新增习惯用右下角的 ＋。", en: "Today's habits and family moved to a new Today / Habits page (tap the Habits card), including back-dating; add a habit with the + at the bottom right." },
    { k: "better", zh: "底部的「回顾」页签去掉了，趋势图和最近 28 天格子放在「习惯」页下半部分，「记录」「顶部卡片」「用药」「专注计时」的入口也在这页。", en: "The Review tab is gone: trends and the 28-day grid now sit at the bottom of the Habits page, next to Records, top cards, meds and focus timer." }
  ] },
  { v: "2026-11-26.3", title: { zh: "统一的路径栏和目录按钮", en: "One breadcrumb bar with a Directory button" }, items: [
    { k: "better", zh: "各子页顶部的路径栏统一样式，左边多了「目录」按钮：点开就能直接跳到同一层的其他页面（健康的就诊 / 化验 / 测量……、任务的今天 / 计划 / 清单、祷告的代祷 / 灵修笔记）。", en: "The path bar at the top of sub-pages now looks the same everywhere, with a Directory button that jumps to sibling pages." },
    { k: "new", zh: "新增了右下角圆形的「＋」按钮样式，后面几版会替换各页的新增按钮。", en: "Added a round + button for the bottom right; it will replace the add buttons in the next releases." }
  ] },
  { v: "2026-11-26.2", title: { zh: "表单排版：短字段可并排", en: "Forms: short fields can sit side by side" }, items: [
    { k: "better", zh: "表单现在支持把数字、日期、时间这类短字段排在同一行，也支持「每周 [ 3 ] 次」这样把前后文字放在输入框两侧（电脑上并排，手机上仍是一列）。后面几版会逐个表单用上。", en: "Forms can now place short fields (numbers, dates, times) on one row and wrap an input with text like “Every week [ 3 ] times”. Side by side on laptop, one column on phone. The next versions apply it form by form." },
  ] },
  { v: "2026-11-26.1", title: { zh: "表单控件统一高度", en: "Form controls now share one height" }, items: [
    { k: "better", zh: "表单里的输入框、下拉、选项按钮、勾选框统一成同一个高度，更整齐，手机上也更好点。", en: "Inputs, dropdowns, option buttons and checkboxes in forms now share one height, tidier and easier to tap." },
  ] },
  { v: "2026-11-25.2", title: { zh: "可输入的下拉框和爱家小助手统一", en: "Type-in dropdowns now match Pantry" }, items: [
    { k: "better", zh: "疫苗名称、自填项这类「可以输入、也有以前的选择可点」的框，电脑上点进去就列出可选项，打字筛选，点一项填进去并收起；也可以填列表里没有的。手机上继续用手机自带的建议条。", en: "On laptop, type-in fields with suggestions list the options when you click in, filter as you type and close after you pick one; you can still type something new. Phones keep their built-in suggestions." },
  ] },
  { v: "2026-11-25.1", title: { zh: "表单：取消 / 保存固定在底部，删除收进右上角 ⋯", en: "Forms: Cancel / Save pinned at the bottom, Delete in the ⋯ menu" }, items: [
    { k: "better", zh: "各个表单和弹出的页面：顶部不再有「关闭」；表单底部固定显示「取消」「保存」，其他页面底部是「关闭」，往下滚动也一直在。", en: "Forms and pop-up pages no longer have a Close button at the top; forms keep Cancel and Save pinned at the bottom, other pages keep a Close button there." },
    { k: "better", zh: "「删除」不常用，改放在表单右上角的 ⋯ 菜单里，不会再误点。", en: "Delete is rarely used, so it now lives in the ⋯ menu at the top right to avoid accidental taps." },
  ] },
  { v: "2026-11-24.18", title: { zh: "菜单行换成共用的行控件", en: "Menu rows use the shared row control" }, items: [
    { k: "better", zh: "各页面的菜单行换成和爱家小助手同一个行控件：同样的最小高度和分隔线（界面几乎不变）。", en: "Menu rows across the app now use the same row control as Home Pantry: same minimum height and dividers (nearly no visible change)." },
  ] },
  { v: "2026-11-24.17", title: { zh: "箭头统一成共用控件", en: "Arrows now use the shared arrow control" }, items: [
    { k: "better", zh: "菜单行右边的箭头和发布日志的箭头，换成和爱家小助手同一个箭头控件（界面几乎不变）。", en: "The arrows on menu rows and the release-notes arrow now use the same control as Home Pantry (nearly no visible change)." },
  ] },
  { v: "2026-11-24.16", title: { zh: "表单和对话框底部的按钮：取消靠左、保存靠右", en: "Form and dialog buttons: Cancel on the left, Save on the right" }, items: [
    { k: "better", zh: "按钮条换成和爱家小助手同一个按钮条控件：一个按钮靠右（手机上占满一行）；两个按钮取消靠左、主按钮靠右，以前主按钮在前。", en: "Button rows now use the same control as Home Pantry: one button on the right (full width on phones); with two, Cancel is on the left and the main action on the right (the main action used to come first)." },
  ] },
  { v: "2026-11-24.15", title: { zh: "所有按钮换成统一的按钮控件", en: "All buttons now use the shared button control" }, items: [
    { k: "better", zh: "全站按钮换成和爱家小助手同一个按钮控件：默认 40px、小号 34px，手机上点按区域仍不小于 44px（以前 36 到 46px 不等）。", en: "Every button now uses the same control as Home Pantry: 40 px default, 34 px small, with a tap area still at least 44 px on phones (it used to range from 36 to 46 px)." },
    { k: "fix", zh: "如果哪个页面的按钮看起来不对（颜色、大小、位置），请告诉我，这次是整体替换。", en: "If a button looks wrong on any page (colour, size, position), please tell me; this was a wholesale replacement." },
  ] },
  { v: "2026-11-24.14", title: { zh: "共用样式表多了按钮变量", en: "Shared stylesheet gains button variables" }, items: [
    { k: "better", zh: "同步共用按钮样式，并设置本站主按钮用墨色底（界面不变，下一版起按钮换成共用控件）。", en: "Synced the shared button style and set this app's primary button to the ink colour (no visible change; buttons move to the shared control next)." },
  ] },
  { v: "2026-11-24.13", title: { zh: "共用样式表的按钮点按区域", en: "Shared stylesheet: button tap area" }, items: [
    { k: "better", zh: "和爱家小助手同步共用样式：默认号按钮在手机上的点按区域也不小于 44px（本站暂未使用，界面不变）。", en: "Synced shared styles from Home Pantry: default-size buttons also keep a 44 px tap area on phones (not used here yet; nothing changes on screen)." },
  ] },
  { v: "2026-11-24.12", title: { zh: "共用样式表多了按钮和按钮条", en: "Shared stylesheet gains button and button-row styles" }, items: [
    { k: "better", zh: "和爱家小助手同步共用样式：标准按钮高度（40 / 34px）和按钮条排法（本站暂未使用，界面不变）。", en: "Synced shared styles from Home Pantry: standard button heights (40 / 34 px) and the button-row layout (not used here yet; nothing changes on screen)." },
  ] },
  { v: "2026-11-24.11", title: { zh: "药卡标题太长时不再撑高卡片", en: "Long medicine names no longer stretch the card" }, items: [
    { k: "fix", zh: "药名很长时，药卡标题一行显示、放不下用省略号，卡片高度和别的卡一样", en: "A long medicine name now stays on one line with an ellipsis, so the card keeps the same height as the others" },
  ] },
  { v: "2026-11-24.10", title: { zh: "共用样式表多了箭头、行、选项和数字框样式", en: "Shared stylesheet gains arrow, row, option and number-field styles" }, items: [
    { k: "better", zh: "和爱家小助手同步共用样式：箭头、记录行、可选项、弹窗变量、数字框（本站暂未使用，界面不变）。", en: "Synced shared styles from Home Pantry: arrow, row, option, sheet variables, number field (not used here yet; nothing changes on screen)." },
  ] },
  { v: "2026-11-24.9", title: { zh: "用药设置改成和小月亮一样：只填最短间隔", en: "Medicine settings now match Baby Log: just a minimum gap" }, items: [
    { k: "better", zh: "用药 / 保健品不再填时间点和日历提醒，改成填「最短间隔（小时）」「服药时机」「医嘱备注」；药卡上显示距上次、几点后可再服，点「服了」就记一次，一天可以好几次", en: "Medicines and supplements no longer ask for times or calendar reminders; set a minimum gap (hours), when to take it and the doctor's note. The card shows time since the last dose and when the next is OK, and Taken logs a dose any time" },
    { k: "better", zh: "以前设了时间点的药照常按时间点显示，打开编辑保存一次就换成新写法", en: "Medicines that already have times keep working; open and save one to switch to the new style" },
  ] },
  { v: "2026-11-24.8", title: { zh: "陪伴、休息不再占「今日习惯」", en: "Time together and breaks no longer clutter Today habits" }, items: [
    { k: "fix", zh: "陪伴妻子、陪伴孩子、休息这几项只在顶部卡片和「回顾 → 记录」里出现，不再列进今天页的「今日习惯」和习惯统计，也不会显示成「还剩」", en: "Time with my wife, time with the kids and breaks now live only in the top cards and Review → Records; they no longer appear in Today habits or its counts, or show as remaining" },
  ] },
  { v: "2026-11-24.7", title: { zh: "顶部卡片更紧凑：和问候卡高度协调", en: "Top cards are more compact, in proportion with the greeting card" }, items: [
    { k: "better", zh: "药卡、读经祷告、休息等顶部卡片压缩到和问候卡差不多高：服药时机和医嘱收成一行，休息卡的四个小格子排成一排，按钮名字改短（历史、隐藏）", en: "Medicine, reading & prayer and break cards now sit close to the greeting card's height: timing and notes shrink to one line, the four break tiles share a row, and button labels are shorter (History, Hide)" },
    { k: "fix", zh: "「回顾 → 记录」里的表格 / 时间线切换按钮加高到 44px，陪伴和休息的记录用各自的图标", en: "The table / timeline switch on Review → Records is now 44 px tall, and companion and break records use their own icons" },
  ] },
  { v: "2026-11-24.6", title: { zh: "顶部卡片：太久没记会变暖色提醒", en: "Top cards turn warm when it's been too long" }, items: [
    { k: "new", zh: "读经祷告、锻炼、陪伴妻子、陪伴孩子、休息这几张卡片，超过各自的时间没记（读经祷告 30 小时、锻炼 3 天、陪伴妻子 2 天、陪伴孩子 1 天、喝水 4 小时、放松眼睛 3 小时、起身活动 2 小时）就变成暖色并写上提醒", en: "Reading & prayer, exercise, time with my wife, time with the kids and break cards turn warm with a note when they pass their limit (reading/prayer 30 h, exercise 3 days, wife 2 days, kids 1 day, water 4 h, eye rest 3 h, standing up 2 h)" },
    { k: "better", zh: "休息类的提醒只在白天（8 点到 22 点）；在「今天 → 顶部卡片」里可以给每张卡关掉提醒", en: "Break alerts only run in the daytime (8:00–22:00); turn the alert off per card under Today → Top cards" },
  ] },
  { v: "2026-11-24.5", title: { zh: "顶部新增：读经祷告、锻炼、陪伴、休息卡片", en: "New top cards: reading & prayer, exercise, time together, breaks" }, items: [
    { k: "new", zh: "今天页顶部可以添加五种「距上次」卡片：读经祷告（合并）、锻炼、陪伴妻子、陪伴孩子、休息（喝水 / 放松眼睛 / 上厕所 / 起身活动，各记各的）", en: "Five new Since-last cards: reading & prayer (combined), exercise, time with my wife, time with the kids, and breaks (water / eye rest / restroom / standing up, each logged on its own)" },
    { k: "new", zh: "在「今天 → 顶部卡片」里打开、隐藏、调顺序；还没有对应习惯的，打开时自动建一个；点卡片上的「记一次」就记一条，「补记」可以指定几点", en: "Turn them on, hide or reorder them under Today → Top cards; a missing habit is created when you turn one on; tap Log one to record, or Back-fill to pick the time" },
    { k: "better", zh: "这些记录都在「回顾 → 记录」里能查、改、删、补记，也有趋势", en: "All of these records can be viewed, edited, deleted and back-filled under Review → Records, and show up in trends" },
  ] },
  { v: "2026-11-24.4", title: { zh: "今天页顶部卡片可以管理了", en: "Manage the top cards on Today" }, items: [
    { k: "new", zh: "新增「今天 → 顶部卡片」页（今天页卡片下方的「⚙ 管理卡片」，或「我的」里）：每种药的卡片可以显示 / 隐藏、上下调顺序", en: "A new Today → Top cards page (the Manage cards button under the cards, or in Me): show / hide each medicine card and move it up or down" },
    { k: "better", zh: "病好了把药卡隐藏就不再出现，需要时随时再打开", en: "Hide a medicine card once you're better; turn it back on any time" },
  ] },
  { v: "2026-11-24.3", title: { zh: "回顾 → 记录：每条打卡都能查、改、删、补记", en: "Review → Records: view, edit, delete and back-fill every check-in" }, items: [
    { k: "new", zh: "回顾页多了「记录」：读经、祷告、锻炼、用药等所有打卡一条一行，有表格和时间线两种看法，能按习惯、时间范围筛选和搜索", en: "Review has a new Records page: every check-in on its own line, as a table or a timeline, filterable by habit and range, and searchable" },
    { k: "new", zh: "每条记录能改日期、时间和内容，也能删除；用药的「服了」改掉或删掉时，库存会跟着回来", en: "Each record's date, time and details can be edited, or deleted; medicine stock follows when a Taken is changed or removed" },
    { k: "new", zh: "「补记」可以选哪一项、哪一天、几点，之后「距上次」的计时也会算对", en: "Back-fill lets you pick the habit, day and time, so Since-last timers stay accurate" },
    { k: "better", zh: "顶部药卡上多了「历史记录」，直接看这个药的全部打卡", en: "Medicine cards have a History button that opens that medicine's check-ins" },
  ] },
  { v: "2026-11-24.2", title: { zh: "用药：记服药时机和医嘱", en: "Meds: how-to-take notes and doctor's note" }, items: [
    { k: "new", zh: "用药和保健品可以填服药时机（空腹 / 饭前 / 饭后 / 随餐 / 睡前，饭前饭后可填分钟）和医嘱备注", en: "Medicines and supplements can note when to take them (empty stomach / before / after meals / with meals / bedtime, with minutes) and a doctor's note" },
    { k: "better", zh: "今天页的用药行和顶部药卡都会显示服药时机和医嘱", en: "The Today medicine rows and the top medicine cards show them too" },
  ] },
  { v: "2026-11-24.1", title: { zh: "今天页顶部：每种药一张「距上次用药」大卡片", en: "Today: a Since-last-dose card for each medicine" }, items: [
    { k: "new", zh: "今天页顶上多了可左右滑的用药卡：每种药一张，显示多久没服、上次几点、下一个时间点（过了会变暖色）、剂量和库存", en: "Swipeable medicine cards on top of Today: time since the last dose, last time, the next time (turns warm when due), dose and stock" },
    { k: "new", zh: "卡片上直接点「服了 / 跳过」，记在下一个时间点上", en: "Tap Taken / Skip right on the card to log the next time slot" },
    { k: "better", zh: "病好了点卡片上的「不再显示」就不再出现；在「习惯与用药」里能随时重新打开，保健品也可以手动打开", en: "Once you're better, tap Hide on the card; turn it back on under Habits & meds, where supplements can be shown too" },
  ] },
  { v: "2026-11-23.1", title: { zh: "共用的小提示控件多了「右上角角标」样式", en: "Shared info-tip control gains a corner-badge style" }, items: [
    { k: "better", zh: "共用的小 i 提示新增贴在文字右上角的小角标形态（小 / 中 / 大三种）；这个应用里现有的提示外观不变", en: "The shared info tip gains a small badge style at the top-right of text (small / medium / large); existing tips in this app look the same" },
  ] },
  { v: "2026-11-19.3", title: { zh: "各页的小状态标签统一成共用的徽标样式", en: "Small status labels now use the shared badge style" }, items: [
    { k: "better", zh: "化验“偏高 / 偏低 / 在范围内”、“复诊”、“AI 解读”、标签等小标签换成和其他应用一致的徽标样式（字略粗、颜色统一）", en: "Small labels such as High / Low / In range, Follow-up, AI reading and tags now use the same badge style as the other apps (slightly bolder, consistent colors)" }
  ] },
  { v: "2026-11-19.2", title: { zh: "表单里的输入框、下拉、日期一样高；加入共用的徽标、铃铛、提示样式", en: "Form fields share one height; shared badge, bell and hint styles added" }, items: [
    { k: "better", zh: "表单里的输入框、下拉、日期原来高度差一两个像素，现在一样高", en: "Inputs, dropdowns and dates in forms were a pixel or two apart in height; they now match" },
    { k: "better", zh: "加入一套和其他应用共用的徽标、提醒铃铛（带数字 / 红点角标）、问号提示的样式，颜色用本站自己的色板；现在的页面还没用上，外观不变", en: "Added the badge, notification bell (with count / dot) and hint styles shared with the other apps, in this app's own colors; existing pages don't use them yet, so nothing looks different" }
  ] },
  { v: "2026-11-19.1", title: { zh: "修复：发新版后旧页面切换语言偶尔失败", en: "Fix: switching language on an already-open page could fail after an update" }, items: [
    { k: "fix", zh: "应用更新后，之前就开着的页面切换英文 / 繁體偶尔下载失败；现在会自动刷新一次换成新版，不用手动刷新", en: "After an update, a page that was already open could fail to switch to English / Traditional Chinese; it now refreshes itself once to get the new version" }
  ] },
  { v: "2026-11-18.3", title: { zh: "打开更快：英文和繁體词典按需下载", en: "Faster to open: English and Traditional data load on demand" }, items: [
    { k: "better", zh: "只有用英文或繁體时才下载对应的词典，简体用户打开更快；界面和用法不变", en: "The English and Traditional Chinese data now download only when you use those languages; the interface is unchanged" }
  ] },
  { v: "2026-11-18.2", title: { zh: "应用切换器和语言切换器随应用一起发布", en: "App and language switchers now ship with the app" }, items: [
    { k: "better", zh: "右上角的应用切换和语言切换改为随本应用一起发布，更稳定；外观和用法不变", en: "The top-right app and language switchers now ship with this app, so they are more reliable; looks and use are unchanged" }
  ] },
  { v: "2026-11-18.1", title: { zh: "打开更快：程序文件打包发布", en: "Faster to open: app files bundled" }, items: [
    { k: "better", zh: "程序文件合并发布，打开时下载的文件少很多，页面和功能都没有变", en: "App files are now bundled, so far fewer files download at startup; pages and features are unchanged" }
  ] },
  { v: "2026-11-16.3", title: { zh: "修复：刷新总回到同一页", en: "Fix: refresh always returning to the same page" }, items: [
    { k: "fix", zh: "打开过表单后刷新，之后换页再刷新总是回到同一页：现在刷新后停在当前这一页", en: "After refreshing with a form open, later refreshes kept returning to the same page; now a refresh stays on the current page" }
  ] },
  { v: "2026-11-16.2", title: { zh: "从家庭学堂直接打开孩子的化验录入", en: "Open a child's lab entry straight from Homeschool" }, items: [
    { k: "new", zh: "家庭学堂「化验」页的录入链接，现在直接打开这个孩子的「录入化验」，不再先到牧羊人首页（爸爸）", en: "The entry link on Homeschool's Labs page now opens that child's \"Enter labs\" form directly instead of the Shepherd home page" }
  ] },
  { v: "2026-11-16.1", title: { zh: "刷新后还停在原来那一页", en: "Refresh keeps you on the same page" }, items: [
    { k: "better", zh: "比如在 健康 → 化验 或某次就诊里刷新，还是回到那里，不再跳回今天；任务、祷告的子页也一样", en: "Refreshing on, say, Health → Labs or a visit brings you back there instead of Today; the same for Tasks and Prayer sub-pages" }
  ] },
  { v: "2026-11-12.4", title: { zh: "问咩咩咩可以带照片和文件", en: "Ask with photos and files" }, items: [
    { k: "new", zh: "提问框下面可以拍照、选多张图片或 PDF 一起问，每张都能删", en: "Add several photos or PDFs under the question box; remove any of them" }
  ] },
  { v: "2026-11-12.3", title: { zh: "顶上显示所在位置：健康 / 概览", en: "The top shows where you are: Health / Overview" }, items: [
    { k: "better", zh: "健康、任务、祷告、回顾页顶上显示路径，比如「健康 / 计划」「健康 / 就诊 / 10/30 年度体检」，点前面的回上一层", en: "Health, Tasks, Prayer and Review show a path such as \"Health / Plan\"; tap an earlier part to go back up" },
    { k: "new", zh: "再点一下（或双击）底部的「健康」，回到 健康 / 概览；任务、祷告也一样回到第一页", en: "Tap (or double-tap) the Health tab again to return to Health / Overview; Tasks and Prayer work the same way" }
  ] },
  { v: "2026-11-12.2", title: { zh: "AI 健康分析的按钮正常大小", en: "Normal-size button on the AI health review" }, items: [
    { k: "better", zh: "「开始分析」不再在手机上撑满一整行，和其他按钮大小一致", en: "\"Start review\" no longer stretches across the whole phone screen" }
  ] },
  { v: "2026-11-12.1", title: { zh: "AI 读取和 AI 分析：照片、文件、文字放在一起", en: "AI reading and review: photos, files and text in one place" }, items: [
    { k: "better", zh: "就诊、化验表单里的「用 AI 读取」：缩略图可以拍很多次、每张都能删，也能粘贴文字或选 PDF，一个按钮读出来", en: "\"Read with AI\" on visit and lab forms: removable thumbnails, pasted text or PDFs, one button to read" },
    { k: "new", zh: "AI 健康分析多了「补充信息」：写几句、拍照或上传体检报告一起分析；默认收起", en: "AI health review has an optional \"Add details\" area for notes, photos or reports, folded by default" },
    { k: "better", zh: "文字框跟着粘贴的内容长高", en: "Text boxes grow with what you paste" }
  ] },
  { v: "2026-11-11.2", title: { zh: "顶栏不再被窄条盖住", en: "Header no longer covered by the slim bar" }, items: [
    { k: "fix", zh: "电脑上打开再关掉表单后，顶上的窄条不再盖住顶栏", en: "On a laptop, closing a form no longer leaves the slim bar covering the header" }
  ] },
  { v: "2026-11-11.1", title: { zh: "健康概览新增「AI 健康分析」", en: "New AI health review on the health overview" }, items: [
    { k: "new", zh: "三种看法：全盘分析、最近一次就诊 / 化验、需要留意的项目", en: "Three views: everything, the latest visit / labs, and items that need attention" },
    { k: "new", zh: "先说做得好的，再给最值得加强的几件事", en: "Starts with what's going well, then the few things most worth working on" },
    { k: "new", zh: "具体建议：就医复查、多吃什么、少吃或先停什么、睡眠和运动", en: "Concrete next steps: follow-up care, what to eat more of, what to cut back or pause, sleep and exercise" }
  ] },
  { v: "2026-11-09.2", title: { zh: "记录的日期不能选到未来", en: "Record dates can no longer be in the future" }, items: [
    { k: "better", zh: "就诊、化验、测量、训练记录和笔记的日期：晚于今天的变灰、不能选", en: "Dates for visits, labs, measurements, workouts and notes: anything after today is greyed out" },
    { k: "better", zh: "待办日期、复诊日期、提醒时间不受影响，照样能选未来", en: "Task dates, follow-up dates and reminder times are unchanged and can still be in the future" }
  ] },
  { v: "2026-11-09.1", title: { zh: "填表时没保存的内容不会再被自动刷新冲掉", en: "Unsaved typing no longer gets wiped by auto-refresh" }, items: [
    { k: "fix", zh: "家人那边有更新、切回页面或过了午夜时，正在输入的文字和光标位置都会保留", en: "When family updates arrive, you return to the app or it passes midnight, what you're typing and the cursor stay put" },
    { k: "fix", zh: "专注计时到点换阶段时，“在做什么”输入框不再丢失光标", en: "The focus timer's \"what are you working on\" box keeps the cursor when a phase ends" }
  ] },
  { v: "2026-11-08.2", title: { zh: "发布日志可以按天或按版本分组，补上了早期的更新记录", en: "Group release notes by day or version, plus the full early history" }, items: [
    { k: "new", zh: "发布日志新增「分组」：按版本或按天，记住你的选择", en: "Release notes can be grouped by version or by day, and remember your choice" },
    { k: "better", zh: "补上了从上线第一天起的更新记录", en: "Every update since day one is now in the release notes" }
  ] },
  { v: "2026-11-08.1", title: { zh: "新增「发布日志」：每次更新了什么", en: "New release notes: what changed in each update" }, items: [
    { k: "new", zh: "我的 → 发布日志：按类型、时间筛选，列表或时间线查看", en: "Me → Release notes: filter by type and time, view as a list or timeline" },
    { k: "new", zh: "有新版本时，今天页顶上会提示几次，点开就能看", en: "After an update, Today shows a short note a few times; tap it to see what's new" },
    { k: "better", zh: "右上角的版本号可以点，直接打开发布日志", en: "Tap the version number at the top right to open the release notes" }
  ] },
  { v: "2026-11-03.2", title: { zh: "备份也包括家人的健康记录", en: "Backups now include family health records" }, items: [
    { k: "better", zh: "备份与恢复会带上就诊、化验、测量等健康记录", en: "Backup and restore now cover visits, lab results, readings and other health records" }
  ] },
  { v: "2026-11-03.1", title: { zh: "就诊记录能筛选，就诊和化验有详情页", en: "Filter visits, plus detail pages for visits and lab tests" }, items: [
    { k: "new", zh: "就诊按类型、地点、年份筛选，列表或时间线查看", en: "Filter visits by type, place or year; view as a list or timeline" },
    { k: "new", zh: "每次就诊、每项化验都有详情页，可让 AI 解读", en: "Each visit and lab test has its own page, with an AI read" },
    { k: "new", zh: "就诊的医药费一键记到爱家小助手", en: "Log a visit's medical bill in Home Helper in one tap" },
    { k: "fix", zh: "修好：概览里点血糖却显示体重图", en: "Fixed: tapping blood sugar on the overview showed the weight chart" }
  ] },
  { v: "2026-11-02.3", title: { zh: "化验按项目分组，一张化验单一次录完", en: "Lab results grouped by panel, a whole report entered at once" }, items: [
    { k: "new", zh: "按血脂、肝肾功能、血常规等分组，一张表填完", en: "Enter labs by panel (lipids, metabolic, blood count…) in one table" },
    { k: "new", zh: "一次读最多 6 张照片或截图，自动填好各项", en: "Read up to 6 photos or screenshots at once to fill in every result" },
    { k: "better", zh: "以化验单上印的参考范围为准", en: "The reference range printed on the report is used" },
    { k: "better", zh: "手机上用下拉菜单选家人和栏目，更省地方", en: "On phones, pick the person and section from dropdowns to save space" }
  ] },
  { v: "2026-11-02.2", title: { zh: "健康页加上锻炼、饮食和每周计划", en: "Workouts, eating plans and a weekly plan in Health" }, items: [
    { k: "new", zh: "大人、孩子的锻炼模板，一点就记下今天做过", en: "Workout templates for adults and kids; log today's workout in one tap" },
    { k: "new", zh: "饮食模板，每顿饭一点就记下做到没有", en: "Eating plan templates; mark each meal with one tap" },
    { k: "new", zh: "根据化验、血压等给出建议，也可以让 AI 分析", en: "Suggestions based on labs, blood pressure and more, plus optional AI analysis" },
    { k: "new", zh: "饮食需要的食材一键加到爱家小助手的购物清单", en: "Add a meal plan's groceries to Home Helper's shopping list in one tap" }
  ] },
  { v: "2026-11-02.1", title: { zh: "新增「健康」页：记家人的就诊和化验", en: "New Health tab: your family's doctor visits and lab results" }, items: [
    { k: "new", zh: "给自己和家人记就诊、化验、在家测量（体重、血压等）", en: "Log visits, lab results and home readings (weight, blood pressure…) for you and your family" },
    { k: "new", zh: "走势图带参考范围，偏高偏低一眼看到", en: "Trend charts with reference ranges show what's high or low at a glance" },
    { k: "new", zh: "拍下就诊小结或化验单，让 AI 帮你填表", en: "Snap a visit summary or lab report and let AI fill in the form" },
    { k: "new", zh: "复诊日期会出现在日历订阅里，按时提醒", en: "Follow-up visits show up in your calendar subscription with reminders" }
  ] },
  { v: "2026-10-31.2", title: { zh: "灵修笔记很多时也打开得快", en: "Notes open quickly even when you have lots of them" }, items: [
    { k: "better", zh: "笔记先显示一批，往下再接着加载，打开更快", en: "Notes show one batch first and load more as you go, so they open faster" },
    { k: "better", zh: "搜索和按类型、标签、月份筛选都在全部笔记里找", en: "Search and filters (type, tag, month) look through all your notes" }
  ] },
  { v: "2026-10-31.1", title: { zh: "长列表分批显示，打开更快", en: "Long lists show in batches and open faster" }, items: [
    { k: "better", zh: "代祷、任务、笔记等长列表分批显示，底部「继续加载」", en: "Long lists (prayers, tasks, notes) show in batches, with Load more at the bottom" },
    { k: "new", zh: "设置 → 显示 里可选每次显示几条", en: "Choose how many items to show at a time in Settings → Appearance" },
    { k: "fix", zh: "记录很多时也不会漏掉，备份也完整", en: "Nothing gets left out when you have lots of records, backups included" },
    { k: "better", zh: "打开应用和切回来都更快", en: "Faster to open and to switch back to" }
  ] },
  { v: "2026-10-28.1", title: { zh: "加入家庭更安全：邀请码有期限，新成员要批准", en: "Safer family invites: codes expire and new members need approval" }, items: [
    { k: "new", zh: "邀请码 7 天有效，可以重新生成或关掉", en: "Invite codes last 7 days; regenerate or turn them off anytime" },
    { k: "new", zh: "新成员要家主批准，家主在设置和今天页批准或拒绝", en: "New members wait for the family owner to approve or decline in Settings or on Today" },
    { k: "better", zh: "子页顶上有「‹ 返回」，回到上一页", en: "Sub-pages have a ‹ Back button to the previous page" }
  ] },
  { v: "2026-10-27.2", title: { zh: "深色主题下日期选择器颜色正常了", en: "Date pickers look right in dark mode" }, items: [
    { k: "fix", zh: "深色主题里日期、时间选择器的图标和弹出框看得清", en: "Date and time pickers are easy to read in dark mode" }
  ] },
  { v: "2026-10-27.1", title: { zh: "设置里能看到存储用了多少", en: "See how much storage you've used in Settings" }, items: [
    { k: "new", zh: "设置里显示数据和文件各用了多少，快满时变黄变红", en: "Settings shows how much data and file space is used, turning yellow then red as it fills" }
  ] },
  { v: "2026-10-26.1", title: { zh: "浏览器标签上有了小图标", en: "A small icon in the browser tab" }, items: [
    { k: "better", zh: "浏览器标签页上显示应用的小图标", en: "The app now shows its icon in the browser tab" }
  ] },
  { v: "2026-10-25.29", title: { zh: "电脑上今天页两栏排得更顺手", en: "A handier two-column Today page on computers" }, items: [
    { k: "better", zh: "电脑上左边是今日习惯和家人，右边是读经、任务、笔记", en: "On computers, habits and family sit on the left; reading, tasks and notes on the right" }
  ] },
  { v: "2026-10-25.28", title: { zh: "备份记录不会再忽有忽无", en: "Backup history no longer comes and goes" }, items: [
    { k: "fix", zh: "Google 登录过期时，备份列表不再变空", en: "The backup list no longer goes blank when your Google sign-in expires" },
    { k: "better", zh: "过期时会提示，点一下重新登录并刷新", en: "You'll see a notice; one tap signs you in again and refreshes" }
  ] },
  { v: "2026-10-25.27", title: { zh: "「小Y问」改名「咩咩咩」，换上小羊图标", en: "Ask Y is now Baa Baa, with a little lamb icon" }, items: [
    { k: "better", zh: "AI 问询改名「咩咩咩」，助手叫「咩咩」", en: "The AI page is now called Baa Baa" },
    { k: "better", zh: "四个应用统一用可爱的小羊图标", en: "All four apps share the same cute lamb icon" }
  ] },
  { v: "2026-10-25.26", title: { zh: "备份记录更清爽", en: "A tidier backup history" }, items: [
    { k: "better", zh: "默认只显示最近 3 条，更早的可以展开", en: "Shows the latest 3 backups; expand to see older ones" },
    { k: "better", zh: "来源默认选 Google Drive", en: "Google Drive is picked as the source by default" }
  ] },
  { v: "2026-10-25.25", title: { zh: "新增「小Y问」：让 AI 帮你回顾", en: "New Ask Y: let AI help you look back" }, items: [
    { k: "new", zh: "我的 → 小Y问：灵修、身体、专注、祷告等七个话题", en: "Me → Ask Y: seven topics like devotions, health, focus and prayer" },
    { k: "new", zh: "没设置 AI 时，一键复制问题去常用的 AI 网站问", en: "Without an AI key, copy the question to your favorite AI site in one tap" },
    { k: "better", zh: "只发统计数字，不发祷告内容、笔记和家人姓名", en: "Only numbers are sent, never prayers, notes or family names" }
  ] },
  { v: "2026-10-25.24", title: { zh: "选好的 Drive 文件夹能正常写入", en: "The Drive folder you pick now works reliably" }, items: [
    { k: "fix", zh: "在 Drive 里选的文件夹，备份时不会再写不进去", en: "Backups no longer fail to save into a Drive folder you picked" }
  ] },
  { v: "2026-10-25.23", title: { zh: "Drive 文件夹怎么选，写得更清楚", en: "Clearer help for choosing a Drive folder" }, items: [
    { k: "better", zh: "想用 Drive 里已有的文件夹，会提示你点「选一个文件夹」", en: "A hint points you to Choose a folder for an existing Drive folder" }
  ] },
  { v: "2026-10-25.22", title: { zh: "升级后云盘不用重新连接", en: "No need to reconnect cloud drives after the update" }, items: [
    { k: "fix", zh: "原来连好的云盘升级后照样能用", en: "Cloud drives you'd already connected keep working after the update" }
  ] },
  { v: "2026-10-25.21", title: { zh: "定时备份交给小月亮统一做", en: "Scheduled backups now run from Little Moon" }, items: [
    { k: "better", zh: "定时备份由小月亮统一做，这里手动备份和恢复", en: "Little Moon handles scheduled backups; back up and restore by hand here" },
    { k: "better", zh: "云盘连一次，四个应用都能用", en: "Connect a cloud drive once for all four apps" },
    { k: "better", zh: "恢复只补上缺的，不覆盖也不删除", en: "Restoring only adds what's missing; nothing is overwritten or deleted" },
    { k: "new", zh: "能直接用小月亮打包的备份文件恢复", en: "Restore straight from a Little Moon backup file" }
  ] },
  { v: "2026-10-25.20", title: { zh: "可以直接备份到 Google Drive 和 Dropbox", en: "Back up straight to Google Drive or Dropbox" }, items: [
    { k: "new", zh: "手机、电脑都能直接连 Google Drive 或 Dropbox", en: "Connect Google Drive or Dropbox on phone or computer" },
    { k: "new", zh: "已有的备份按来源查看，可下载、恢复、删除", en: "Browse existing backups by source to download, restore or delete" }
  ] },
  { v: "2026-10-25.19", title: { zh: "今天页重新设计，加了统计卡", en: "A redesigned Today page with summary cards" }, items: [
    { k: "new", zh: "习惯、任务、读经、祷告四张统计卡，全做完变绿", en: "Four cards for habits, tasks, reading and prayer turn green when done" },
    { k: "better", zh: "点统计卡直接跳到对应的地方", en: "Tap a card to jump to that section" },
    { k: "better", zh: "逾期和马上要做的事放在最上面", en: "Overdue and upcoming items show at the top" }
  ] },
  { v: "2026-10-25.18", title: { zh: "备份页更好用，可以备份到云盘文件夹", en: "An easier backup page, with cloud sync folders" }, items: [
    { k: "better", zh: "备份页重新排版，状态和主按钮一目了然", en: "The backup page shows status and main buttons at a glance" },
    { k: "new", zh: "可备份到 Google Drive、Dropbox 等云盘的同步文件夹", en: "Back up into the sync folder of Google Drive, Dropbox and others" }
  ] },
  { v: "2026-10-25.17", title: { zh: "新增「备份与恢复」", en: "New Backup & restore" }, items: [
    { k: "new", zh: "我的 → 备份与恢复：一键备份或下载一份", en: "Me → Backup & restore: back up or download a copy in one tap" },
    { k: "new", zh: "可以按周、按月定时备份", en: "Schedule backups weekly or monthly" },
    { k: "new", zh: "从备份文件恢复，先预览再确认", en: "Restore from a backup file, with a preview first" }
  ] },
  { v: "2026-10-24.16", title: { zh: "「习惯与用药」页重新排版", en: "A cleaner Habits & meds page" }, items: [
    { k: "better", zh: "顶上四个标签：全部、习惯、用药、归档，带数量", en: "Four tabs at the top (All, Habits, Meds, Archived) with counts" },
    { k: "better", zh: "每行一眼看到目标、提醒时间和家人是否可见", en: "Each row shows the goal, reminder time and whether family can see it" },
    { k: "better", zh: "用药显示还剩多少、约能吃几天", en: "Meds show how many are left and about how many days that lasts" }
  ] },
  { v: "2026-10-24.15", title: { zh: "页面统一排版，手机电脑都好用", en: "Consistent pages that work on phone and computer" }, items: [
    { k: "better", zh: "各页标题、卡片和按钮统一，电脑上今天页分两栏", en: "Headings, cards and buttons match across pages; Today uses two columns on computers" },
    { k: "better", zh: "筛选统一成一个下拉按钮加搜索框", en: "Filters are one dropdown button plus a search box everywhere" },
    { k: "better", zh: "灵修笔记移到祷告页里，代祷也能搜索", en: "Devotional notes moved into the Prayer tab, and prayer requests are searchable" }
  ] },
  { v: "2026-10-24.14", title: { zh: "灵修笔记按月翻看，还有「历史上的今天」", en: "Browse notes by month, plus On this day" }, items: [
    { k: "new", zh: "笔记按月翻页，可以直接选月份", en: "Page through notes by month or jump to any month" },
    { k: "new", zh: "历史上的今天：往年同一天写的笔记", en: "On this day: notes you wrote on the same date in past years" },
    { k: "better", zh: "导出时可以只导出这个月", en: "Export just this month's notes if you like" }
  ] },
  { v: "2026-10-24.13", title: { zh: "笔记可以加粗、加标题、列清单", en: "Notes support bold, headings and lists" }, items: [
    { k: "new", zh: "写笔记有工具栏：粗体、标题、列表、引用", en: "A toolbar for bold, headings, lists and quotes" },
    { k: "new", zh: "可以预览，也可以全屏写", en: "Preview your note or write in full screen" }
  ] },
  { v: "2026-10-24.12", title: { zh: "新增「灵修笔记」", en: "New devotional notes" }, items: [
    { k: "new", zh: "记读书心得、读经领受、遇到的问题和圣灵感动", en: "Write down reading reflections, insights from Scripture, questions and promptings" },
    { k: "new", zh: "拍照识字，筛选搜索，导出打印", en: "Snap a photo to capture text; filter, search, export and print" },
    { k: "new", zh: "可以分享给指定的家人", en: "Share notes with chosen family members" }
  ] },
  { v: "2026-10-24.11", title: { zh: "左滑删除不再打乱排版", en: "Swipe to delete no longer messes up layouts" }, items: [
    { k: "fix", zh: "能左滑删除的行，样子和排版保持原样", en: "Rows you can swipe to delete keep their normal look and layout" }
  ] },
  { v: "2026-10-24.10", title: { zh: "只有该删的行才能左滑", en: "Only deletable rows can be swiped" }, items: [
    { k: "fix", zh: "不该删的地方不会再被误滑出删除", en: "Swiping no longer shows Delete in places that shouldn't have it" }
  ] },
  { v: "2026-10-24.9", title: { zh: "「我的」页重新整理，习惯与用药合成一页", en: "A reorganized Me page; habits and meds on one page" }, items: [
    { k: "better", zh: "我的页分成「每天要做的」「提醒与设置」两组", en: "The Me page is grouped into Daily and Reminders & settings" },
    { k: "better", zh: "习惯和用药在一页里，可以筛选", en: "Habits and meds share one page with filters" },
    { k: "new", zh: "药快吃完时标红「该补货了」", en: "Meds running low are marked Time to restock" }
  ] },
  { v: "2026-10-24.8", title: { zh: "左滑后点删除按钮有反应了", en: "The Delete button after swiping works now" }, items: [
    { k: "fix", zh: "左滑露出红色按钮后，点它就能删除", en: "Tapping the red button after swiping now deletes the row" }
  ] },
  { v: "2026-10-24.6", title: { zh: "左滑删除不改变行的样子", en: "Swipe to delete keeps rows looking the same" }, items: [
    { k: "fix", zh: "加了左滑删除的行，样式照旧", en: "Rows with swipe to delete keep their original style" }
  ] },
  { v: "2026-10-24.5", title: { zh: "左滑就能删除", en: "Swipe left to delete" }, items: [
    { k: "new", zh: "放弃的任务、今天的读经记录可以左滑删除", en: "Swipe left to delete dropped tasks and today's reading entries" }
  ] },
  { v: "2026-10-24.4", title: { zh: "往下滚时顶上显示站名，点它回到顶部", en: "A slim top bar while scrolling; tap to jump back up" }, items: [
    { k: "new", zh: "页面往下滚后，顶上有一条窄条，点它回到顶部", en: "After you scroll down, a slim bar appears at the top; tap it to go back up" }
  ] },
  { v: "2026-10-24.3", title: { zh: "新增「任务」：今天、计划、清单", en: "New Tasks: today, plan and list" }, items: [
    { k: "new", zh: "任务页：今天、计划（日、周、月）、清单、已完成", en: "Tasks tab: Today, Plan (day, week, month), List and Done" },
    { k: "new", zh: "分类、优先级、重复、子步骤、提醒，一句话就能添加", en: "Categories, priority, repeats, sub-steps and reminders; add a task in one line" },
    { k: "new", zh: "逾期会提醒，拖太久会请你做个决定", en: "Overdue tasks get nudges, and long-delayed ones ask you to decide" },
    { k: "new", zh: "有日期的任务出现在日历订阅里", en: "Tasks with dates show up in your calendar subscription" }
  ] },
  { v: "2026-10-24.2", title: { zh: "手机上版本号不再挤", en: "Version number fits on phones" }, items: [
    { k: "fix", zh: "手机窄屏时版本号放在同步状态下面", en: "On narrow phones the version number sits below the sync status" }
  ] },
  { v: "2026-10-24.1", title: { zh: "顶栏显示版本号", en: "Version number in the header" }, items: [
    { k: "new", zh: "同步状态旁边显示版本号，更新了没有一看就知道", en: "The version number sits next to the sync status, so you can tell if you're up to date" }
  ] },
  { v: "2026-10-23.3", title: { zh: "忘了打卡？可以补记前几天", en: "Forgot to check in? Log earlier days" }, items: [
    { k: "new", zh: "今天页可以切到前几天，补记打卡、读经、服药", en: "Switch Today to an earlier day to log habits, reading and meds" },
    { k: "better", zh: "最多补 12 周内的，点「回到今天」就回来", en: "Go back up to 12 weeks; tap Back to today to return" }
  ] },
  { v: "2026-10-23.2", title: { zh: "新增专注计时，还会提醒你护眼", en: "New focus timer with eye-rest reminders" }, items: [
    { k: "new", zh: "番茄钟：专注 25 分钟、休息 5 分钟", en: "Pomodoro timer: 25 minutes of focus, 5 minutes of rest" },
    { k: "new", zh: "专注中每 20 分钟提醒看远处 20 秒", en: "Every 20 minutes of focus, a reminder to look far away for 20 seconds" },
    { k: "new", zh: "完成的专注自动记下，回顾页能看到", en: "Finished focus sessions are logged and show up in Review" }
  ] },
  { v: "2026-10-23.1", title: { zh: "换语言更方便", en: "Easier language switching" }, items: [
    { k: "better", zh: "顶栏地球按钮选语言，会记在你的账号里", en: "Pick a language from the globe button; it's saved to your account" }
  ] },
  { v: "2026-10-22.2", title: { zh: "日历提醒跟着你选的语言", en: "Calendar reminders follow your language" }, items: [
    { k: "better", zh: "日历订阅里的标题和说明用你选的语言", en: "Calendar event titles and notes use the language you picked" }
  ] },
  { v: "2026-10-22.1", title: { zh: "右上角一键切换姊妹应用", en: "Switch between sister apps from the top right" }, items: [
    { k: "better", zh: "右上角的九宫格按钮可切换到其他三个应用", en: "The grid button at the top right switches to the other three apps" }
  ] },
  { v: "2026-10-21.1", title: { zh: "牧羊人上线：记录身、心、灵", en: "Shepherd launches: track body, mind and spirit" }, items: [
    { k: "new", zh: "读经计划，可展开和合本或英文经文", en: "Bible reading plans with Chinese or English text you can expand" },
    { k: "new", zh: "祷告清单和打卡", en: "Prayer lists and check-ins" },
    { k: "new", zh: "锻炼、饮食、睡眠、用药等习惯，可开给家人看", en: "Habits for exercise, eating, sleep, meds and more, shareable with family" },
    { k: "new", zh: "回顾页看每周走势，日历订阅按时提醒", en: "Review weekly trends, and get reminders through a calendar subscription" }
  ] }
];
