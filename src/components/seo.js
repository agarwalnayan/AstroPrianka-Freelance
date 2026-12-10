import {useEffect} from 'react';
export default function useMeta(title,desc){
useEffect(()=>{
 document.title=title;
 let m=document.querySelector('meta[name=description]');
 if(m)m.content=desc;
 const ogTitle=document.querySelector('meta[property="og:title"]');
 const ogDescription=document.querySelector('meta[property="og:description"]');
 if(ogTitle)ogTitle.content=title;
 if(ogDescription)ogDescription.content=desc;
},[title,desc]);
}
