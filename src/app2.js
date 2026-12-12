/* ================= APOSTAS ================= */
const defSport=()=>SPORTS.includes(S.sport)?S.sport:'CS2';
const blank=()=>({date:today(),time:'',sport:defSport(),book:S.book||S.books[0]||'',event:'',player:'',opp:'',market:'',sub:'',line:'',maps:'',odds:'',stake:1,result:'pending',note:''});
function norm(r){const b={...blank(),...Object.fromEntries(Object.entries(r||{}).filter(([k,v])=>v!=null))};
  ['odds','stake','line'].forEach(k=>{if(b[k]!==''&&b[k]!=null){const s=String(b[k]).trim();b[k]=s===''?'':num(s)}});
  ['raw','event','player','opp','market','sub','maps','note','sport','book','date','time'].forEach(k=>b[k]=String(b[k]??'').trim());
  if(!SPORTS.includes(b.sport)){const f=SPORTS.find(s=>s.toLowerCase()===b.sport.toLowerCase());b.sport=f||'Outros'}
  b.sub=fixSub(b.sub);
  if(b.time&&!/^\d\d:\d\d$/.test(b.time)){const m=b.time.match(/(\d{1,2})\D?(\d{2})?/);b.time=m?String(Math.min(23,+m[1])).padStart(2,'0')+':'+(m[2]||'00'):''}
  if(!/^\d{4}-\d\d-\d\d$/.test(b.date))b.date=today();return b}
const betTitle=b=>b.kind==='system'?(b.raw||'Sistema')+` · sistema ${b.sysK||'?'}/${b.sysN||'?'}`:(b.raw||label(b));
const allocsOf=id=>D.allocs.filter(a=>a.betId===id);
const liveAllocs=id=>allocsOf(id).filter(allocOn);
function visBets(){if(isA())return D.bets;const ids=new Set(D.allocs.map(a=>a.betId));return D.bets.filter(b=>ids.has(b.id))}
const ascKey=b=>(b.date||'')+' '+(b.time||'99:99');
const byAsc=(a,b)=>ascKey(a).localeCompare(ascKey(b))||(a.createdAt||0)-(b.createdAt||0);
const byDesc=(a,b)=>((b.date||'')+(b.time||'')).localeCompare((a.date||'')+(a.time||''))||(b.createdAt||0)-(a.createdAt||0);
function dayLabel(d){const t=today();if(d===t)return'Hoje';if(d===addDays(t,1))return'Amanhã';if(d===addDays(t,-1))return'Ontem';
  const x=new Date(d+'T12:00');return isNaN(x)?d:x.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}
const tagRes=r=>`<span class="tag t-${r}">${RES[r]||r}</span>`;
function sumAl(L){let st=0,pl=0,ret=0;for(const a of L){if(!allocOn(a))continue;st+=num(a.stake);pl+=allocPL(a)}return{st,pl,n:L.filter(allocOn).length}}
const unitPL=b=>{if(b.kind==='system'||b.status==='canceled')return 0;const u=num(b.units)||1,o=num(b.odds);return b.result==='win'?u*(o-1):b.result==='hw'?u*(o-1)/2:b.result==='loss'?-u:b.result==='hl'?-u/2:0};

function vApostas(){const m=$('#main');
  m.innerHTML=(isA()?`<section class="card"><h1>Nova aposta</h1><p class="sub">Escreva como na caderneta, uma por linha. Depois de revisar, cada cliente recebe 1 unidade (${String(S.unitSimple).replace('.',',')}% da banca) na conta dele da casa escolhida; dá pra mudar cliente por cliente.</p>
    <textarea id="q" placeholder="17:00&#10;Heroic x FaZe&#10;frozen +1.5 x broky mapa 1 @1.90 bet365"></textarea>
    <div class="row" style="margin-top:10px"><button class="btn pri" id="rev">Revisar</button><button class="btn" id="sysb">+ Sistema</button><span class="hint" id="qhint"></span></div>
    <div id="drafts"></div></section>`:'')+
   `<div class="sec"><h2>Pendentes</h2><span class="sub" id="psum"></span></div><div id="plist"></div>`;
  if(isA()){$('#rev').onclick=()=>{const t=$('#q').value.trim();if(!t){toast('Escreva pelo menos uma aposta');return}drafts=parseBlock(t).map(b=>mkDraft(b,'simple'));rDrafts()};
    $('#sysb').onclick=()=>{drafts.push(mkDraft({...blank(),raw:'',sysK:'',sysN:''},'system'));rDrafts()};
    $('#q').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('#rev').click()}});
    rDrafts()}
  rPend()}

