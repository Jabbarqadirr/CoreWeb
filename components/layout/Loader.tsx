import Image from "next/image";

/**
 * First-visit logo reveal. Runs on CSS alone so it starts before hydration.
 * An inline script in <head> marks repeat visitors and the loader is never shown to them.
 * Total time: ~1.1s.
 */
export function Loader() {
  return (
    <div aria-hidden="true" className="cw-loader fixed inset-0 z-[100] grid place-items-center bg-ink">
      <div className="cw-loader-mark relative">
        <Image src="/logo.png" alt="" width={72} height={72} className="rounded-[22%]" />
      </div>
      <style>{`
        html[data-visited] .cw-loader { display: none; }
        .cw-loader { animation: cw-out 0.5s cubic-bezier(0.76,0,0.24,1) 0.6s forwards; }
        .cw-loader-mark { animation: cw-in 0.6s cubic-bezier(0.16,1,0.3,1) both; }
        @keyframes cw-in { from { clip-path: inset(50% 50% 50% 50% round 16px); transform: scale(.8) rotate(-8deg); } to { clip-path: inset(0 0 0 0 round 16px); transform: none; } }
        @keyframes cw-out { to { clip-path: inset(0 0 100% 0); visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .cw-loader { display: none; } }
      `}</style>
    </div>
  );
}

/**
 * Inline, render-blocking: marks repeat visits before first paint and sets --intro,
 * the delay hero animations wait so they land as the loader lifts.
 */
export const visitedScript = `try{var d=document.documentElement;if(localStorage.getItem('cw-visited')){d.dataset.visited='1';d.style.setProperty('--intro','0.1s')}else{localStorage.setItem('cw-visited','1');d.style.setProperty('--intro','0.9s')}}catch(e){}`;
