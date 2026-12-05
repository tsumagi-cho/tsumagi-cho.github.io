/* Travel site analytics: Stats4U. Use only the public ID issued specifically for this site. */
(() => {
  "use strict";
  const counterId = ""; // Set to the newly issued public data-id. Never store the private management key.
  const counterStyle = "3300";
  if (!/^\d{5,20}$/.test(counterId)) return; // No external request or dummy counter before activation.
  if (!location.pathname.startsWith("/japantraveladdict/")) return;
  if (document.querySelector('script[src="https://www.stats4u.net/s4u.js"]')) return;
  const footer = document.querySelector("footer .wrap") || document.querySelector("footer") || document.querySelector("main") || document.body;
  if (!footer) return;
  const box = document.createElement("div");
  box.className = "travel-access-counter";
  box.style.cssText = "margin:1rem 0;display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;font-size:.85rem";
  const lang = document.documentElement.lang.toLowerCase();
  const label = document.createElement("span");
  label.textContent = lang.startsWith("zh") ? "访问统计" : lang.startsWith("en") ? "Visitor counter" : "アクセスカウンター";
  box.appendChild(label);
  const script = document.createElement("script");
  script.src = "https://www.stats4u.net/s4u.js";
  script.dataset.id = counterId;
  script.dataset.style = counterStyle;
  script.async = true;
  footer.appendChild(box);
  box.appendChild(script);
})();