/* ---- rascunhos com distribuição por cliente ---- */
function mkDraft(b,kind){const d={...b,kind,units:num(b.stake)||1};delete d.stake;d.allocs=buildAllocs(d,[]);return d}
const sameHouse=(a,h)=>String(a||'').trim().toLowerCase()===String(h||'').trim().toLowerCase();
function openAccs(cid,house){return D.accounts.filter(a=>a.clientId===cid&&a.status!=='encerrada'&&(!house||sameHouse(a.house,house)))}
function buildAllocs(d,prev){return D.users.filter(u=>u.role==='client'&&u.active!==false).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>{
  const p=prev.find(x=>x.cid===c.id)||{};const accs=openAccs(c.id,d.book);const acc=accs.some(a=>a.id===p.acc)?p.acc:(accs[0]?.id||'');
  const banca=FIN[c.id]?.banca||0;const units=p.mU?p.units:d.units;
  const sug=stakeFor(banca,units,d.kind,d.sysN,S);const stake=p.mS?p.stake:'';
  const auto=!!acc&&banca>0&&!accs.find(a=>a.id===acc)?.limited;const on=p.mOn?(p.on&&!!acc):auto;
  return{cid:c.id,acc,on,units,stake,sug,odds:p.mO?p.odds:d.odds,line:p.mL?p.line:d.line,mU:p.mU,mS:p.mS,mO:p.mO,mL:p.mL,mOn:p.mOn}})}
const DF=[['raw','Nome da aposta (como você escreveu)','text',1],['date','Data do jogo','date'],['time','Hora','time'],['sport','Esporte','sport'],['book','Casa','book'],['event','Partida','text'],['player','Jogador / time','text'],['opp','Contra','text'],['market','Mercado','text'],['sub','Tipo de aposta','text'],['line','Linha / handicap','text'],['maps','Mapas / período','text'],['odds','Odd','num'],['units','Unidades (todos)','num'],['note','Notas','text']];
const SF=[['raw','Nome do sistema','text',1],['date','Data do jogo','date'],['time','Hora','time'],['sport','Esporte','sport'],['book','Casa','book'],['sysK','Acertos (ex.: 3)','num'],['sysN','Apostas no sistema (ex.: 7)','num'],['units','Unidades (todos)','num'],['note','Notas','text']];
function bfield([k,lab,t,wide],v,attr){let i;
  if(t==='sport'||t==='book'){const arr=t==='sport'?SPORTS:S.books;i=`<select ${attr} data-f="${k}">${opt([...new Set([...arr,v].filter(Boolean))],v)}</select>`}
  else i=`<input ${attr} data-f="${k}" type="${t==='date'||t==='time'?t:'text'}" ${t==='num'?'inputmode="decimal"':''} value="${esc(v??'')}">`;
  return fld(lab,i,wide)}
function allocTable(d,i){const rows=d.allocs.map((a,j)=>{const c=U(a.cid),f=FIN[a.cid]||{},accs=openAccs(a.cid,d.book),A=f.acc?.[a.acc];
    const warn=a.on&&A&&num(a.stake)>A.saldo+0.004;
    return`<tr${a.on?'':' style="opacity:.55"'}><td><input type="checkbox" data-i="${i}" data-j="${j}" data-a="on" ${a.on?'checked':''} ${accs.length?'':'disabled'} aria-label="Incluir ${esc(c?.name)}" style="width:20px;min-height:0"></td>
    <td><b>${esc(c?.name)}</b><div class="hint">banca ${rs(f.banca||0)}</div></td>
    <td>${accs.length?`<select data-i="${i}" data-j="${j}" data-a="acc">${opt(accs.map(x=>[x.id,accName(x)+(x.limited?' (limitada)':'')]),a.acc)}</select><div class="hint${warn?' neg':''}">livre ${rs(A?.saldo||0)}${warn?' · saldo insuficiente':''}</div>`:'<span class="hint">sem conta nesta casa</span>'}</td>
    <td><input class="w" data-i="${i}" data-j="${j}" data-a="units" inputmode="decimal" value="${esc(a.units)}"></td>
    <td><input class="w" data-i="${i}" data-j="${j}" data-a="stake" inputmode="decimal" value="${esc(a.stake)}" placeholder="${a.sug}"></td>
    ${d.kind==='system'?'':`<td><input class="w" data-i="${i}" data-j="${j}" data-a="odds" inputmode="decimal" value="${esc(a.odds)}"></td><td><input class="w" data-i="${i}" data-j="${j}" data-a="line" value="${esc(a.line)}"></td>`}</tr>`}).join('');
  const on=d.allocs.filter(a=>a.on),tot=on.reduce((s,a)=>s+num(a.stake),0),miss=on.filter(a=>String(a.stake).trim()==='').length;
  return`<details class="dist" data-i="${i}" ${d.open||miss?'open':''}><summary>Distribuição: ${on.length} cliente${on.length===1?'':'s'} · ${rs(tot)}${miss?` · <span class="neg">falta o valor de ${miss}</span>`:''}</summary>
   <div class="row" style="margin:6px 0 10px"><span class="hint" style="flex:1">Digite em R$ quanto foi apostado de verdade em cada conta. Em cinza, o valor planejado.</span>${miss?`<button type="button" class="btn sm" data-fill="${i}">Usar valores planejados</button>`:''}</div>
   <div class="scroll"><table class="alloc"><thead><tr><th></th><th>Cliente</th><th>Conta</th><th>Unid.</th><th>R$</th>${d.kind==='system'?'':'<th>Odd</th><th>Linha</th>'}</tr></thead><tbody>${rows||'<tr><td colspan="7" class="empty">Nenhum cliente cadastrado</td></tr>'}</tbody></table></div>
   <p class="hint">Unidade: ${d.kind==='system'?`${String(S.unitSys).replace('.',',')}% da banca por aposta do sistema`:`${String(S.unitSimple).replace('.',',')}% da banca`}. Odd e linha podem ser diferentes por conta; desmarque quem fica de fora.</p></details>`}
