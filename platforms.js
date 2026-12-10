'use strict';
(()=>{
 const blocks=[...document.querySelectorAll('pre[data-os-kind]')].filter(p=>p.dataset.osKind!=='setup');
 if(!blocks.length)return;
 const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls||'';if(text)e.textContent=text;return e;};
 const panel=make('section','os-panel');panel.setAttribute('aria-label','Command operating system');
 const title=make('strong','','Your workstation');panel.append(title);
 const group=make('div','os-options');panel.append(group);
 const help=make('p','os-help');panel.append(help);
 const link=make('a','','Platform setup');link.href='platforms.html';panel.append(link);
 const options=['Windows','macOS','Linux'];let current='Linux';try{const saved=localStorage.getItem('itlab-os');if(options.includes(saved))current=saved;}catch{}
 const entries=blocks.map(p=>{const original=p.textContent;const note=make('div','os-note');const variant=make('div','os-variant');p.after(note,variant);return{p,original,note,variant};});
 const buttons=options.map(o=>{const b=make('button','os-button',o);b.type='button';b.addEventListener('click',()=>{current=o;try{localStorage.setItem('itlab-os',o);}catch{}render();});group.append(b);return b;});
 async function copy(text){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true;}}catch{}const t=make('textarea','clipboard-temp');t.value=text;document.body.append(t);t.select();try{return document.execCommand('copy');}catch{return false;}finally{t.remove();}}
 function render(){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(options[i]===current)));help.textContent=current==='Windows'?'Use the portal Kali terminal for Bash. Optional native checks use Windows PowerShell.':`Use the portal Kali terminal for official lab steps. Optional native checks use ${current} Terminal.`;
 entries.forEach(({p,note,variant})=>{const kind=p.dataset.osKind;note.textContent=kind==='output'?'Expected output — do not execute.':`${current} · ${p.dataset.osReason}`;variant.replaceChildren();if(kind!=='portable')return;const detail=make('details','native-details');const summary=make('summary','',`Optional ${current} native command`);const text=current==='Windows'?p.dataset.win:p.dataset.unix;const bar=make('div','command-toolbar');bar.append(make('span','command-label',current==='Windows'?'POWERSHELL':'TERMINAL'));const button=make('button','command-copy','Copy');button.type='button';button.addEventListener('click',async()=>{button.textContent=await copy(text)?'Copied!':'Copy manually';});bar.append(button);const pre=make('pre','code-block');pre.append(make('code','',text));detail.append(summary,make('p','os-help','Set your assigned domain and seat using Platform setup first. This does not create official lab evidence.'),bar,pre);variant.append(detail);});}
 const first=blocks[0];const anchor=document.querySelector('.platform-guide-link');if(anchor)anchor.after(panel);else first.before(panel);render();
})();
