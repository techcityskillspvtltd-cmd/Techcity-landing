/**
 * Inline bootstrap for components/motion/scroll-reveal, kept in a plain module
 * so the server layout can embed the string.
 *
 * Runs before first paint (inline in <body>): turns on the hero-copy hiding
 * unless the visitor prefers reduced motion, and switches it back off if the
 * reveal script has not started within a few seconds.
 */
export const scrollRevealBootstrap = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.setAttribute('data-rv-on','');setTimeout(function(){if(!window.__rv)d.removeAttribute('data-rv-on')},4000)}catch(e){}})();`;
