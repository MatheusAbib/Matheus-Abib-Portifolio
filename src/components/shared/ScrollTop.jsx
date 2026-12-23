import React, { useEffect, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

export default function ScrollTop(){
  const [show,setShow]=useState(false);
  const {t}=useTranslation();
  const go=useSectionNavigation();
  useEffect(()=>{
    const about=document.getElementById('sobre-mim');
    if(!about) return;
    const check=()=>setShow(about.getBoundingClientRect().bottom <= (document.getElementById('header')?.offsetHeight || 80)+28);
    const observer=new ResizeObserver(check);
    observer.observe(document.querySelector('main'));
    window.addEventListener('scroll',check,{passive:true});
    window.addEventListener('resize',check);
    check();
    return ()=>{
      observer.disconnect();
      window.removeEventListener('scroll',check);
      window.removeEventListener('resize',check);
    };
  },[]);
  if(!show) return null;
  return <button type="button" className="back-home" onClick={()=>go('hero')} title={t('footer_back_to_top')} aria-label={t('footer_back_to_top')}><i className="bi bi-arrow-up" aria-hidden="true"/></button>;
}
