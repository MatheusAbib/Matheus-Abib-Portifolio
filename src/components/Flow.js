import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useTranslation } from '../hooks/useTranslation';
import './flow.css';

gsap.registerPlugin(ScrollTrigger);

export default function Flow(){
  const {language}=useTranslation();
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      
      const section=document.querySelector('#portfolio');
      if(section) gsap.fromTo(section,{'--edge':'13%','--curve':'40px'},{
        '--edge':'0%','--curve':'0px',ease:'none',
        scrollTrigger:{trigger:section,start:'top bottom',end:'top 8%',scrub:.35}
      });
      document.querySelectorAll('.section-title').forEach(el=>{
        gsap.from(el,{
          y:20,
          opacity:0,
          duration:.65,
          ease:'power3.out',
          clearProps:'opacity,transform',
          scrollTrigger:{
            trigger:el.closest('section') || el,
            start:'top bottom',
            once:true
          }
        });
      });

      for(const row of document.querySelectorAll('.inventory-items')){
        gsap.from(row.children,{y:18,opacity:0,duration:.46,stagger:.065,ease:'power2.out',
          scrollTrigger:{trigger:row,start:'top 94%',once:true}});
      }
      gsap.from('.hero-role,.hero-introduction h1,.hero-details,.hero-stats',{
        y:17,opacity:0,stagger:.085,duration:.65,ease:'power3.out',clearProps:'opacity,transform'});
      
    });
    const observer=new ResizeObserver(()=>ScrollTrigger.refresh());
    observer.observe(document.querySelector('main'));
    return ()=>{observer.disconnect();mm.revert()};
  },[language]);
  return null;
}
