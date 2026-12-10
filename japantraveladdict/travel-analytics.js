/* Travel site only. Set the dedicated Stats4U PUBLIC data-id; never store owner keys. */
(() => {
  const counterId = "2578049110";
  (function initTravelAnalytics(doc,loc,win,counterId){
  "use strict";
  if(!loc.pathname.startsWith("/japantraveladdict/"))return;
  const raw=(doc.documentElement.lang||"").toLowerCase();
  const lang=raw.startsWith("zh")?"zh":raw.startsWith("en")?"en":"ja";
  for(const a of doc.querySelectorAll('.booking-box a[rel~="sponsored"]')){
    if(a.protocol!=="https:")continue;
    const host=a.hostname.toLowerCase();
    const partner=(host==="trip.com"||host.endsWith(".trip.com"))?"trip":(host==="klook.com"||host.endsWith(".klook.com"))?"klook":"";
    const placement=a.closest(".booking-box--mid")?"mid":a.closest(".booking-box--end")?"end":"";
    if(partner&&placement)a.setAttribute("data-s4u-event",`${partner}-${lang}-${placement}`);
  }
  if(!/^\d{5,20}$/.test(counterId))return;
  let viewSent=false;
  const reportView=()=>{
    if(viewSent||!win.s4u||typeof win.s4u.event!=="function")return;
    try{win.s4u.event("view-"+lang,counterId);viewSent=true;}catch{/* Never disrupt navigation. */}
  };
  const installed=doc.querySelector('script[src="https://www.stats4u.net/s4u.js"]');
  if(installed){
    if(installed.dataset.id===counterId){
      installed.addEventListener("load",reportView,{once:true});
      reportView();
    }
    return;
  }
  const footer=doc.querySelector("footer .wrap")||doc.querySelector("footer")||doc.querySelector("main")||doc.body;
  if(!footer)return;
  const box=doc.createElement("div");
  box.className="site-visit-counter";
  const label=doc.createElement("span");
  label.textContent=lang==="zh"?"页面浏览次数（累计）":lang==="en"?"Total page views":"ページ閲覧回数（累計）";
  box.appendChild(label);
  const script=doc.createElement("script");
  script.src="https://www.stats4u.net/s4u.js";
  script.dataset.id=counterId;
  script.dataset.style="3300";
  script.async=true;
  script.referrerPolicy="no-referrer";
  script.addEventListener("load",reportView,{once:true});
  footer.appendChild(box);
  box.appendChild(script);
  const credit=doc.createElement("div");
  credit.className="counter-credit";
  credit.textContent=lang==="zh"?"计数器由以下服务提供：":lang==="en"?"Counter provided by: ":"カウンター提供：";
  const provider=doc.createElement("a");
  provider.href="https://www.stats4u.net/";
  provider.target="_blank";
  provider.rel="noopener noreferrer";
  provider.referrerPolicy="no-referrer";
  provider.textContent="Stats4U";
  credit.appendChild(provider);
  footer.appendChild(credit);
})(document, location, window, counterId);
})();
