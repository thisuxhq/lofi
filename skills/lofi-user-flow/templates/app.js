(function(){
  const $=s=>document.querySelector(s);
  const esc=s=>String(s==null?'':s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');

  const meta=(typeof FLOW_META!=='undefined'&&FLOW_META&&typeof FLOW_META==='object')?FLOW_META:{};
  const brand=meta.brand||'Product Flow';
  const subtitle=meta.subtitle||'lo-fi user flow';
  const defaultFrame=meta.defaultFrame==='mobile'?'mobile':'web';
  const footerNote=meta.footerNote||'All names, numbers and dates are placeholder data. Click anywhere highlighted to move through the flow.';

  document.title=`${brand} — ${subtitle}`;
  if($('#brandName'))$('#brandName').textContent=brand;
  if($('#brandSub'))$('#brandSub').textContent=subtitle;
  if($('#footNote'))$('#footNote').textContent=footerNote;

  const screens=(typeof SCREENS!=='undefined'&&Array.isArray(SCREENS))?SCREENS:[];
  if(!screens.length){
    if($('#screen'))$('#screen').innerHTML='<div class="pad"><div class="empty"><h4>No screens defined</h4><p>Add entries to <code>SCREENS</code> in <code>screens.js</code>.</p></div></div>';
    return;
  }

  let cur=0;
  let pulseTimer=null;
  const idx=id=>screens.findIndex(s=>s.id===id);
  const rail=$('#rail');
  const frameEl=$('#frame');
  const fWeb=$('#fWeb');
  const fMob=$('#fMob');

  function setFrame(mode){
    const m=mode==='mobile'?'mobile':'web';
    if(frameEl){
      frameEl.classList.toggle('frame-mobile',m==='mobile');
      frameEl.classList.toggle('frame-web',m==='web');
    }
    if(fWeb)fWeb.setAttribute('aria-pressed',String(m==='web'));
    if(fMob)fMob.setAttribute('aria-pressed',String(m==='mobile'));
  }

  let currentGroup='';
  screens.forEach((s,i)=>{
    const grp=s.group||'Flow';
    if(grp!==currentGroup){
      currentGroup=grp;
      const h=document.createElement('h4');
      h.textContent=grp;
      rail.appendChild(h);
    }
    const b=document.createElement('button');
    b.type='button';
    b.dataset.i=String(i);
    const num=document.createElement('span');
    num.className='n';
    num.textContent=String(i+1).padStart(2,'0');
    const lbl=document.createElement('span');
    lbl.textContent=s.title||s.id||`Screen ${i+1}`;
    b.appendChild(num);
    b.appendChild(lbl);
    b.addEventListener('click',()=>show(i));
    rail.appendChild(b);
  });

  function readHashIndex(){
    const raw=location.hash?location.hash.slice(1):'';
    if(!raw)return -1;
    try{
      return idx(decodeURIComponent(raw));
    }catch(_){
      return idx(raw);
    }
  }

  function writeHash(id){
    if(!id)return;
    const nextHash='#'+encodeURIComponent(id);
    if(location.hash===nextHash)return;
    try{
      history.replaceState(null,'',nextHash);
    }catch(_){
      location.hash=nextHash;
    }
  }

  function highlightPin(pinNum){
    const screenEl=$('#screen');
    if(!screenEl)return;
    if(document.body.classList.contains('noann')){
      const tAnn=$('#tAnn');
      if(tAnn)tAnn.checked=true;
      document.body.classList.remove('noann');
    }
    let pin=screenEl.querySelector(`.pin[data-pin="${pinNum}"]`);
    if(!pin){
      pin=Array.from(screenEl.querySelectorAll('.pin')).find(el=>el.textContent.trim()===String(pinNum));
    }
    if(!pin)return;
    screenEl.querySelectorAll('.pin.pulse').forEach(el=>el.classList.remove('pulse'));
    void pin.offsetWidth;
    pin.classList.add('pulse');
    if(pin.scrollIntoView)pin.scrollIntoView({behavior:'smooth',block:'center',inline:'nearest'});
    clearTimeout(pulseTimer);
    pulseTimer=setTimeout(()=>pin.classList.remove('pulse'),950);
  }

  function show(i,opts){
    const options=opts||{};
    cur=Math.max(0,Math.min(screens.length-1,i));
    const s=screens[cur];
    const mode=(s.frame==='mobile'||s.frame==='web')?s.frame:defaultFrame;
    setFrame(mode);

    $('#screen').innerHTML=typeof s.html==='function'?s.html():'';
    $('#sTitle').textContent=`${String(cur+1).padStart(2,'0')}. ${s.title||s.id}`;
    if($('#sUrl'))$('#sUrl').textContent=s.url||'';
    if($('#mUrl'))$('#mUrl').textContent=s.url||'';

    const refs=Array.isArray(s.refs)?s.refs:[];
    $('#sRef').innerHTML=refs.map(r=>`<span title="Spec reference">${esc(r)}</span>`).join('');
    $('#pos').textContent=`${cur+1} / ${screens.length}`;
    $('#prev').disabled=cur===0;
    $('#next').disabled=cur===screens.length-1;

    rail.querySelectorAll('button').forEach(b=>b.classList.toggle('on',Number(b.dataset.i)===cur));
    const on=rail.querySelector('button.on');
    if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest',inline:'nearest'});

    const notes=Array.isArray(s.notes)?s.notes:[];
    const ask=Array.isArray(s.ask)?s.ask:[];
    const go=Array.isArray(s.go)?s.go:[];

    const notesHtml=notes.map((n,k)=>{
      const title=Array.isArray(n)?n[0]:'';
      const detail=Array.isArray(n)?n[1]:String(n||'');
      return `<li data-pin-ref="${k+1}" tabindex="0" title="Highlight pin ${k+1} on screen"><span class="pn">${k+1}</span><div><b>${esc(title)}</b>${esc(detail)}</div></li>`;
    }).join('');

    const askHtml=ask.length
      ?`<h5>Check while reviewing</h5><ul>${ask.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`
      :'';

    const gotoHtml=go.length
      ?`<h5>Leads to</h5><div class="goto">${go.map(id=>{
        const targetIdx=idx(id);
        if(targetIdx<0){
          return `<button type="button" disabled title="Missing target screen: ${esc(id)}">${esc(id)} (missing)</button>`;
        }
        return `<button type="button" data-go="${esc(id)}">${esc(screens[targetIdx].title||id)}</button>`;
      }).join('')}</div>`
      :'';

    $('#panel').innerHTML=`<h3>${esc(s.title||s.id)}</h3><p class="why">${esc(s.why||'')}</p>`
      +(notes.length?`<h5>Anatomy</h5><ol>${notesHtml}</ol>`:'')
      +askHtml
      +gotoHtml;

    if(options.updateHash!==false)writeHash(s.id);
    if(options.scroll!==false)window.scrollTo({top:0,behavior:'smooth'});
  }

  document.addEventListener('click',e=>{
    const pinItem=e.target.closest('[data-pin-ref]');
    if(pinItem){
      highlightPin(pinItem.dataset.pinRef);
      return;
    }
    const t=e.target.closest('[data-go]');
    if(t){
      const targetIdx=idx(t.dataset.go);
      if(targetIdx>=0)show(targetIdx);
    }
  });

  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    const tag=e.target;
    if(tag&&tag.closest('input, textarea, select, [contenteditable="true"]'))return;

    const pinItem=tag&&tag.closest('[data-pin-ref]');
    if(pinItem&&(e.key==='Enter'||e.key===' ')){
      e.preventDefault();
      highlightPin(pinItem.dataset.pinRef);
      return;
    }

    if(e.key==='ArrowRight'&&cur<screens.length-1)show(cur+1);
    if(e.key==='ArrowLeft'&&cur>0)show(cur-1);
  });

  window.addEventListener('hashchange',()=>{
    const targetIdx=readHashIndex();
    if(targetIdx>=0&&targetIdx!==cur)show(targetIdx,{updateHash:false});
  });

  if($('#prev'))$('#prev').addEventListener('click',()=>show(cur-1));
  if($('#next'))$('#next').addEventListener('click',()=>show(cur+1));
  if(fWeb)fWeb.addEventListener('click',()=>setFrame('web'));
  if(fMob)fMob.addEventListener('click',()=>setFrame('mobile'));
  if($('#tAnn'))$('#tAnn').addEventListener('change',e=>document.body.classList.toggle('noann',!e.target.checked));
  if($('#tHot'))$('#tHot').addEventListener('change',e=>document.body.classList.toggle('hot',e.target.checked));

  const startIdx=readHashIndex();
  show(startIdx>=0?startIdx:0,{scroll:false});
})();
