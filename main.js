window.codexPlus.extension(ctx => {
  'use strict';
  const zh = navigator.language.startsWith('zh');
  const t = (a,b) => zh ? a : b;
  if (!window.Highlight || !CSS.highlights) {
    ctx.toast(t('此版本不支持原生高亮','Native highlights unavailable')); return;
  }
  const bodySelector = '[data-markdown-text-style="assistant-message"],[class*="MarkdownRoot"],[data-user-message-bubble]';
  const groupSelector = '[data-response-annotation-target],[data-local-conversation-user-anchor]';
  const blocked = 'input,textarea,[contenteditable=true],[data-codex-plus-ext],button';
  const palette = ['#ffcf37','#32d197','#5ac8ff','#ff829e','#b098ff'];
  const labels = t(['黄','绿','蓝','粉','紫'],['Yellow','Green','Blue','Pink','Purple']);
  const name = i => 'chatink-native-'+i;
  const styles = document.createElement('style');
  styles.dataset.codexPlusExt='chatink';
  styles.textContent = palette.map((color,i)=>'::highlight('+name(i)+'){background-color:'+color+'80;color:inherit}').join('');
  document.head.append(styles);
  const host=document.createElement('div');
  host.dataset.codexPlusExt='chatink';
  host.setAttribute('popover','manual');
  host.style.cssText='position:fixed;inset:auto;margin:0;padding:0;border:0;background:transparent;overflow:visible;z-index:2147483646';
  document.body.append(host);
  const ui=host.attachShadow({mode:'open'});
  const css=document.createElement('style');
  css.textContent=`
    *{box-sizing:border-box}section{font:14px/1.5 system-ui,sans-serif;color:#f6f8fc;background:#192535;border:1px solid #455568;border-radius:14px;padding:9px;box-shadow:0 6px 28px #0003;max-width:calc(100vw - 18px)}
    div{display:flex;align-items:center;gap:5px;flex-wrap:wrap}button{font:inherit;color:inherit;border:0;background:transparent;padding:6px 9px;border-radius:8px;cursor:pointer}
    button:hover,button:focus-visible{background:#394961}button.primary{background:#adebd8;color:#112e30;font-weight:600}
    button.swatch{width:19px;height:19px;padding:0;border-radius:50%;margin:0 3px}
    .swatch.active{outline:2px solid white;outline-offset:2px}
    textarea,input{font:inherit;width:100%;color:inherit;background:#101a28;border:1px solid #596678;border-radius:8px;padding:9px;margin:8px 0}
    textarea{resize:vertical;min-height:90px}article{overflow:auto;max-height:48vh}
    article button{display:block;width:100%;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;margin:5px 0}
    small{display:block;color:#b8cadf;margin:5px;white-space:pre-wrap;overflow-wrap:anywhere}
  `;
  const box=document.createElement('section'); ui.append(css,box);
  const layers=palette.map((_,i)=>{const h=new Highlight(); CSS.highlights.set(name(i),h);return h});
  let session='', records=[], index=new Map(), bindings=new Map(), frame=0, mode='', draft=null, lastRoot=null;
  const key=id=>'notes/v1/'+encodeURIComponent(id);
  const sid=()=>String(ctx.currentSessionId()||'');
  const node=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
  function button(parent,text,fn,cls=''){
    const b=node('button',text);b.type='button';b.className=cls;
    b.addEventListener('mousedown',e=>e.preventDefault());b.onclick=fn;parent.append(b);return b;
  }
  function close(){
    if(host.matches(':popover-open')) host.hidePopover();
    document.removeEventListener('scroll',dismiss,true);
    mode='';draft=null;box.replaceChildren();
  }
  function position(x,y){
    if(!host.matches(':popover-open'))host.showPopover();
    host.style.left=Math.max(8,Math.min(x,innerWidth-host.offsetWidth-9))+'px';
    host.style.top=Math.max(8,Math.min(y,innerHeight-host.offsetHeight-9))+'px';
  }
  function message(el){
    const root=el?.closest(groupSelector);
    if(!root)return;
    const conversation=root.dataset.responseAnnotationConversation;
    if(conversation&&conversation!==session)return;
    const user=root.hasAttribute('data-local-conversation-user-anchor');
    const id=root.dataset.responseAnnotationTarget||root.closest('[data-content-search-unit-key]')?.dataset.contentSearchUnitKey;
    if(!id||!session)return;
    return {root,id:(user?'u:':'a:')+id};
  }
  function body(root){
    return root.querySelector('[data-markdown-text-style="assistant-message"],[data-user-message-bubble]')||root.querySelector('[class*="MarkdownRoot"]');
  }
  // Windows UIA includes line breaks and list numbers which Chromium can
  // render outside text nodes. Only use this fallback inside a proven message.
  const fold=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  function foldedView(text){
    const start=[],end=[];let pos=0,value='';
    for(const char of text){
      const v=fold(char);value+=v;
      for(let i=0;i<v.length;i++){start.push(pos);end.push(pos+char.length)}
      pos+=char.length;
    }
    return {value,start,end};
  }
  function legacyRange(m,text,view){
    const direct=text.indexOf(m.q);
    if(direct>=0&&text.indexOf(m.q,direct+1)<0)return [direct,direct+m.q.length];
    const {value,start,end}=view();
    const common=(a,b)=>{let i=0;while(i<a.length&&a[i]===b[i])i++;return i};
    const reverse=s=>Array.from(s).reverse().join('');
    const l=reverse(fold(m.l)),r=fold(m.r);
    const forms=[fold(m.q)];
    const noNumbers=fold(m.q.replace(/(^|\n)[ \t]*\d+[.、)．][ \t]*/g,'$1'));
    if(noNumbers.length>=16&&noNumbers!==forms[0])forms.push(noNumbers);
    for(const q of forms){
      if(!q)continue;
      let best=-1,second=-1,at=-1;
      for(let p=value.indexOf(q);p!==-1;p=value.indexOf(q,p+1)){
        const score=common(l,reverse(value.slice(Math.max(0,p-l.length),p)))+
          common(r,value.slice(p+q.length,p+q.length+r.length));
        if(score>best){second=best;best=score;at=p}else second=Math.max(second,score);
      }
      if(at<0||second>=0&&best-second<6||q.length<6&&best<6)continue;
      let a=start[at],b=end[at+q.length-1];
      const lead=m.q.match(/^[^\p{L}\p{N}]+/u)?.[0]||'';
      const tail=m.q.match(/[^\p{L}\p{N}]+$/u)?.[0]||'';
      if(a>=lead.length&&text.slice(a-lead.length,a)===lead)a-=lead.length;
      if(text.startsWith(tail,b))b+=tail.length;
      return [a,b];
    }
  }
  // Use UTF-16 offsets, like DOM Range. Never insert spans into React's tree.
  function restore(el,items){
    const text=el.textContent, spans=[];
    const it=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    let n,pos=0;
    while((n=it.nextNode())){spans.push({n,pos});pos+=n.length}
    let folded;
    const view=()=>folded??=foldedView(text);
    for(const m of items){
      let at=-1,end;
      if(m.legacy===1){
        const result=legacyRange(m,text,view);
        if(!result)continue;
        [at,end]=result;
      }else{
      for(let p=text.indexOf(m.q);p!==-1;p=text.indexOf(m.q,p+1)){
        if(!text.slice(Math.max(0,p-24),p).endsWith(m.l) || !text.startsWith(m.r,p+m.q.length))continue;
        if(at!==-1){at=-1;break} at=p;
      }
      if(at<0)continue;
      end=at+m.q.length;
      }
      const a=spans.find(x=>x.pos+x.n.length>at),b=spans.find(x=>x.pos+x.n.length>=end);
      if(!a||!b)continue;
      const r=new Range();r.setStart(a.n,at-a.pos);r.setEnd(b.n,end-b.pos);
      if(r.toString()!==text.slice(at,end))continue;
      layers[m.c].add(r);bindings.set(m.id,{r,el,m});
    }
  }
  function clear(){layers.forEach(h=>h.clear());bindings.clear()}
  function load(){
    clear();index.clear();
    const value=session?ctx.storage.get(key(session),[]):[];
    records=Array.isArray(value)?value.filter(m=>m&&typeof m.q==='string'&&m.q&&Number.isInteger(m.c)&&layers[m.c]):[];
    for(const m of records){
      if(!index.has(m.msg))index.set(m.msg,[]);
      index.get(m.msg).push(m);
    }
    watch();
  }
  const dirty=new Set();
  function activePane(){
    const panes=Array.from(document.querySelectorAll('.thread-scroll-container'));
    const live=panes.filter(el=>el.getClientRects().length && !el.closest('[inert],[aria-hidden=true]'));
    return live.find(el=>el.querySelector('[data-response-annotation-conversation="'+CSS.escape(session)+'"]')) ||
      (live.length===1?live[0]:null);
  }
  function sync(){
    frame=0;
    const active=sid();
    if(active!==session){close();session=active;load()}
    if(!records.length)return;
    const pane=activePane();
    if(lastRoot!==pane){clear();watch(pane)}
    if(!pane)return;
    for(const [id,{r,el,m}] of bindings){
      if(!el.isConnected||dirty.has(el)||!el.contains(r.startContainer)||!el.contains(r.endContainer)||r.collapsed||message(el)?.id!==m.msg){
        layers[m.c].delete(r);bindings.delete(id);
      }
    }
    dirty.clear();
    if(bindings.size===records.length)return;
    for(const group of (lastRoot||document).querySelectorAll(groupSelector)){
      const info=message(group),list=info&&index.get(info.id);
      if(!list)continue;
      const todo=list.filter(m=>!bindings.has(m.id));
      if(todo.length){const el=body(group);if(el)restore(el,todo)}
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
  const observer=new MutationObserver(changes=>{
    let update=false;
    for(const change of changes){
      const target=change.target.nodeType===1?change.target:change.target.parentElement;
      if(!target||target.closest('[data-codex-plus-ext]'))continue;
      if(change.type==='attributes'){update=true;continue}
      const info=message(target);
      if(info&&index.has(info.id)){const el=body(info.root);if(el)dirty.add(el);update=true}
      else if(!info&&change.type==='childList')update=true;
    }
    if(update)schedule();
  });
  function watch(pane){
    observer.disconnect();dirty.clear();lastRoot=null;
    if(!records.length)return;
    lastRoot=pane||activePane();
    if(lastRoot)observer.observe(lastRoot,{subtree:true,childList:true,characterData:true,attributes:true,
      attributeFilter:['data-response-annotation-target','data-response-annotation-conversation','data-content-search-unit-key']});
  }
  function save(m,remove=false){
    if(sid()!==session||!session||draft?.session!==session){close();return}
    const stored=ctx.storage.get(key(session),[]);
    if(!Array.isArray(stored))return;
    const next=stored.filter(x=>x.id!==m.id);
    if(!remove)next.unshift(m);
    try{ctx.storage.set(key(session),next)}
    catch{ctx.toast(t('未保存，请检查存储空间','Save failed. Check local storage.'));return}
    close();window.getSelection()?.removeAllRanges();load();schedule();
  }
  function editor(item,x,y){
    document.removeEventListener('scroll',dismiss,true);
    const m={...item};draft={session,m};mode='editor';
    box.replaceChildren();box.style.width='335px';
    const row=node('div');box.append(row);
    const swatches=palette.map((color,i)=>{
      const b=button(row,'',()=>{m.c=i;swatches.forEach((v,j)=>v.classList.toggle('active',j===i))},'swatch'+(i===m.c?' active':''));
      b.style.background=color;b.title=labels[i];b.setAttribute('aria-label',labels[i]);return b;
    });
    const input=node('textarea');input.placeholder=t('写下你的想法…','Add a note…');input.value=m.note;input.maxLength=4000;
    const footer=node('div');box.append(input,footer);
    button(footer,t('保存','Save'),()=>{m.note=input.value;save(m)},'primary');
    button(footer,t('取消','Cancel'),close);
    if(records.some(x=>x.id===m.id))button(footer,t('删除','Delete'),e=>{
      e.currentTarget.textContent=t('确认删除','Confirm delete');e.currentTarget.onclick=()=>save(m,true);
    });
    position(x,y);input.focus({preventScroll:true});
  }
  function library(){
    if(!session)return;
    close();mode='library';box.style.width='385px';
    let tab='here';
    const row=node('div'),title=node('b'),tabs=node('div');
    row.append(title);button(row,t('关闭','Close'),close);
    const filter=node('input'),list=node('article');filter.placeholder=t('搜索原文和批注','Search highlights and notes');
    box.append(row,tabs,filter,list);
    const choices=[[t('当前对话','Current'),'here'],[t('全部对话','All chats'),'all'],[t('网页归档','Web archive'),'web']];
    let entries=[];
    for(const [label,id] of choices)button(tabs,label,()=>switchTab(id));
    function switchTab(id){
      tab=id;entries=[];
      const names=id==='web'?['web-archive/v1']:id==='all'&&ctx.storage.keys?
        ctx.storage.keys().filter(k=>k.startsWith('notes/v1/')):[key(session)];
      for(const k of names){
        const rows=ctx.storage.get(k,[]);
        if(Array.isArray(rows))for(const m of rows)if(m&&typeof m.q==='string')entries.push([k,m]);
      }
      [...tabs.children].forEach((e,i)=>e.className=choices[i][1]===id?'primary':'');
      title.textContent=t('拾句','ChatInk')+' · '+choices.find(c=>c[1]===id)[0]+'  '+entries.length;
      render();filter.focus({preventScroll:true});
    }
    function render(){
      list.replaceChildren();
      for(const [k,m] of entries){
        if(!(m.q+' '+m.note).toLowerCase().includes(filter.value.toLowerCase()))continue;
        const local=k===key(session);
        const b=button(list,m.q.slice(0,130),()=>{
          if(local)return editor(m,innerWidth-360,90);
          const expanded=b.getAttribute('aria-expanded')==='true';
          b.firstChild.data=expanded?m.q.slice(0,130):m.q;
          b.setAttribute('aria-expanded',String(!expanded));
          if(m.note)b.querySelector('small').textContent=expanded?m.note.slice(0,180):m.note;
        });
        b.style.borderLeft='4px solid '+palette[m.c];
        if(m.note)b.append(node('small',m.note.slice(0,180)));
        if(!local)b.append(node('small',tab==='web'?t('ChatGPT 网页 · 只读','Web · read only'):t('其他对话 · 只读 ','Other chat · read only ')+k.slice(-8)));
      }
      if(!list.childElementCount)list.append(node('small',t('没有匹配的标注','No matching highlights')));
    }
    filter.oninput=render;switchTab('here');position(innerWidth-410,64);
  }
  function select(action){
    const sel=getSelection();
    if(!sel?.rangeCount||sel.isCollapsed)return;
    const r=sel.getRangeAt(0);
    const parent=n=>n.nodeType===1?n:n.parentElement;
    const from=parent(r.startContainer),to=parent(r.endContainer);
    if(!from||!to||from.closest(blocked)||to.closest(blocked))return;
    const info=message(from),el=info&&body(info.root);
    if(!el||!activePane()?.contains(el)||!el.contains(r.startContainer)||!el.contains(r.endContainer))return;
    const q=r.toString();if(!q.trim())return;
    if(q.length>3000){ctx.toast(t('一次最多选 3000 个字符','Select up to 3,000 characters'));return true}
    const pre=new Range();pre.selectNodeContents(el);pre.setEnd(r.startContainer,r.startOffset);
    const at=pre.toString().length,text=el.textContent;
    const m={id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),msg:info.id,q,l:text.slice(Math.max(0,at-24),at),r:text.slice(at+q.length,at+q.length+24),c:0,note:''};
    const same=text.indexOf(m.l+q+m.r);
    if(same<0||text.indexOf(m.l+q+m.r,same+1)!==-1){
      ctx.toast(t('这里有相同段落，请多选几个字。','Ambiguous passage. Select more text.'));return true;
    }
    const item=[...bindings.values()].find(v=>v.el===el&&v.r.compareBoundaryPoints(Range.START_TO_START,r)===0&&v.r.compareBoundaryPoints(Range.END_TO_END,r)===0)?.m||records.find(x=>x.msg===m.msg&&x.q===q&&x.l===m.l&&x.r===m.r)||m;
    draft={session,m:item};
    const rect=r.getBoundingClientRect(),x=rect.left,y=rect.bottom+7;
    if(action==='note'||item!==m)editor(item,x,y);
    else if(action==='highlight')save(item);
    else{
      document.addEventListener('scroll',dismiss,true);
      mode='toolbar';box.style.width='max-content';box.replaceChildren();
      button(box,t('● 高亮','● Highlight'),()=>save(item),'primary');
      button(box,t('写批注','Add note'),()=>editor(item,x,y));position(x,y);
    }
    return true;
  }
  ctx.listen(document,'pointerdown',e=>{if(!e.composedPath().includes(host))close()},true);
  ctx.listen(document,'pointerup',e=>{
    if(e.button!==0||e.composedPath().includes(host)||sid()!==session)return;
    if(!getSelection()?.isCollapsed){select();return}
    if(!e.target.closest?.(bodySelector))return;
    for(const {r,m,el} of bindings.values()){
      if(el.contains(e.target)&&Array.from(r.getClientRects()).some(b=>e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)){
        editor(m,e.clientX,e.clientY+8);break;
      }
    }
  });
  ctx.listen(document,'keydown',e=>{
    if(mode&&e.key==='Escape'){close();e.preventDefault();e.stopPropagation();return}
    if(!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.isComposing||!session||sid()!==session||e.composedPath().includes(host)||e.target.closest?.('input,textarea,[contenteditable=true]'))return;
    if(e.code==='KeyM'){library()}
    else if(!['KeyH','KeyN'].includes(e.code)||!select(e.code==='KeyH'?'highlight':'note'))return;
    e.preventDefault();e.stopPropagation();
  },true);
  // No permanent scroll listener. Only the transient selection toolbar needs one.
  function dismiss(){if(mode==='toolbar')close()}
  ctx.listen(window,'storage',e=>{
    if(session&&(!e.key||e.key.endsWith(':'+key(session)))){close();load();schedule()}
  });
  ctx.onScan(()=>{if(sid()!==session||records.length&&(!lastRoot?.isConnected||!lastRoot.getClientRects().length))schedule()});
  ctx.effect(()=>()=>{observer.disconnect();cancelAnimationFrame(frame);close();clear();layers.forEach((h,i)=>{if(CSS.highlights.get(name(i))===h)CSS.highlights.delete(name(i))});host.remove();styles.remove()});
  schedule();
  if(ctx.storage.get('welcome-v1',false)!==true){
    ctx.toast(t('拾句已加载 · 选中一段回答试试，Alt + M 查看批注','ChatInk ready · Select a passage or press Alt + M'));
    try{ctx.storage.set('welcome-v1',true)}catch{}
  }
});