function rDrafts(){const el=$('#drafts');if(!el)return;
  el.innerHTML=drafts.map((d,i)=>`<div class="draft" data-i="${i}"><div class="row" style="justify-content:space-between"><div class="sel">${d.kind==='system'?'Sistema':esc(d.raw||label(d))}</div><button class="btn ghost sm" data-rm="${i}">Remover</button></div>
    <div class="grid">${(d.kind==='system'?SF:DF).map(f=>bfield(f,d[f[0]],`data-i="${i}"`)).join('')}</div>${allocTable(d,i)}</div>`).join('')+
   (drafts.length?`<div class="row" style="margin-top:12px"><button class="btn pri" id="savd">Lançar ${drafts.length>1?drafts.length+' apostas':drafts[0].kind==='system'?'sistema':'aposta'}</button><button class="btn ghost" id="cand">Descartar</button></div>`:'');
  if(!drafts.length)return;
  $('#savd').onclick=saveDrafts;$('#cand').onclick=()=>{drafts=[];rDrafts()};
  el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{drafts.splice(+b.dataset.rm,1);rDrafts()});
  el.querySelectorAll('details.dist').forEach(x=>x.ontoggle=()=>{const d=drafts[+x.dataset.i];if(d)d.open=x.open})}
function onDraftInput(e){const t=e.target,i=+t.dataset.i;const d=drafts[i];if(!d)return;
  if(t.dataset.f){const k=t.dataset.f;d[k]=['odds','units','sysK','sysN'].includes(k)?(t.value.trim()===''?'':num(t.value)):t.value;
    if(['book','units','odds','line','sysN'].includes(k)&&e.type==='change'){d.allocs=buildAllocs(d,d.allocs);const det=t.closest('.draft').querySelector('details.dist');det.outerHTML=allocTable(d,i);t.closest('.draft').querySelector('details.dist').ontoggle=function(){if(drafts.includes(d))d.open=this.open}}
    return}
  if(t.dataset.a){const a=d.allocs[+t.dataset.j],k=t.dataset.a;
    if(k==='on'){a.on=t.checked;a.mOn=true}else if(k==='acc')a.acc=t.value;
    else if(k==='units'){a.units=num(t.value);a.mU=true;a.sug=stakeFor(FIN[a.cid]?.banca||0,a.units,d.kind,d.sysN,S)}
    else if(k==='stake'){a.stake=t.value.trim()===''?'':num(t.value);a.mS=a.stake!==''}else if(k==='odds'){a.odds=num(t.value);a.mO=true}else if(k==='line'){a.line=t.value;a.mL=true}
    if(e.type==='change'){const det=t.closest('details.dist');const y=scrollY;det.outerHTML=allocTable(d,i);const nd=document.querySelector(`.draft[data-i="${i}"] details.dist`);nd.ontoggle=function(){if(drafts.includes(d))d.open=this.open};scrollTo(0,y)}}}
