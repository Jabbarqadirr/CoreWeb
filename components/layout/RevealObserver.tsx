/**
 * One IntersectionObserver for every [data-reveal] element, as a plain inline
 * script at the end of <body>: reveals start while the HTML is still parsing,
 * not after React hydrates. Elements with data-reveal-load play immediately.
 * A MutationObserver picks up content added by client-side route changes.
 */
const script = `(function(){
var d=document,io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
var seen=new WeakSet();
function scan(){d.querySelectorAll('[data-reveal]:not(.is-in)').forEach(function(el){if(seen.has(el))return;seen.add(el);if(el.hasAttribute('data-reveal-load'))requestAnimationFrame(function(){el.classList.add('is-in')});else io.observe(el)})}
scan();
var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;scan()})}).observe(d.body,{childList:true,subtree:true});
setTimeout(function(){d.documentElement.style.setProperty('--intro','0.1s')},1500);
})();`;

export function RevealObserver() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
