const d=document.querySelector('dialog'),q=d.querySelector('input'),r=document.querySelector('#results');
document.querySelector('#find').onclick=()=>{d.showModal();q.focus();q.select();q.oninput()};
q.oninput=()=>{
 const term=q.value.trim().toLowerCase();r.textContent=term?'Совпадений нет':'Например, MCP или генерация видео';
 if(!term)return;
 let count=0;
 for(const [url,title,body] of entries){
 const at=body.toLowerCase().indexOf(term);if(at<0)continue;
 if(!count++)r.textContent='';
 const a=document.createElement('a'),b=document.createElement('b');
 b.textContent=title;a.href=url;a.append(b, (at>45?'…':'')+body.slice(Math.max(0,at-45),at+105)+(body.length>at+105?'…':''));a.onclick=()=>d.close();r.append(a)
 }
};
for(const pre of document.querySelectorAll('pre')){
 const btn=document.createElement('button');btn.textContent='Копировать';
 btn.onclick=async()=>{try{await navigator.clipboard.writeText(pre.innerText);btn.textContent='Скопировано'}catch{btn.textContent='Выделите текст вручную'}};
 pre.before(btn)
}
q.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();d.close()}});