document.addEventListener('input',e=>{if(e.target.closest('#drafts'))onDraftInput(e)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fill]');if(!b)return;e.preventDefault();const d=drafts[+b.dataset.fill];if(!d)return;for(const a of d.allocs)if(a.on&&String(a.stake).trim()===''){a.stake=a.sug;a.mS=true}rDrafts()});
document.addEventListener('change',e=>{if(e.target.closest('#drafts'))onDraftInput(e)});
async function saveDrafts(){const ops=[],msgs=[],now=Date.now();
  for(const [i,d] of drafts.entries()){const on=d.allocs.filter(a=>a.on&&a.acc&&num(a.stake)>0);
    if(d.kind!=='system'&&!(num(d.odds)>1)){toast(`Aposta ${i+1}: falta a odd`);return}
    if(d.kind==='system'&&!(num(d.sysN)>0)){toast('Sistema: informe quantas apostas tem');return}
    const miss=d.allocs.filter(a=>a.on&&a.acc&&String(a.stake).trim()==='');
    if(miss.length){d.open=true;rDrafts();toast(`Aposta ${i+1}: falta o valor apostado de ${miss.map(a=>uname(a.cid)).join(', ')}`);return}
    if(!on.length){const any=D.users.some(u=>u.role==='client'&&u.active!==false&&openAccs(u.id,d.book).length);toast(any?`“${d.raw||label(d)}”: nenhum cliente marcado`:`“${d.raw||label(d)}”: nenhum cliente tem conta aberta na ${d.book}. Troque a casa ou remova esta aposta`);return}
    if(d.kind!=='system'&&on.some(a=>!(num(a.odds)>1))){toast(`Aposta ${i+1}: algum cliente está sem odd`);return}}
  const created=[];
  for(const d of drafts){const id=nid('b');const b=norm(d);
    const bet={raw:b.raw||'',date:b.date,time:b.time,sport:b.sport,book:b.book,event:b.event,player:b.player,opp:b.opp,market:b.market,sub:b.sub,line:b.line,maps:b.maps,odds:d.kind==='system'?'':num(d.odds),units:num(d.units)||1,note:b.note,
      kind:d.kind,sysK:d.kind==='system'?num(d.sysK)||'':'',sysN:d.kind==='system'?num(d.sysN):'',result:'pending',status:'on',by:ME.id,createdAt:now,at:TS(),log:[]};
    ops.push({op:'set',c:'bets',id,v:bet});
    const al=[];for(const a of d.allocs.filter(a=>a.on&&a.acc&&num(a.stake)>0)){const c=U(a.cid),ac=ACC(a.acc);
      const v={betId:id,clientId:a.cid,agentIds:c.agentIds||[],accountId:a.acc,house:ac?.house||d.book,kind:d.kind,units:num(a.units),stake:num(a.stake),odds:d.kind==='system'?'':num(a.odds),line:a.line??'',result:'pending',status:'on',createdAt:now};
      ops.push({op:'set',c:'allocs',id:id+'_'+a.cid,v});al.push(v)}
    created.push({bet:{id,...bet},al})}
  if(!await save(ops,drafts.length>1?`${drafts.length} apostas lançadas`:'Aposta lançada'))return;
  drafts=[];if($('#q'))$('#q').value='';rDrafts();
  for(const c of created)notify(msgNew(c.bet,c.al))}
function msgNew(b,al){const out=[],t=betTitle(b),when=`${dBR(b.date)}${b.time?' '+b.time:''}`;
  for(const a of al){const c=U(a.clientId);if(wants(c,'novas'))out.push({chat:c.tg.chat,text:`🎯 Nova aposta\n${t}\n${b.event?b.event+'\n':''}${b.kind==='system'?'':'Odd '+odd(a.odds)+' · '}${rs(a.stake)} na ${a.house}\nJogo: ${when}`})}
  const byAg={};for(const a of al)for(const g of a.agentIds||[])(byAg[g]=byAg[g]||[]).push(a);
  for(const g in byAg){const ag=U(g);if(wants(ag,'novas'))out.push({chat:ag.tg.chat,text:`🎯 Nova aposta\n${t}${b.kind==='system'?'':' @'+odd(b.odds)}\nJogo: ${when}\n`+byAg[g].map(a=>`• ${uname(a.clientId)}: ${rs(a.stake)} (${a.house})`).join('\n')})}
  return out}
function msgSettle(b,al){const out=[],t=betTitle(b),ic=b.result==='win'||b.result==='hw'?'✅':b.result==='loss'||b.result==='hl'?'❌':b.result==='done'?'🏁':'↩️';
  for(const a of al){const c=U(a.clientId);if(wants(c,'encerradas')){const p=allocPL(a);out.push({chat:c.tg.chat,text:`${ic} ${RES[a.result]||RES[b.result]}\n${t}\nResultado: ${brl(p)} (${a.house})`})}}
  const byAg={};for(const a of al)for(const g of a.agentIds||[])(byAg[g]=byAg[g]||[]).push(a);
  for(const g in byAg){const ag=U(g);if(wants(ag,'encerradas')){const tot=byAg[g].reduce((s,a)=>s+allocPL(a),0);out.push({chat:ag.tg.chat,text:`${ic} ${RES[b.result]}\n${t}\nSeus clientes: ${brl(tot)}\n`+byAg[g].map(a=>`• ${uname(a.clientId)}: ${brl(allocPL(a))}`).join('\n')})}}
  return out}

/* ---- pendentes ---- */
function rPend(){const el=$('#plist');if(!el)return;
  const L=visBets().filter(b=>b.result==='pending'&&b.status!=='canceled').sort(byAsc);
  let tot=0;for(const b of L)tot+=sumAl(liveAllocs(b.id).filter(a=>a.result==='pending')).st;
  $('#psum').textContent=L.length?`${L.length} em aberto · ${rs(tot)} em jogo`:'';
  if(!L.length){el.innerHTML='<div class="empty">Nenhuma aposta pendente.</div>';return}
  let h='',last='';const late=b=>b.date<today()||(b.date===today()&&b.time&&b.time<nowHM());
  for(const b of L){if(b.date!==last){last=b.date;const n=L.filter(x=>x.date===b.date);h+=`<div class="day"><span>${dayLabel(b.date)}</span><span>${n.length}</span></div>`}
    const s=sumAl(liveAllocs(b.id)),mine=isC()?liveAllocs(b.id)[0]:null;
    const meta=isC()&&mine?`${b.kind==='system'?'Sistema':'Odd '+odd(mine.odds)} · ${rs(mine.stake)} em jogo · ${esc(mine.house)}`:
      `${esc(b.book)}${b.kind==='system'?'':' · odd '+odd(b.odds)} · ${s.n} cliente${s.n===1?'':'s'}${isG()?' seus':''} · ${rs(s.st)}`;
    h+=`<div class="pc click" data-bet="${b.id}"><div class="pt">${esc(b.time||'--:--')}</div><div class="pm"><b>${esc(betTitle(b))}</b><span>${meta}</span><span>${b.event?esc(b.event)+' · ':''}lançada ${dtBR(b.at||b.createdAt)}${late(b)?' · <b class="late" style="display:inline;color:var(--pri)">em andamento</b>':''}</span></div>
     ${isA()?`<div class="rbs">${b.kind==='system'?`<button class="btn sm pri" data-close="sys" data-id="${b.id}">Encerrar</button>`:[['win','✓','Green'],['hw','½✓','Meio green'],['void','↺','Devolvida'],['hl','½✗','Meio red'],['loss','✗','Red']].map(([r,s,t])=>`<button class="rb ${r}" data-r="${r}" data-id="${b.id}" title="${t}" aria-label="${t}">${s}</button>`).join('')}</div>`:''}</div>`}
  el.innerHTML=h}
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r&&isA()){e.stopPropagation();settle(r.dataset.id,r.dataset.r);return}
  const c=e.target.closest('[data-close="sys"]');if(c){e.stopPropagation();sysClose(c.dataset.id);return}
  const p=e.target.closest('[data-bet]');if(p&&!e.target.closest('button,input,select,a'))betModal(p.dataset.bet)});
