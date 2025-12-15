const yearEl=document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const dict = {
  zh: {
    nav_features: "功能",
    nav_how: "如何使用",
    nav_faq: "FAQ",
    nav_download: "下载",
    badge: "v1.11 · 专业版 UI · 适配 OldTwitter",
    hero_title: "让自动关注更干净：只关注“真正活跃”的账号",
    hero_subtitle: "过滤 ❌ 不活跃、🕒 长期不活跃、↻ 转推/复读号。支持粉丝/关注数门槛、跳过链接/钱包/已关注你。还有浮动进度条与一键取消，放心跑。",
    cta_chrome: "Chrome 安装（填你的链接）",
    cta_zip: "下载 ZIP（本地安装）",
    hero_note: "提示：建议设置 1500–3000ms 延迟，降低频率更安全。",
    trust_1: "图标异步加载也能稳定识别",
    trust_2: "强制永不关注（硬规则）",
    trust_3: "设置页卡片化 + 高级配色",
    summary_title: "当前策略",
    summary_1: "只关注：无图标活跃账号",
    summary_2: "永不关注：❌ 🕒 ↻",
    summary_3: "跳过：链接 / 钱包 / 已关注你",
    summary_4: "支持：粉丝/关注数门槛",
    mock_card_title: "活跃度过滤",
    mock_card_sub: "图标稳定检测 + 硬黑名单",
    mock_card2_title: "数量过滤",
    mock_card2_sub: "Max followers / following",
    floating: "Following",
    features_title: "核心功能",
    features_lead: "为 OldTwitter + 新版 X 打造的“可控自动关注”。少踩坑，多命中。",
    f1_t: "永不关注（硬规则）",
    f1_s: "无论任何模式，遇到 ❌ / 🕒 / ↻ 直接跳过，避免脏关注。",
    f2_t: "OldTwitter 图标稳定检测",
    f2_s: "图标异步加载也能正确识别，不会误把 🕒 当作活跃。",
    f3_t: "粉丝/关注数过滤",
    f3_s: "支持只关注 followers ≤ 100 / following ≤ 100 等策略。",
    f4_t: "跳过链接 / 钱包 / 已关注你",
    f4_s: "减少 bot / 拉群 / 空投盘账号，关注更干净。",
    f5_t: "设置页卡片化 UI",
    f5_s: "分区清晰、配色高级，跑之前一眼看懂当前策略。",
    f6_t: "浮动进度条 + CANCEL",
    f6_s: "页面左上角实时显示 2/15，可随时取消，体验更像“产品”。",
    how_title: "如何使用",
    how_1t: "安装扩展",
    how_1s: "从 Chrome Web Store（推荐）或 ZIP 本地安装。",
    how_2t: "打开设置页",
    how_2s: "点击扩展图标 → Settings，设置过滤规则并保存。",
    how_3t: "开始运行",
    how_3s: "回到 X/Twitter 页面，点 Start，左上角显示进度。",
    how_4t: "随时取消",
    how_4s: "点击 CANCEL 或 Stop，立即停止。",
    callout_t: "建议参数（更稳）",
    callout_s: "Delay：1500–3000ms · Max follows：15–30 · Activity：Active only（无图标）",
    faq_title: "FAQ",
    q1: "会不会误关注 🕒 或 ❌？",
    a1: "不会。OldTwitter 下有“硬规则”永不关注 ❌🕒↻，并且做了图标稳定检测。",
    q2: "为什么建议慢一点？",
    a2: "更接近人类操作，降低风控触发概率。建议 1500–3000ms。",
    q3: "能不能更精准识别机器人？",
    a3: "目前用“链接/钱包/关键词”等轻量过滤。后续可做“打开资料页二次验证”模式（更准但更慢）。",
    footercta_t: "准备好了？",
    footercta_s: "把你的 Chrome 商店链接或下载链接填到按钮里就能上线推广。",
    footercta_btn: "去下载",
    backtop: "回到顶部",
    contact: "联系：填你的邮箱/Telegram",
    footer_meta: "© <span id=\"year\"></span> 阿灰 · Made for OldTwitter + X"
  },
  en: {
    nav_features: "Features",
    nav_how: "How it works",
    nav_faq: "FAQ",
    nav_download: "Download",
    badge: "v1.11 · Pro UI · OldTwitter-optimized",
    hero_title: "Cleaner auto-follow: only follow truly active accounts",
    hero_subtitle: "Filters ❌ inactive, 🕒 long inactive, ↻ retweet-only. Supports follower/following thresholds, skips links/wallets/people who already follow you. Includes a floating progress bar + one-click cancel.",
    cta_chrome: "Install on Chrome (add your link)",
    cta_zip: "Download ZIP (manual install)",
    hero_note: "Tip: 1500–3000ms delay is safer to reduce rate-limit risk.",
    trust_1: "Stable even with async icons",
    trust_2: "Hard NEVER-follow rules",
    trust_3: "Card-based Pro settings UI",
    summary_title: "Current strategy",
    summary_1: "Only follow: active (no icon)",
    summary_2: "Never follow: ❌ 🕒 ↻",
    summary_3: "Skip: links / wallets / already follows you",
    summary_4: "Supports: follower/following limits",
    mock_card_title: "Activity filter",
    mock_card_sub: "Icon-stable checks + hard blacklist",
    mock_card2_title: "Count filters",
    mock_card2_sub: "Max followers / following",
    floating: "Following",
    features_title: "Core features",
    features_lead: "A controllable auto-follow tool for OldTwitter + modern X. Fewer mistakes, better targets.",
    f1_t: "Hard NEVER-follow rules",
    f1_s: "No matter the mode, ❌ / 🕒 / ↻ are always skipped.",
    f2_t: "OldTwitter icon-stable detection",
    f2_s: "Handles async icon rendering to avoid false “active” matches.",
    f3_t: "Follower / following thresholds",
    f3_s: "E.g., only follow accounts with followers ≤ 100 / following ≤ 100.",
    f4_t: "Skip links / wallets / followers",
    f4_s: "Reduce bots, shills, and airdrop spam accounts.",
    f5_t: "Card-based Pro settings UI",
    f5_s: "Clear sections + premium colors so you understand the strategy instantly.",
    f6_t: "Floating progress + CANCEL",
    f6_s: "Shows live progress (2/15) and lets you stop anytime.",
    how_title: "How to use",
    how_1t: "Install the extension",
    how_1s: "Use Chrome Web Store (recommended) or manual ZIP install.",
    how_2t: "Open Settings",
    how_2s: "Click the extension icon → Settings, configure filters and save.",
    how_3t: "Run on X/Twitter",
    how_3s: "Go back to X/Twitter and press Start. Progress appears top-left.",
    how_4t: "Cancel anytime",
    how_4s: "Click CANCEL or Stop to stop immediately.",
    callout_t: "Recommended settings (safer)",
    callout_s: "Delay: 1500–3000ms · Max follows: 15–30 · Activity: Active only (no icon)",
    faq_title: "FAQ",
    q1: "Will it accidentally follow 🕒 or ❌ accounts?",
    a1: "No. OldTwitter has hard NEVER-follow rules for ❌🕒↻ plus icon-stable checks.",
    q2: "Why go slower?",
    a2: "It’s closer to human behavior and reduces risk of rate-limits. 1500–3000ms is recommended.",
    q3: "Can it detect bots more accurately?",
    a3: "Current filters are lightweight (links/wallets/keywords). A future “open profile & verify” mode can be added (slower but more accurate).",
    footercta_t: "Ready to ship?",
    footercta_s: "Add your Chrome Store link or ZIP link to the buttons and start promoting.",
    footercta_btn: "Go to download",
    backtop: "Back to top",
    contact: "Contact: add your email/Telegram",
    footer_meta: "© <span id=\"year\"></span> A Hui · Made for OldTwitter + X"
  }
};

let current = "zh";
const langBtn=document.getElementById('langBtn');

function applyLang(lang){
  current = lang;
  document.documentElement.lang = (lang === "zh") ? "zh-Hans" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.getAttribute("data-i18n");
    if(!key) return;
    if(dict[lang] && dict[lang][key] != null){
      el.innerHTML = dict[lang][key];
    }
  });
  langBtn.textContent = (lang === "zh") ? "中文 / EN" : "EN / 中文";
}

langBtn.addEventListener("click", ()=>{
  applyLang(current === "zh" ? "en" : "zh");
});

applyLang("zh");
