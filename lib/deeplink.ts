
export function buildKeywords(recipe: {
  name: string;
  main: string[];
  tags: string[];
  time?: number;
}) {
  const parts = [recipe.name, ...recipe.main, ...recipe.tags, recipe.time ? `${recipe.time}分钟` : ""];
  return parts.filter(Boolean).join(" ");
}

// 3-step open strategy with scheme -> web -> store fallbacks
export function openDeepLink({ schemeURL, webURL, storeURL }: { schemeURL: string; webURL: string; storeURL: string; }) {
  const start = Date.now();

  // Try scheme
  const iframe = document.createElement("iframe");
  iframe.style.display = "none";
  iframe.src = schemeURL;
  document.body.appendChild(iframe);

  const T = 800;
  setTimeout(() => {
    const elapsed = Date.now() - start;
    if (document.visibilityState === "visible" && elapsed >= T) {
      window.location.href = webURL;
      setTimeout(() => {
        if (document.visibilityState === "visible") {
          window.location.href = storeURL;
        }
      }, 1500);
    }
  }, T);
}

function isApple() {
  return /iPhone|iPad|iPod|Mac/i.test(navigator.userAgent);
}

// PLACEHOLDER builders — replace URLs with the latest official docs/patterns you validate
export function buildMeituanGroceryLink({ keywords, city }: { keywords: string; city: string; }) {
  const scheme = `imeituan://www.meituan.com/search?query=${encodeURIComponent(keywords)}&city=${encodeURIComponent(city)}`;
  const web = `https://www.meituan.com/s/${encodeURIComponent(keywords)}`;
  const store = isApple()
    ? "https://apps.apple.com/cn/app/id423084029"
    : "https://a.app.qq.com/o/simple.jsp?pkgname=com.sankuai.meituan";
  return { schemeURL: scheme, webURL: web, storeURL: store };
}

export function buildMeituanWaimaiLink({ keywords, city }: { keywords: string; city: string; }) {
  const scheme = `imeituan://waimai/search?kw=${encodeURIComponent(keywords)}&city=${encodeURIComponent(city)}`;
  const web = `https://i.waimai.meituan.com/search?keyword=${encodeURIComponent(keywords)}`;
  const store = isApple()
    ? "https://apps.apple.com/cn/app/id737310995"
    : "https://a.app.qq.com/o/simple.jsp?pkgname=com.sankuai.meituan.takeoutnew";
  return { schemeURL: scheme, webURL: web, storeURL: store };
}