const logE=txt=>({t:Date.now(),by:ME.id,txt});
async function settle(id,r){const b=D.bets.find(x=>x.id===id);if(!b)return;const now=Date.now();
  const al=liveAllocs(id),ops=[{op:'update',c:'bets',id,v:{result:r,settledAt:now,log:[...(b.log||[]),logE('Resultado: '+RES[r])]}}];
  const prev=al.map(a=>({id:a.id,result:a.result,settledAt:a.settledAt||null}));
  for(const a of al)if(!a.ovr)ops.push({op:'update',c:'allocs',id:a.id,v:{result:r,settledAt:now}});
  const undo=()=>save([{op:'update',c:'bets',id,v:{result:b.result,settledAt:b.settledAt||null,log:b.log||[]}},...prev.map(p=>({op:'update',c:'allocs',id:p.id,v:{result:p.result,settledAt:p.settledAt}}))],'Desfeito');
  if(await save(ops,`${RES[r]} · ${betTitle(b)}`,undo)){const nb={...b,result:r};notify(msgSettle(nb,liveAllocs(id).map(a=>a.ovr?a:{...a,result:r,settledAt:now})))}}
function sysClose(id){const b=D.bets.find(x=>x.id===id);const al=liveAllocs(id);
  openModal(`<div class="mh"><div><h2>Encerrar sistema</h2><p class="sub">${esc(betTitle(b))}</p></div><button class="btn ghost" data-close>Fechar</button></div>
   <div class="row">${fld('Retorno por R$ 1 apostado (preenche todos)','<input id="mult" inputmode="decimal" placeholder="ex.: 1,85 ou 0">')}<button class="btn sm" id="apm" style="align-self:end">Aplicar</button></div>
   <div class="scroll"><table class="rows"><thead><tr><th data-r="t">Cliente</th><th>Casa</th><th class="n">Apostado</th><th data-r="a">Retornou (R$)</th></tr></thead><tbody>${al.map(a=>`<tr><td>${esc(uname(a.clientId))}</td><td>${esc(a.house)}</td><td class="n">${rs(a.stake)}</td><td><input class="w" data-ret="${a.id}" data-st="${a.stake}" inputmode="decimal" value="${a.ret??''}"></td></tr>`).join('')}</tbody></table></div>
   <div class="row" style="margin-top:12px"><button class="btn pri" id="sysok">Encerrar sistema</button></div>`);
  $('#apm').onclick=()=>{const m=num($('#mult').value);$$('[data-ret]').forEach(x=>x.value=String(Math.round(num(x.dataset.st)*m*100)/100).replace('.',','))};
  $('#sysok').onclick=async()=>{const ins=$$('[data-ret]');if(ins.some(x=>x.value.trim()==='')){toast('Preencha o retorno de todos (0 se não voltou nada)');return}
    const now=Date.now(),ops=[{op:'update',c:'bets',id,v:{result:'done',settledAt:now,log:[...(b.log||[]),logE('Sistema encerrado')]}}];const upd=[];
    for(const x of ins){const a=al.find(y=>y.id===x.dataset.ret);const v={ret:num(x.value),result:'done',settledAt:now};ops.push({op:'update',c:'allocs',id:a.id,v});upd.push({...a,...v})}
    if(await save(ops,'Sistema encerrado')){closeModal();notify(msgSettle({...b,result:'done'},upd))}}}

