let e=null,t=!1;export function initToast(){if(t)return;t=!0;let n=document.createElement(`style`);n.id=`gp-next-toast-styles`,n.textContent=`
.ge-toast{background:var(--gp-panel,#232832);color:var(--gp-text-primary,#f5f7fc);padding:12px 14px;border-radius:12px;font-size:13px;font-family:var(--gp-font-ui,system-ui,sans-serif);font-weight:500;
  box-shadow:0 8px 24px rgba(0,0,0,.25),inset 0 1px rgba(255,255,255,.06);opacity:0;transform:translateX(12px);transition:opacity .2s,transform .2s;border:1px solid var(--gp-border,rgba(225,235,255,.16));border-left:3px solid var(--gp-accent,#a4ccff);max-width:280px;overflow-wrap:anywhere;line-height:1.6;cursor:pointer;}
.ge-toast.ge-show{opacity:1;transform:translateX(0);}
.ge-toast.ge-success{border-left-color:var(--gp-success,#a8e6bc);}
.ge-toast.ge-error{border-left-color:var(--gp-error,#ffb4ad);}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.ge-toast{background:var(--gp-panel-glass,rgba(24,29,38,.9));-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);}}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){.ge-toast{background:var(--gp-panel,#232832);-webkit-backdrop-filter:none;backdrop-filter:none;}}
@media (prefers-contrast:more){.ge-toast{border-color:#8996aa;}}
@media (prefers-reduced-motion:reduce){.ge-toast{transition:none;transform:none;}}
`,document.head.appendChild(n),e=document.createElement(`div`),e.id=`ge-toast-wrap`,e.style.cssText=`position:fixed;top:16px;right:16px;z-index:2147483647;display:flex;flex-direction:column;gap:8px;pointer-events:none;`,document.body.appendChild(e)}export function showToast(n,r=``,i=3500){t||initToast();let a=document.createElement(`div`);for(a.className=`ge-toast${r?` ge-`+r:``}`,a.textContent=n,a.style.pointerEvents=`auto`,a.addEventListener(`click`,()=>{a.classList.remove(`ge-show`),setTimeout(()=>a.remove(),250)}),e.appendChild(a),requestAnimationFrame(()=>a.classList.add(`ge-show`)),setTimeout(()=>{a.classList.remove(`ge-show`),setTimeout(()=>a.remove(),250)},i);e.children.length>5;)e.firstChild.remove()}
