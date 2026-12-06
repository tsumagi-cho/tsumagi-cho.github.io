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
  box.className="travel-access-counter";
  box.style.cssText="margin:1rem 0;display:flex;align-items:center;flex-wrap:wrap;gap:.5rem;font-size:.85rem";
  const label=doc.createElement("span");
  label.textContent=lang==="zh"?"访问统计":lang==="en"?"Visitor counter":"アクセスカウンター";
  box.appendChild(label);
  const script=doc.createElement("script");
  script.src="https://www.stats4u.net/s4u.js";
  script.dataset.id=counterId;
  script.dataset.style="3300";
  script.async=true;
  script.addEventListener("load",reportView,{once:true});
  footer.appendChild(box);
  box.appendChild(script);
})(document, location, window, counterId);
})();