/* ---- detalhe da aposta ---- */
function betModal(id){const b=D.bets.find(x=>x.id===id);if(!b)return;const al=allocsOf(id);const ed=isA();
  const head=`<div class="mh"><div><h2>${esc(betTitle(b))}</h2><p class="sub">${tagRes(b.status==='canceled'?'canceled':b.result)} ${esc(b.sport)} · ${esc(b.book)}${b.kind==='system'?'':' · odd base '+odd(b.odds)} · jogo ${dBR(b.date)} ${esc(b.time)}</p>
   <p class="hint">Lançada por ${esc(uname(b.by))} em ${dtBR(b.at||b.createdAt)}${b.at?' (horário do servidor)':''}${b.settledAt?' · encerrada em '+dtBR(b.settledAt):''}${b.cancelWhy?' · cancelada: '+esc(b.cancelWhy):''}</p></div><button class="btn ghost" data-close>Fechar</button></div>`;
  let rows;
  if(ed){const cl=D.users.filter(u=>u.role==='client').sort((a,c)=>a.name.localeCompare(c.name));
    rows=cl.map(c=>{const a=al.find(x=>x.clientId===c.id);const accs=D.accounts.filter(x=>x.clientId===c.id&&(x.status!=='encerrada'||x.id===a?.accountId));if(!a&&!accs.length)return'';
      return`<tr data-cid="${c.id}"><td><input type="checkbox" data-k="on" ${a&&allocOn(a)?'checked':''} style="width:20px;min-height:0" aria-label="Incluir"></td><td><b>${esc(c.name)}</b></td>
       <td><select data-k="acc">${opt(accs.map(x=>[x.id,accName(x)]),a?.accountId)}</select></td><td><input class="w" data-k="stake" inputmode="decimal" value="${a?a.stake:stakeFor(FIN[c.id]?.banca||0,b.units||1,b.kind,b.sysN,S)}"></td>
       ${b.kind==='system'?`<td><input class="w" data-k="ret" inputmode="decimal" value="${a?.ret??''}" placeholder="aberto"></td>`:`<td><input class="w" data-k="odds" inputmode="decimal" value="${a?a.odds:b.odds}"></td><td><input class="w" data-k="line" value="${esc(a?a.line:b.line)}"></td>
       <td><select data-k="res">${opt([['','= aposta'],...Object.entries(RES).filter(([k])=>!['done','canceled'].includes(k))],a?.ovr?a.result:'')}</select></td>`}<td class="n">${a&&allocDone(a)?`<span class="${cls(allocPL(a))}">${brl(allocPL(a))}</span>`:''}</td></tr>`}).join('')}
  else rows=al.map(a=>`<tr><td>${esc(uname(a.clientId))}</td><td>${esc(a.house)}</td><td class="n">${rs(a.stake)}</td><td class="n">${b.kind==='system'?(a.ret!=null&&a.ret!==''?rs(a.ret):'—'):odd(a.odds)+(a.line!==''&&a.line!=null&&String(a.line)!==String(b.line)?' · linha '+esc(a.line):'')}</td><td>${tagRes(allocOn(a)?a.result:'canceled')}</td><td class="n ${cls(allocPL(a))}">${allocDone(a)?brl(allocPL(a)):''}</td></tr>`).join('');
  const th=ed?`<th></th><th>Cliente</th><th>Conta</th><th>R$</th>${b.kind==='system'?'<th>Retornou</th>':'<th>Odd</th><th>Linha</th><th>Resultado</th>'}<th class="n">Lucro</th>`:`<th data-r="t">Cliente</th><th>Casa</th><th class="n">Valor</th><th class="n">${b.kind==='system'?'Retornou':'Odd'}</th><th>Status</th><th class="n" data-r="a">Lucro</th>`;
  const form=ed?`<details><summary>Editar dados da aposta</summary><div class="grid" id="bf">${(b.kind==='system'?SF:DF).filter(f=>f[0]!=='units'||true).map(f=>bfield(f,b[f[0]],'')).join('')}</div></details>`:'';
  openModal(head+form+`<h3 style="margin-top:12px">${ed?'Distribuição':'Valores'}</h3><div class="scroll"><table class="${ed?'alloc':'rows'}" id="bat"><thead><tr>${th}</tr></thead><tbody>${rows||'<tr><td class="empty">—</td></tr>'}</tbody></table></div>
   ${ed?`<div class="row" style="margin-top:12px"><button class="btn pri" id="bsave">Salvar alterações</button>${b.result!=='pending'&&b.status!=='canceled'?'<button class="btn" id="breop">Reabrir (voltar a pendente)</button>':''}${b.status!=='canceled'?'<button class="btn dng" id="bcan">Cancelar aposta</button>':''}</div>`:''}
   <h3 style="margin-top:16px">Histórico de alterações</h3>${(b.log||[]).length?b.log.map(l=>`<div class="log">${dtBR(l.t)} · ${esc(uname(l.by))}: ${esc(l.txt)}</div>`).join(''):'<p class="hint">Nenhuma alteração depois do lançamento.</p>'}`);
  if(!ed)return;
  $('#bsave').onclick=async()=>{const now=Date.now(),ops=[],chg=[];const nb={};
    $$('#bf [data-f]').forEach(x=>{const k=x.dataset.f;let v=x.value.trim();if(['odds','units','sysK','sysN'].includes(k))v=v===''?'':num(v);if(String(v)!==String(b[k]??'')){nb[k]=v;chg.push(k)}});
    for(const tr of $$('#bat tr[data-cid]')){const cid=tr.dataset.cid,a=al.find(x=>x.clientId===cid),g=k=>tr.querySelector(`[data-k="${k}"]`);
      const on=g('on').checked,acc=g('acc').value,stake=num(g('stake').value);
      if(!a){if(!on||!acc)continue;const c=U(cid),ac=ACC(acc);const v={betId:id,clientId:cid,agentIds:c.agentIds||[],accountId:acc,house:ac?.house||b.book,kind:b.kind,units:b.units||1,stake,odds:b.kind==='system'?'':num(g('odds').value),line:b.kind==='system'?'':g('line').value,result:b.kind==='system'?'pending':(g('res').value||b.result),status:'on',createdAt:now};
        if(v.result!=='pending')v.settledAt=b.settledAt||now;if(b.kind==='system'&&g('ret').value.trim()!==''){v.ret=num(g('ret').value);v.result='done';v.settledAt=now}
        ops.push({op:'set',c:'allocs',id:id+'_'+cid,v});chg.push('+'+uname(cid));continue}
      const v={};if(!on&&allocOn(a)){v.status='canceled';chg.push('−'+uname(cid))}else if(on&&!allocOn(a)){v.status='on';chg.push('+'+uname(cid))}
      if(acc!==a.accountId){v.accountId=acc;v.house=ACC(acc)?.house||a.house}if(stake!==num(a.stake))v.stake=stake;
      if(b.kind==='system'){const r=g('ret').value.trim();if(r===''&&a.ret!=null&&a.ret!==''){v.ret=null;v.result='pending'}else if(r!==''&&num(r)!==num(a.ret)){v.ret=num(r);v.result='done';v.settledAt=a.settledAt||now}}
      else{const o=num(g('odds').value),l=g('line').value,rr=g('res').value;if(o!==num(a.odds))v.odds=o;if(String(l)!==String(a.line??''))v.line=l;
        if(rr&&(!a.ovr||rr!==a.result)){v.ovr=true;v.result=rr;v.settledAt=rr==='pending'?null:(a.settledAt||now)}else if(!rr&&a.ovr){v.ovr=false;v.result=b.result;v.settledAt=b.result==='pending'?null:(b.settledAt||now)}}
      if(Object.keys(v).length){ops.push({op:'update',c:'allocs',id:a.id,v});if(!chg.includes(uname(cid)))chg.push(uname(cid))}}
    if(!ops.length&&!chg.length){closeModal();return}
    ops.unshift({op:'update',c:'bets',id,v:{...nb,log:[...(b.log||[]),logE('Editou: '+chg.join(', '))]}});
    if(await save(ops,'Aposta atualizada'))closeModal()};
  $('#breop')?.addEventListener('click',async()=>{const ops=[{op:'update',c:'bets',id,v:{result:'pending',settledAt:null,log:[...(b.log||[]),logE('Reaberta')]}}];
    for(const a of al)ops.push({op:'update',c:'allocs',id:a.id,v:{result:'pending',settledAt:null,ovr:false,...(b.kind==='system'?{ret:null}:{})}});if(await save(ops,'Aposta reaberta'))closeModal()});
  $('#bcan')?.addEventListener('click',async()=>{const why=await ask({title:'Cancelar aposta',msg:'A aposta fica no histórico marcada como cancelada, sem valer para ninguém. Escreva o motivo (todos verão).',input:true,placeholder:'ex.: lançada em duplicidade',ok:'Cancelar aposta',danger:true});if(why===null)return;
    const ops=[{op:'update',c:'bets',id,v:{status:'canceled',cancelWhy:why,log:[...(b.log||[]),logE('Cancelou: '+why)]}}];for(const a of al)ops.push({op:'update',c:'allocs',id:a.id,v:{status:'canceled'}});
    if(await save(ops,'Aposta cancelada'))closeModal()})}

