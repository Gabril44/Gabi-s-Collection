
'use strict';
const collections=COLLECTION_DATA;
let active='komiya',catalog=collections[active];
const allCards=[...new Map(Object.values(collections).flat().map(c=>[c.id,c])).values()];
const globalMap=new Map(allCards.map(c=>[c.id,c]));
const config={
 komiya:{title:'Komiya',suffix:'Collection',mission:'misión: conseguir absolutamente todos los dibujos de Tomokazu Komiya.',source:'https://pokecardillustrators.com/illustrators/tomokazu-komiya-pokemon-card-list/',featured:['Oricorio','Brute Bonnet','Gengar'],pending:false},
 okubo:{title:'Okubo',suffix:'Collection',mission:'misión: conseguir absolutamente todos los dibujos de OKUBO.',source:'https://pokecardillustrators.com/illustrators/okubo-pokemon-card-list/',featured:['Shuckle','Arbok','Iron Crown ex'],pending:false},
 frogs:{title:'Croagunk',suffix:'/ Toxicroak',mission:'misión: conseguir todos los dibujos de mis Pokémon favoritos.',source:'https://pokecardillustrators.com/pokemon/croagunk-card-illustrators/',featured:['Croagunk SWSH245','Toxicroak ex 232/198','Toxicroak-EX 102/106'],pending:false}
};
const pending=()=>config[active].pending;
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const STORAGE='komiya-club-gabi-v1';
let overrides={}, saveError=false;
try{const raw=localStorage.getItem(STORAGE);if(raw){const o=JSON.parse(raw);if(o&&typeof o==='object'&&!Array.isArray(o))overrides=Object.fromEntries(Object.entries(o).filter(([k,v])=>typeof v==='boolean'));}}catch(e){saveError=true}
let map=new Map(catalog.map(c=>[c.id,c]));
let tab='all',chip='all',currentDetail=null,toastTimer;
const owned=c=>Object.prototype.hasOwnProperty.call(overrides,c.id)?overrides[c.id]:c.owned;
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(overrides));return true}catch(e){saveError=true;return false}}
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2600)}
function toggle(id){const c=map.get(id);if(!c)return;const state=!owned(c);if(state===c.owned)delete overrides[id];else overrides[id]=state;const ok=save();updateStats();render();if(currentDetail===id&&$('#detail').open)showDetail(id,false);toast(ok?(state?'¡Una más! '+c.name+' agregada.':c.name+(pending()?' vuelve a pendientes.':' vuelve a faltantes.')):'Cambio en memoria; no se pudo guardar. Exportá el progreso.')}
const nrm=s=>String(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const rareRank=r=>['SIR','Ultra Rare','SR','IR','AR','Trainer Gallery','Pikachu Rare','Promo','Rare Holo','Rare','Uncommon','Common','No symbol'].indexOf(r);
function sortCards(cards){const choice=$('#sort').value;return cards.sort((a,b)=>choice==='az'?a.name.localeCompare(b.name)||b.firstYear-a.firstYear:choice==='old'?a.firstYear-b.firstYear||a.name.localeCompare(b.name):choice==='rare'?rareRank(a.rarity)-rareRank(b.rarity)||b.firstYear-a.firstYear:b.firstYear-a.firstYear||a.name.localeCompare(b.name))}
function updateStats(){const count=catalog.filter(owned).length,total=catalog.length,missing=total-count,percent=count/total*100;$('#percent').textContent=percent.toLocaleString('es-AR',{maximumFractionDigits:1})+'%';$('#ownedCount').textContent=count;$('#missingCount').textContent=missing;$('#progressText').textContent=count+' de '+total+' ilustraciones';$('#progressBar').style.width=percent+'%';$('.progress').setAttribute('aria-valuenow',percent.toFixed(1));$('#allTab').textContent=total;$('#ownedTab').textContent=count;$('#missingTab').textContent=missing;}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function cardNode(c){const have=owned(c);const card=el('article','card'+(have?' owned':''));card.dataset.cardId=c.id;
const pic=el('button','card-picture');pic.type='button';pic.setAttribute('aria-label','Ver '+c.name+' ampliada');const iw=el('span','imagewrap');const img=el('img');img.src=c.img;img.alt=c.name+' — '+c.set+' '+c.num;img.loading='lazy';img.decoding='async';img.width=400;img.height=560;img.addEventListener('error',()=>{img.hidden=true;const ph=el('span','placeholder','♡ Imagen no disponible');iw.append(ph)});iw.append(img);pic.append(iw,el('span','flag',have?'✓ TENGO':pending()?'PENDIENTE':'FALTA'));pic.onclick=()=>showDetail(c.id);card.append(pic);
const info=el('div','card-info');const h=el('h3','',c.name);h.title=c.name;const sub=el('div','sub',(c.num?c.num+' · ':'')+c.firstYear);sub.title=c.set;info.append(h,sub);card.append(info);
const mark=el('button','mark',have?'✓ La tengo':'+ Agregar');mark.type='button';mark.setAttribute('aria-pressed',String(have));mark.setAttribute('aria-label',(have?'Quitar ':'Agregar ')+c.name+' '+c.num);mark.onclick=()=>toggle(c.id);card.append(mark);return card}
// Algunas promos son de arte completo aunque su rareza figure solo como «Promo».
const fullArtRarities=new Set(['IR','AR','SIR','Ultra Rare','SR','Trainer Gallery','Pikachu Rare']);
const searchText=value=>nrm(value).replace(/['’]/g,'').replace(/[–—]/g,'-');
const searchIndex=new Map(allCards.map(c=>[c.id,searchText([
 c.name,c.artist,c.num,c.set,c.firstYear,c.cameo,c.keywords,
 ...c.versions.map(v=>v.set+' '+v.num)
].join(' '))]));
function render(){
const terms=searchText($('#search').value).split(/\s+/).filter(Boolean);
let filtered=catalog.filter(c=>
 (tab==='all'||(tab==='owned'&&owned(c))||(tab==='missing'&&!owned(c)))&&
 terms.every(term=>{
   const index=searchIndex.get(c.id);
   return /^\d$/.test(term) ? index.split(' ').includes(term) : index.includes(term);
 })&&
 (chip==='all'||(chip==='classic'&&c.firstYear<2010)||(chip==='middle'&&c.firstYear>=2010&&c.firstYear<2020)||
 (chip==='modern'&&c.firstYear>=2020)||(chip==='special'&&(c.fullArt||fullArtRarities.has(c.rarity))))
);
filtered=sortCards(filtered);
$('#results').textContent=filtered.length===catalog.length ? catalog.length+' dibujos únicos' : filtered.length+(filtered.length===1?' resultado':' resultados');
const gallery=$('#gallery');gallery.replaceChildren();if(!filtered.length){const e=el('div','empty');e.append(el('strong','','No hay cartas acá'),el('span','','Probá otra búsqueda o cambiá los filtros.'));gallery.append(e);return}
const fragment=document.createDocumentFragment();for(const c of filtered)fragment.append(cardNode(c));gallery.append(fragment)}
function showDetail(id,open=true){const c=map.get(id);if(!c)return;currentDetail=id;const body=$('#detailContent');body.replaceChildren();const img=el('img');img.src=c.img;img.alt=c.name;img.addEventListener('error',()=>{img.alt='Imagen no disponible';});const right=el('div');right.append(el('div','eyebrow',owned(c)?'En mi carpeta':pending()?'Por revisar':'Por conseguir'),el('h3','',c.name),el('p','',[c.set,c.num,c.firstYear,c.artist].filter(Boolean).join(' · ')));
const note=c.note||(c.cameo ? c.cameo+' aparece junto a '+c.name+' en esta ilustración.' : c.lang==='JA'?'Imagen de referencia japonesa. Cualquier idioma del mismo dibujo cuenta.':'Una sola ilustración, sin importar idioma, sello o acabado.');
right.append(el('p','',note));
if(c.reference){
 const source=el('a','card-reference','Consultar ficha de la carta');
 source.href=c.reference;source.target='_blank';source.rel='noopener';
 right.append(source);
}
const b=el('button','btn primary',owned(c)?'✓ La tengo — desmarcar':'+ Agregar a mi álbum');b.onclick=()=>toggle(id);const a=el('a','btn ghost','Ver imagen original');a.href=c.img;a.target='_blank';a.rel='noopener';a.style.display='block';a.style.textAlign='center';a.style.textDecoration='none';right.append(b,a);body.append(img,right);if(open&&!$('#detail').open)$('#detail').showModal()}
function setTabs(t){tab=t;$$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));render()}
function setChip(t){chip=t;$$('[data-chip]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.chip===chip)));render()}
$$('[data-tab]').forEach(b=>b.onclick=()=>setTabs(b.dataset.tab));$$('[data-chip]').forEach(b=>b.onclick=()=>setChip(b.dataset.chip));
$('#search').addEventListener('input',render);$('#sort').addEventListener('change',render);
$$('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
$('#detail').addEventListener('close',()=>currentDetail=null);
$('#openStorage').onclick=()=>$('#storage').showModal();
function download(name,data,type){const url=URL.createObjectURL(new Blob([data],{type}));const a=el('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
$('#export').onclick=()=>download('gabis-collection-progreso.json',JSON.stringify({schema:'komiya-club-v1',date:new Date().toISOString(),owned:allCards.filter(owned).map(c=>c.id),known:allCards.map(c=>c.id)},null,2),'application/json');
$('#import').onclick=()=>$('#fileInput').click();$('#fileInput').addEventListener('change',async()=>{const f=$('#fileInput').files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(data.schema!=='komiya-club-v1'||!Array.isArray(data.owned)||!Array.isArray(data.known)||!data.owned.every(x=>typeof x==='string')||!data.known.every(x=>typeof x==='string'))throw Error();const set=new Set(data.owned),known=new Set(data.known);if(![...known].some(id=>globalMap.has(id)))throw Error();if(!confirm('¿Reemplazar el progreso de este dispositivo por el respaldo?'))return;for(const c of allCards){if(!known.has(c.id))continue;if(set.has(c.id)===c.owned)delete overrides[c.id];else overrides[c.id]=set.has(c.id)}save();updateStats();render();toast('¡Progreso importado!');$('#storage').close()}catch{toast('Ese archivo no es un respaldo válido.')}finally{$('#fileInput').value=''}});
$('#reset').onclick=()=>{if(confirm('¿Restaurar el inventario de las tres colecciones? Exportá tu progreso antes si querés conservarlo.')){overrides={};save();updateStats();render();$('#storage').close();toast('Inventario inicial restaurado.')}};
function wantText(){return catalog.filter(c=>!owned(c)).sort((a,b)=>a.name.localeCompare(b.name)||a.firstYear-b.firstYear).map(c=>c.name+' — '+c.set+(c.num?' '+c.num:'')).join('\n')}
$('#missingList').onclick=()=>{const count=catalog.filter(c=>!owned(c)).length;$('#wantText').textContent=count+(pending()?' ilustraciones sin confirmar. Revisá tu carpeta antes de usar esta lista.':' ilustraciones que faltan. Lista para mandar a grupos de intercambio.');$('#wantArea').value=wantText();$('#want').showModal()};
$('#copyWant').onclick=async()=>{try{await navigator.clipboard.writeText($('#wantArea').value);toast('Lista copiada.')}catch{$('#wantArea').select();if(document.execCommand('copy'))toast('Lista copiada.');else toast('Seleccioná el texto y copialo manualmente.')}};
$('#downloadWant').onclick=()=>download(active+(pending()?'-por-revisar.txt':'-faltantes.txt'),$('#wantArea').value,'text/plain;charset=utf-8');
function switchCollection(key){
 if(!collections[key])return;
 active=key;catalog=collections[key];map=new Map(catalog.map(c=>[c.id,c]));
 const cfg=config[key];
 document.body.dataset.collection=key;
 $$('.collection-tab').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.collection===key)));
 const h=$('#heroTitle');h.replaceChildren(document.createTextNode(cfg.title+' '),el('span','',cfg.suffix));
 $('#mission').textContent=cfg.mission;$('#sourceLink').href=cfg.source;$('#secondSource').hidden=key!=='frogs';
 $('#pendingNote').hidden=!cfg.pending;
 $('#missingLabel').textContent=cfg.pending?'Por revisar':'Me faltan';
 $('#missingTabLabel').textContent=cfg.pending?'Por revisar':'Faltan';
 $('#missingList span').textContent=cfg.pending?'Lista por revisar':'Lista faltantes';
 $('#wantTitle').textContent=cfg.pending?'Lista por revisar':'Lista de faltantes';
 $('#heroCards').replaceChildren();
 for(const name of cfg.featured){let c=catalog.find(x=>x.name+' '+x.num===name)||catalog.find(x=>x.name===name&&owned(x))||catalog.find(x=>x.name===name);if(c){const im=el('img');im.src=c.img;im.alt=c.name;$('#heroCards').append(im)}}
 $('#search').value='';tab='all';chip='all';$$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab==='all')));$$('[data-chip]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.chip==='all')));
 updateStats();render();
}
$$('.collection-tab').forEach(button=>button.onclick=()=>{
 switchCollection(button.dataset.collection);
 window.scrollTo(0,0);
});
switchCollection('komiya');

function setupDance(){
 const video=$('#croaLoop'),button=$('#danceToggle');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!reduced.matches,visible=true;

 function showState(){
   const label=(video.paused?'Reproducir':'Pausar')+' el baile de Croagunk';
   button.title=label;
   button.setAttribute('aria-label',label);
   button.classList.toggle('playing',!video.paused);
 }

 function sync(){
   if(!enabled||!visible||document.hidden)video.pause();
   else video.play().catch(showState);
 }

 video.muted=true;
 video.addEventListener('play',showState);
 video.addEventListener('pause',showState);
 button.addEventListener('click',()=>{enabled=video.paused;sync()});
 reduced.addEventListener('change',()=>{enabled=!reduced.matches;sync()});
 document.addEventListener('visibilitychange',sync);
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
   observer.observe(button);
 }
 showState();
 sync();
}
setupDance();
if(saveError)toast('El navegador no permite guardar. Usá exportar progreso.');
