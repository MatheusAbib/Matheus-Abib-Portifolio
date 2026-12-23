import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useTranslation } from '../hooks/useTranslation';
import '../styles/motion.css';

gsap.registerPlugin(ScrollTrigger);

export default function Flow(){
  const {language}=useTranslation();
  useLayoutEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      
      const section=document.querySelector('#portfolio');
      if(section && window.innerWidth >= 769) gsap.fromTo(section,{'--edge':'11%','--curve':'32px','--work-scale':.78,'--work-top':'32px'},{
        '--edge':'0%','--curve':'0px','--work-scale':1,'--work-top':'0px',ease:'none',
        scrollTrigger:{trigger:section,start:'top bottom',end:()=> 'top '+((document.getElementById('header')?.offsetHeight || 80)+48)+'px',scrub:true,invalidateOnRefresh:true}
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

      gsap.from('.intro-copy > *',{
        y:17,opacity:0,stagger:.085,duration:.65,ease:'power3.out',clearProps:'opacity,transform'});
      
    });
    let frame;
    const observer=new ResizeObserver(()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
    });
    observer.observe(document.querySelector('main'));
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);mm.revert()};
  },[language]);
  return null;
}