/* ---- histórico ---- */
let HF={per:'m',q:'',sport:''};
function perOpts(){const cur=today().slice(0,7);const ms=[...new Set(visBets().map(b=>(b.date||'').slice(0,7)).filter(x=>/^\d{4}-\d\d$/.test(x)&&x<cur))].sort().reverse();
  return[['m','Este mês'],...ms.map(x=>['M:'+x,mName(x)]),['7','Últimos 7 dias'],['30','Últimos 30 dias'],['y','Este ano'],['all','Todo o período']]}
function inPer(d,p){if(p==='all')return true;if(p.startsWith('M:'))return(d||'').slice(0,7)===p.slice(2);const t=today();const from=p==='m'?t.slice(0,8)+'01':p==='y'?t.slice(0,5)+'01-01':addDays(t,-(+p)+1);return(d||'')>=from}
function vHist(){const m=$('#main');
  m.innerHTML=`<h1>Histórico</h1><p class="sub">${isC()?'Todas as apostas feitas com o seu dinheiro.':isG()?'Apostas dos seus clientes.':'Todas as apostas lançadas.'}</p>
   <div class="filters" style="margin-top:14px"><input id="hq" placeholder="Buscar jogador, time, casa…" value="${esc(HF.q)}"><select id="hp">${opt(perOpts(),HF.per)}</select><select id="hs">${opt([['','Todos esportes'],...SPORTS.map(s=>[s,s])],HF.sport)}</select></div><div id="hk"></div><div id="hl"></div>`;
  $('#hq').oninput=e=>{HF.q=e.target.value;rHist()};$('#hp').onchange=e=>{HF.per=e.target.value;rHist()};$('#hs').onchange=e=>{HF.sport=e.target.value;rHist()};rHist()}
function rHist(){const q=nz(HF.q);
  const L=visBets().filter(b=>(b.result!=='pending'||b.status==='canceled')&&inPer(b.date,HF.per)&&(!HF.sport||b.sport===HF.sport)&&(!q||nz([betTitle(b),b.event,b.player,b.opp,b.book].join(' ')).includes(q))).sort(byDesc);
  let st=0,pl=0,g=0,r=0,u=0,nS=0;for(const b of L){if(b.status==='canceled')continue;const s=sumAl(liveAllocs(b.id));st+=s.st;pl+=s.pl;if(b.result==='win'||b.result==='hw')g++;if(b.result==='loss'||b.result==='hl')r++;if(b.kind!=='system'){u+=unitPL(b);nS++}}
  $('#hk').innerHTML=`<div class="kp"><div class="big"><span>Lucro ${isC()?'seu ':''}no período</span><b class="${cls(pl)}">${brl(pl)}</b><span>ROI ${pc(st?pl/st:NaN)} sobre ${rs(st)} apostados</span></div>
   <div><span>Apostas</span><b>${L.length}</b><span>${g} G · ${r} R</span></div><div><span>Resultado em unidades</span><b class="${cls(u)}">${fu(u)}</b><span>apostas simples</span></div></div>`;
  $('#hl').innerHTML=L.length?`<div class="scroll"><table class="rows"><thead><tr><th data-r="nl">Jogo</th><th data-r="t">Aposta</th><th data-r="nl">Casa</th><th class="n">Odd</th><th data-r="nl">Resultado</th><th class="n">${isC()?'Valor':'Apostado'}</th><th class="n" data-r="a">Lucro</th></tr></thead><tbody>${L.map(b=>{const s=sumAl(liveAllocs(b.id));
    return`<tr class="click" data-bet="${b.id}"><td>${dBR(b.date)} ${esc(b.time)}</td><td><b>${esc(betTitle(b))}</b>${b.event?`<div class="hint">${esc(b.event)}</div>`:''}</td><td>${esc(b.book)}</td><td class="n">${b.kind==='system'?'—':odd(isC()?liveAllocs(b.id)[0]?.odds:b.odds)}</td><td>${tagRes(b.status==='canceled'?'canceled':b.result)}</td><td class="n">${rs(s.st)}</td><td class="n ${cls(s.pl)}">${b.status==='canceled'?'—':brl(s.pl)}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">Nada neste período.</div>'}
