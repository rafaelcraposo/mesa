/* ================= CLIENTES ================= */
const kpi=(lab,v,sub,c,big)=>`<div${big?' class="big"':''}><span>${lab}</span><b class="${c||''}">${v}</b>${sub?`<span>${sub}</span>`:''}</div>`;
function finKPIs(f,full){const row=(l,v,c)=>`<div><span>${l}</span><b class="${c||''}">${v}</b></div>`;
  return`<div class="kp">${kpi('Banca atual',rs(f.banca),'contas abertas + caixa','',true)}${kpi('Investido',rs(f.investido),'aportes − devoluções')}
  ${kpi('Resultado',brl(f.resultado),f.investido?pc(f.resultado/f.investido)+' sobre o investido':'',cls(f.resultado))}${kpi('Em jogo',rs(f.emJogo),'apostas pendentes')}${full&&f.carry>0.004?kpi('Prejuízo a recuperar',rs(f.carry),'antes de nova comissão','neg'):''}</div>
  ${full?`<details class="more"><summary>Mais números</summary><div class="dl">${row('Saldo livre nas casas',rs(f.saldoContas))}${row('Caixa com o agente (fora das casas)',rs(f.caixa),f.caixa<-0.004?'neg':'')}${row('Lucro sacado das casas',rs(f.lucroReal))}${row('Prejuízo recuperado',rs(f.recup))}${row('Comissões descontadas',rs(f.comTot))}${row('Custos',rs(f.custos))}${row('Prejuízo a recuperar',rs(f.carry),f.carry>0.004?'neg':'')}</div></details>`:''}`}
function vClientes(){const L=clients();const F=L.map(c=>FIN[c.id]).filter(Boolean);const t=k=>F.reduce((s,f)=>s+f[k],0);
  $('#main').innerHTML=`<div class="sec" style="margin-top:0"><h1>Clientes</h1>${isA()?'<a class="btn sm" href="#equipe">+ Cadastrar cliente</a>':''}</div>
   <p class="sub">${isG()?'Sua carteira.':'Todos os clientes da mesa.'}</p>
   <div class="kp" style="margin-top:14px">${kpi('Banca total',rs(t('banca')),L.length+' cliente'+(L.length===1?'':'s'),'',true)}${kpi('Investido',rs(t('investido')))}${kpi('Resultado',brl(t('resultado')),'',cls(t('resultado')))}${kpi('Em jogo',rs(t('emJogo')))}${kpi('Prejuízo a recuperar',rs(t('carry')),'',t('carry')>0.004?'neg':'')}</div>
   <input id="cq" placeholder="Buscar cliente…" style="margin-bottom:12px"><div class="lc" id="cl"></div>`;
  const draw=()=>{const q=nz($('#cq').value);$('#cl').innerHTML=L.filter(c=>!q||nz(c.name+' '+c.username).includes(q)).map(c=>{const f=FIN[c.id];const n=Object.values(f.acc).filter(a=>a.status!=='encerrada').length;
    return`<a class="cc" href="#cliente/${c.id}"><b>${esc(c.name)}</b>${c.active===false?' <span class="tag t-void">inativo</span>':''}<div class="hint">${(c.agentIds||[]).map(uname).join(', ')||'sem agente'}</div>
     <div class="l">Banca<em>${rs(f.banca)}</em></div><div class="l">Resultado<em class="${cls(f.resultado)}">${brl(f.resultado)}</em></div><div class="l">Em jogo<em>${rs(f.emJogo)}</em></div><div class="l">Contas abertas<em>${n}</em></div>${f.carry>0.004?`<div class="l">A recuperar<em class="neg">${rs(f.carry)}</em></div>`:''}</a>`}).join('')||'<div class="empty">Nenhum cliente.</div>'};
  $('#cq').oninput=draw;draw()}
function vCliente(cid){const c=U(cid);if(!c||(!isA()&&!(c.agentIds||[]).includes(ME.id))){location.hash='#clientes';return}
  const f=FIN[cid];
  $('#main').innerHTML=`<p><a href="#clientes" class="hint">← Clientes</a></p><h1>${esc(c.name)}</h1><p class="sub">${c.phone?esc(c.phone)+' · ':''}Agente${(c.agentIds||[]).length>1?'s':''}: ${(c.agentIds||[]).map(uname).join(', ')||'—'} · Telegram ${c.tg?.chat?'conectado':'não conectado'}</p>
   <div class="acts">${[['aporte','+ Aporte'],['deposito','+ Depósito'],['saque','+ Saque'],['custo','+ Custo'],['retirada','+ Devolução'],['ajuste','+ Ajuste']].map(([k,n])=>`<button class="btn sm" data-led="${k}">${n}</button>`).join('')}<button class="btn sm pri" id="nacc">+ Conta</button></div>
   ${finKPIs(f,true)}
   <div class="sec"><h2>Contas</h2></div>${accTable(Object.values(f.acc).map(a=>ACC(a.id)).filter(Boolean),false)}
   <div class="sec"><h2>Extrato</h2><span class="hint">mais recente primeiro</span></div>${extratoTable(cid,true)}
   <div class="sec"><h2>Apostas</h2></div>${allocTableC(cid)}`;
  $$('[data-led]').forEach(b=>b.onclick=()=>ledModal(cid,b.dataset.led));$('#nacc').onclick=()=>accModal(cid)}
function accTable(accs,showClient){if(!accs.length)return'<div class="empty">Nenhuma conta.</div>';
  return`<div class="scroll"><table class="rows"><thead><tr>${showClient?'<th data-r="nl">Cliente</th>':''}<th data-r="t">Casa</th><th>Titular</th><th data-r="nl">Aparelho / chip</th><th data-r="nl">Status</th><th class="n" data-r="x">Depositado</th><th class="n" data-r="x">Sacado</th><th class="n">Resultado</th><th class="n">Em jogo</th><th class="n" data-r="a">Saldo livre</th></tr></thead><tbody>${
   accs.sort((a,b)=>(a.status==='encerrada')-(b.status==='encerrada')||a.house.localeCompare(b.house)).map(a=>{const x=FIN[a.clientId]?.acc[a.id]||{},p=PRIV(a.id),ph=D.phones.find(z=>z.id===p.phoneId),ch=D.chips.find(z=>z.id===p.chipId);
    return`<tr class="click" data-acc="${a.id}">${showClient?`<td>${esc(uname(a.clientId))}</td>`:''}<td><b>${esc(accName(a))}</b></td><td>${esc(p.owner||'—')}</td><td>${esc([ph?.nick,ch?.number].filter(Boolean).join(' · ')||'—')}</td>
     <td>${a.status==='encerrada'?`<span class="tag t-void">encerrada${a.closeWhy?' · '+esc(a.closeWhy):''}</span>`:a.limited?'<span class="tag t-warn">limitada</span>':'<span class="tag t-ok">ativa</span>'}</td>
     <td class="n">${rs(x.dep)}</td><td class="n">${rs(x.saq)}</td><td class="n ${cls(x.res)}">${brl(x.res)}</td><td class="n">${rs(x.emJogo)}</td><td class="n"><b>${a.status==='encerrada'?'—':rs(x.saldo)}</b></td></tr>`}).join('')}</tbody></table></div>`}
document.addEventListener('click',e=>{const r=e.target.closest('[data-acc]');if(r&&isStaff()){const a=ACC(r.dataset.acc);if(a)accModal(a.clientId,a.id)}});
function extratoRows(cid){const f=FIN[cid];const rows=[];
  for(const l of D.ledger.filter(x=>x.clientId===cid))rows.push({t:ledT(l),l,txt:LT[l.type]+(l.accountId?' · '+accName(ACC(l.accountId)):'')+(l.costKind?' · '+l.costKind:''),v:['retirada','deposito','custo'].includes(l.type)?-num(l.amount):num(l.amount),note:l.note,by:l.by,void:l.void});
  for(const c of f.com)rows.push({t:c.t+1e-3,txt:`Divisão de lucro · ${accName(ACC(c.acc))}`,v:-(c.base-c.cli),note:`Lucro no saque ${rs(c.lucro)}${c.rec>0.004?`, ${rs(c.rec)} recuperou prejuízo`:''}; ${rs(c.base)} dividido: ${rs(c.cli)} seu, ${rs(c.base-c.cli)} comissão`});
  for(const e of f.evs.filter(e=>e.k==='perda'))rows.push({t:e.t,txt:`Prejuízo da conta encerrada · ${accName(ACC(e.acc))}`,v:null,info:rs(e.v),note:'Capital que não voltou; será recuperado antes de nova comissão'});
  return rows.sort((a,b)=>b.t-a.t)}
function extratoTable(cid,staff){const rows=extratoRows(cid);if(!rows.length)return'<div class="empty">Sem movimentações.</div>';
  return`<div class="scroll"><table class="rows"><thead><tr><th data-r="nl">Data</th><th data-r="t">Movimento</th><th class="n" data-r="a">Valor</th><th data-r="nl full">Detalhe</th>${staff?'<th></th>':''}</tr></thead><tbody>${rows.map(r=>`<tr${r.void?' class="void"':''}><td>${dtBR(r.t)}</td><td><b>${esc(r.txt)}</b>${r.void?` <span class="tag t-void">estornado</span>`:''}</td>
   <td class="n ${r.v==null?'neg':''}">${r.v==null?r.info:(r.l&&['deposito','saque'].includes(r.l.type)?'':sg(r.v))+rs(r.v)}</td><td class="hint">${esc(r.note||'')}${r.by&&staff?`${r.note?" · ":""}por ${esc(uname(r.by))}`:''}${r.void&&r.l.voidWhy?` · estorno: ${esc(r.l.voidWhy)}`:''}</td>
   ${staff?`<td>${r.l&&!r.void?`<button class="btn ghost sm" data-void="${r.l.id}">Estornar</button>`:''}</td>`:''}</tr>`).join('')}</tbody></table></div>
   <p class="hint">Depósitos e saques movem dinheiro entre o caixa e as casas. A divisão de lucro acontece só quando um saque tem lucro novo.</p>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-void]');if(!b||!isStaff())return;const l=D.ledger.find(x=>x.id===b.dataset.void);if(!l)return;
  const why=prompt(`Estornar "${LT[l.type]} ${rs(l.amount)}"? Escreva o motivo (fica visível):`);if(why===null)return;
  await save([{op:'update',c:'ledger',id:l.id,v:{void:true,voidWhy:why,voidBy:ME.id,voidAt:Date.now()}}],'Lançamento estornado')});
function allocTableC(cid){const L=D.allocs.filter(a=>a.clientId===cid).map(a=>({a,b:D.bets.find(x=>x.id===a.betId)})).filter(x=>x.b).sort((x,y)=>byDesc(x.b,y.b)).slice(0,60);
  if(!L.length)return'<div class="empty">Nenhuma aposta ainda.</div>';
  return`<div class="scroll"><table class="rows"><thead><tr><th data-r="nl">Jogo</th><th data-r="t">Aposta</th><th data-r="nl">Conta</th><th class="n">Valor</th><th class="n">Odd</th><th data-r="nl">Status</th><th class="n" data-r="a">Lucro</th></tr></thead><tbody>${L.map(({a,b})=>`<tr class="click" data-bet="${b.id}"><td>${dBR(b.date)} ${esc(b.time)}</td><td><b>${esc(betTitle(b))}</b></td><td>${esc(accName(ACC(a.accountId))||a.house)}</td><td class="n">${rs(a.stake)}</td><td class="n">${b.kind==='system'?'—':odd(a.odds)}</td><td>${tagRes(allocOn(a)?a.result:'canceled')}</td><td class="n ${cls(allocPL(a))}">${allocDone(a)?brl(allocPL(a)):''}</td></tr>`).join('')}</tbody></table></div>`}

/* ---- lançamento no extrato ---- */
function ledModal(cid,type,accId){const c=U(cid);const accs=D.accounts.filter(a=>a.clientId===cid&&(a.status!=='encerrada'||type==='saque'||type==='ajuste'));
  const myPh=D.phones.filter(p=>isA()||p.agentId===ME.id),myCh=D.chips.filter(p=>isA()||p.agentId===ME.id);
  openModal(`<div class="mh"><div><h2>Novo lançamento</h2><p class="sub">${esc(c.name)}</p></div><button class="btn ghost" data-close>Fechar</button></div>
   <form id="lf" class="grid">${fld('Tipo',`<select name="type">${opt(Object.entries(LT),type)}</select>`)}
    ${fld('Conta',`<select name="acc">${opt([['','—'],...accs.map(a=>[a.id,accName(a)+(a.status==='encerrada'?' (encerrada)':'')])],accId||'')}</select>`)}
    ${fld('Valor (R$)',inp('amount','','num','required'))}${fld('Data',inp('date',today(),'date'))}${fld('Hora',inp('time',nowHM(),'time'))}
    ${fld('Tipo de custo',`<select name="costKind">${opt(COSTK,'Chip')}</select>`)}${fld('Aparelho / chip (opcional)',`<select name="ref">${opt([['',' —'],...myPh.map(p=>['p:'+p.id,'Aparelho '+(p.nick||p.model)]),...myCh.map(p=>['c:'+p.id,'Chip '+p.number])],'')}</select>`)}
    ${fld('Observação',inp('note',''),1)}<p class="hint wide" id="lhelp"></p>
    <div class="row wide"><button class="btn pri">Salvar</button></div></form>`);
  const f=$('#lf');const sync=()=>{const t=val(f,'type');f.querySelector('[name=acc]').closest('label').hidden=!['deposito','saque','ajuste'].includes(t);
    f.querySelector('[name=costKind]').closest('label').hidden=f.querySelector('[name=ref]').closest('label').hidden=t!=='custo';
    $('#lhelp').textContent={aporte:'Dinheiro que o cliente entregou para investir.',retirada:'Dinheiro devolvido ao cliente (sai da banca dele).',deposito:'Dinheiro do caixa que entrou na conta da casa.',saque:'Dinheiro que saiu da casa. Se tiver lucro novo, a divisão é calculada sozinha.',custo:'Despesa paga com o dinheiro do cliente (celular, chip…). Entra como prejuízo a recuperar antes da próxima comissão.',ajuste:'Corrige o saldo da conta (bônus, diferença de conferência). Use negativo para diminuir.'}[t]};
  f.querySelector('[name=type]').onchange=sync;sync();
  f.onsubmit=async e=>{e.preventDefault();const t=val(f,'type'),amt=num(val(f,'amount')),acc=val(f,'acc');
    if(!amt||(t!=='ajuste'&&amt<0)){toast('Informe um valor válido');return}if(['deposito','saque','ajuste'].includes(t)&&!acc){toast('Escolha a conta');return}
    const ref=val(f,'ref');const v={clientId:cid,agentIds:c.agentIds||[],type:t,amount:amt,accountId:['deposito','saque','ajuste'].includes(t)?acc:'',date:val(f,'date')||today(),time:val(f,'time'),note:val(f,'note'),
      costKind:t==='custo'?val(f,'costKind'):'',phoneId:t==='custo'&&ref.startsWith('p:')?ref.slice(2):'',chipId:t==='custo'&&ref.startsWith('c:')?ref.slice(2):'',by:ME.id,createdAt:Date.now()};
    const id=nid('l');if(await save([{op:'set',c:'ledger',id,v}],LT[t]+' registrado')){closeModal();
      if(wants(c,'extrato'))notify([{chat:c.tg.chat,text:`💰 ${LT[t]}: ${rs(amt)}${v.accountId?'\nConta: '+ACC(acc)?.house:''}${v.note?'\n'+v.note:''}\nRegistrado por ${ME.name}`}])}}}

/* ---- contas ---- */
function accModal(cid,id){const c=U(cid),a=id?ACC(id):null,p=id?PRIV(id):{};const ags=c.agentIds||[];
  const phs=D.phones.filter(x=>isA()||ags.includes(x.agentId)),chs=D.chips.filter(x=>isA()||ags.includes(x.agentId));const x=a?FIN[cid]?.acc[a.id]:null;
  openModal(`<div class="mh"><div><h2>${a?'Conta '+esc(accName(a)):'Nova conta'}</h2><p class="sub">Cliente: ${esc(c.name)}</p></div><button class="btn ghost" data-close>Fechar</button></div>
   ${a&&x?`<div class="kp">${kpi('Saldo livre',rs(x.saldo))}${kpi('Em jogo',rs(x.emJogo))}${kpi('Resultado',brl(x.res),'',cls(x.res))}${kpi('Capital ainda dentro',rs(x.cap))}</div>`:''}
   <form id="af" class="grid">${fld('Casa',`<input name="house" list="dlh" value="${esc(a?.house||S.book||'')}" required><datalist id="dlh">${S.books.map(b=>`<option value="${esc(b)}">`).join('')}</datalist>`)}
    ${fld('Apelido (ex.: conta 2)',inp('nick',a?.nick))}${fld('Titular da conta',inp('owner',p.owner))}${fld('Login na casa (sem senha)',inp('login',p.login))}
    ${fld('Aparelho',`<select name="phoneId">${opt([['','—'],...phs.map(z=>[z.id,(z.nick||z.model)+(z.agentId!==ME.id&&!isA()?' ('+uname(z.agentId)+')':'')])],p.phoneId||'')}</select>`)}
    ${fld('Chip',`<select name="chipId">${opt([['','—'],...chs.map(z=>[z.id,z.number+(z.carrier?' · '+z.carrier:'')])],p.chipId||'')}</select>`)}
    <label class="c wide"><input type="checkbox" name="limited" ${a?.limited?'checked':''}> Conta limitada (continua aberta)</label>
    ${fld('Observações',inp('notes',p.notes),1)}
    <div class="row wide"><button class="btn pri">Salvar</button>${a?`${a.status!=='encerrada'?'<button type="button" class="btn sm" id="adep">Depositar</button><button type="button" class="btn sm" id="asaq">Sacar</button><button type="button" class="btn dng" id="aclose">Encerrar conta</button>':'<button type="button" class="btn" id="areop">Reabrir conta</button>'}`:''}</div></form>
   <p class="hint">O cliente vê só a casa e o saldo das contas abertas. Titular, login, aparelho e chip ficam visíveis apenas para agentes e administradores.</p>`);
  const f=$('#af');
  f.onsubmit=async e=>{e.preventDefault();const aid=id||nid('a');const pub={clientId:cid,agentIds:ags,house:val(f,'house'),nick:val(f,'nick'),limited:val(f,'limited')};
    const pr={clientId:cid,agentIds:ags,owner:val(f,'owner'),login:val(f,'login'),phoneId:val(f,'phoneId'),chipId:val(f,'chipId'),notes:val(f,'notes')};
    if(!pub.house){toast('Informe a casa');return}
    const ops=[{op:a?'update':'set',c:'accounts',id:aid,v:a?pub:{...pub,status:'ativa',createdAt:Date.now(),by:ME.id}},{op:'set',c:'accpriv',id:aid,v:pr}];
    if(!S.books.some(b=>sameHouse(b,pub.house))&&isA())ops.push({op:'set',c:'meta',id:'settings',v:{books:[...S.books,pub.house]},merge:true});
    if(await save(ops,a?'Conta atualizada':'Conta criada'))closeModal()};
  $('#adep')?.addEventListener('click',()=>ledModal(cid,'deposito',id));$('#asaq')?.addEventListener('click',()=>ledModal(cid,'saque',id));
  $('#areop')?.addEventListener('click',async()=>{if(await save([{op:'update',c:'accounts',id,v:{status:'ativa',closedAt:null,closeWhy:''}}],'Conta reaberta'))closeModal()});
  $('#aclose')?.addEventListener('click',()=>{const pend=x?.nPend||0;
    openModal(`<div class="mh"><h2>Encerrar ${esc(accName(a))}</h2><button class="btn ghost" data-close>Fechar</button></div>
     ${pend?`<div class="alert">Esta conta tem ${pend} aposta${pend>1?'s':''} pendente${pend>1?'s':''}. Se encerrar agora, elas continuam valendo quando forem resolvidas.</div>`:''}
     <p>Antes de encerrar, registre o último saque (se houver). Capital que ainda não voltou desta conta: <b>${rs(x?.cap||0)}</b>. Esse valor entra como <b>prejuízo a recuperar</b> do cliente.</p>
     <p class="hint">Se depois a casa liberar o dinheiro, registre o saque normalmente: ele recupera o prejuízo.</p>
     <form id="cf" class="grid">${fld('Motivo',`<select name="why">${opt(['Limitada','Bloqueada','Outro'],'Limitada')}</select>`)}${fld('Data',inp('date',today(),'date'))}<div class="row wide"><button class="btn dng">Encerrar conta</button></div></form>`);
    $('#cf').onsubmit=async e=>{e.preventDefault();const cf=$('#cf');const dd=val(cf,'date')||today();const dt=dd===today()?Date.now():Date.parse(dd+'T23:59:59');/* encerra depois de tudo que foi lançado no dia */
      if(await save([{op:'update',c:'accounts',id,v:{status:'encerrada',closedAt:isFinite(dt)?dt:Date.now(),closeWhy:val(cf,'why'),closedBy:ME.id}}],'Conta encerrada'))closeModal()}})}
let CF={st:'open',q:''};
function vContas(){const all=D.accounts.filter(a=>isA()||(a.agentIds||[]).includes(ME.id));
  $('#main').innerHTML=`<h1>Contas</h1><p class="sub">Todas as contas nas casas${isG()?' dos seus clientes':''}. Toque numa conta para editar, depositar, sacar ou encerrar.</p>
   <div class="filters" style="margin-top:14px"><input id="aq" placeholder="Buscar cliente, casa, titular…" value="${esc(CF.q)}"><select id="as">${opt([['open','Abertas'],['lim','Limitadas'],['closed','Encerradas'],['all','Todas']],CF.st)}</select><select id="ac"><option value="">+ Nova conta para…</option>${opt(clients().map(c=>[c.id,c.name]),'')}</select></div><div id="asum"></div><div id="al"></div>`;
  const draw=()=>{const q=nz(CF.q);const L=all.filter(a=>(CF.st==='all'||(CF.st==='open'&&a.status!=='encerrada')||(CF.st==='lim'&&a.limited&&a.status!=='encerrada')||(CF.st==='closed'&&a.status==='encerrada'))&&(!q||nz([uname(a.clientId),a.house,a.nick,PRIV(a.id).owner].join(' ')).includes(q)));
    const byH={};for(const a of L.filter(a=>a.status!=='encerrada')){const x=FIN[a.clientId]?.acc[a.id];if(!x)continue;const h=byH[a.house]=byH[a.house]||{n:0,s:0,j:0};h.n++;h.s+=x.saldo;h.j+=x.emJogo}
    $('#asum').innerHTML=Object.keys(byH).length?`<div class="kp">${Object.entries(byH).map(([h,v])=>kpi(esc(h),rs(v.s),`${v.n} conta${v.n>1?'s':''} · ${rs(v.j)} em jogo`)).join('')}</div>`:'';
    $('#al').innerHTML=accTable(L,true)};
  $('#aq').oninput=e=>{CF.q=e.target.value;draw()};$('#as').onchange=e=>{CF.st=e.target.value;draw()};$('#ac').onchange=e=>{if(e.target.value)accModal(e.target.value);e.target.value=''};draw()}

/* ---- aparelhos e chips ---- */
function vAparelhos(){const mine=x=>isA()||x.agentId===ME.id;const P=D.phones.filter(mine),C=D.chips.filter(mine);
  const accOf=(k,id)=>D.accpriv.filter(p=>p[k]===id).map(p=>ACC(p.id)).filter(a=>a&&a.status!=='encerrada');
  $('#main').innerHTML=`<h1>Aparelhos e chips</h1><p class="sub">Organize qual celular e qual chip está em cada conta.</p>
   <div class="sec"><h2>Celulares</h2><button class="btn sm pri" id="np">+ Celular</button></div>
   ${P.length?`<div class="scroll"><table class="rows"><thead><tr><th data-r="t">Apelido</th><th data-r="nl">Modelo</th><th data-r="a">Status</th><th>Chips</th><th>Contas abertas</th><th>Obs.</th></tr></thead><tbody>${P.map(p=>{const a=accOf('phoneId',p.id);return`<tr class="click" data-ph="${p.id}"><td><b>${esc(p.nick||'—')}</b></td><td>${esc(p.model)}</td><td><span class="tag ${p.status==='Em uso'?'t-ok':'t-void'}">${esc(p.status||'—')}</span></td><td>${C.filter(c=>c.phoneId===p.id).map(c=>esc(c.number)).join(', ')||'—'}</td><td>${a.map(x=>esc(uname(x.clientId)+' · '+accName(x))).join('<br>')||'—'}</td><td class="hint">${esc(p.notes||'')}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">Nenhum celular cadastrado.</div>'}
   <div class="sec"><h2>Chips</h2><button class="btn sm pri" id="nc">+ Chip</button></div>
   ${C.length?`<div class="scroll"><table class="rows"><thead><tr><th data-r="t">Número</th><th data-r="nl">Operadora</th><th>Celular</th><th data-r="a">Status</th><th>Contas abertas</th><th>Obs.</th></tr></thead><tbody>${C.map(c=>{const a=accOf('chipId',c.id);return`<tr class="click" data-ch="${c.id}"><td><b>${esc(c.number)}</b></td><td>${esc(c.carrier)}</td><td>${esc(D.phones.find(p=>p.id===c.phoneId)?.nick||'—')}</td><td><span class="tag ${c.status==='Em uso'?'t-ok':'t-void'}">${esc(c.status||'—')}</span></td><td>${a.map(x=>esc(uname(x.clientId)+' · '+accName(x))).join('<br>')||'—'}</td><td class="hint">${esc(c.notes||'')}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">Nenhum chip cadastrado.</div>'}
   <p class="hint">Gastos com celular e chip entram no extrato do cliente pelo botão "+ Custo".</p>`;
  $('#np').onclick=()=>devModal('phones');$('#nc').onclick=()=>devModal('chips');
  $$('[data-ph]').forEach(r=>r.onclick=()=>devModal('phones',r.dataset.ph));$$('[data-ch]').forEach(r=>r.onclick=()=>devModal('chips',r.dataset.ch))}
function devModal(col,id){const d=id?D[col].find(x=>x.id===id):{};const ph=col==='phones';const ST=['Em uso','Livre','Com defeito','Descartado'];
  openModal(`<div class="mh"><h2>${id?'Editar':'Novo'} ${ph?'celular':'chip'}</h2><button class="btn ghost" data-close>Fechar</button></div><form id="df" class="grid">
   ${ph?fld('Apelido (ex.: Cel 03)',inp('nick',d.nick,'text','required'))+fld('Modelo',inp('model',d.model))+fld('IMEI (opcional)',inp('imei',d.imei)):fld('Número',inp('number',d.number,'tel','required'))+fld('Operadora',inp('carrier',d.carrier))+fld('Celular',`<select name="phoneId">${opt([['','—'],...D.phones.filter(p=>isA()||p.agentId===ME.id).map(p=>[p.id,p.nick||p.model])],d.phoneId||'')}</select>`)}
   ${fld('Status',`<select name="status">${opt(ST,d.status||'Em uso')}</select>`)}${fld('Observações',inp('notes',d.notes),1)}
   <div class="row wide"><button class="btn pri">Salvar</button>${id?'<button type="button" class="btn dng" id="ddel">Excluir</button>':''}</div></form>`);
  const f=$('#df');f.onsubmit=async e=>{e.preventDefault();const v=ph?{nick:val(f,'nick'),model:val(f,'model'),imei:val(f,'imei')}:{number:val(f,'number'),carrier:val(f,'carrier'),phoneId:val(f,'phoneId')};
    Object.assign(v,{status:val(f,'status'),notes:val(f,'notes')});if(!id){v.agentId=ME.id;v.createdAt=Date.now()}
    if(await save([{op:id?'update':'set',c:col,id:id||nid(ph?'p':'c'),v}],'Salvo'))closeModal()};
  $('#ddel')?.addEventListener('click',async()=>{if(!confirm('Excluir? As contas ligadas a ele ficam sem aparelho/chip.'))return;if(await save([{op:'del',c:col,id}],'Excluído'))closeModal()})}

/* ---- comissões ---- */
let CMP='m';
function vComissoes(){const evs=[];for(const c of clients())for(const e of FIN[c.id].com)evs.push(e);evs.sort((a,b)=>b.t-a.t);
  const months=[...new Set(evs.map(e=>msDay(e.t).slice(0,7)))].filter(x=>x<today().slice(0,7)).sort().reverse();
  $('#main').innerHTML=`<h1>Comissões</h1><p class="sub">Calculadas a cada saque com lucro novo: 50% do cliente; o resto dividido em três (cada sócio 1/3, agentes do cliente 1/3).</p>
   <div class="filters" style="margin-top:14px;grid-template-columns:1fr"><select id="cp">${opt([['m','Este mês'],...months.map(x=>['M:'+x,mName(x)]),['all','Todo o período']],CMP)}</select></div><div id="ck"></div><div id="ct"></div>`;
  const draw=()=>{const L=evs.filter(e=>inPer(msDay(e.t),CMP));const tot={};let lucro=0,base=0,cli=0;for(const e of L){lucro+=e.lucro;base+=e.base;cli+=e.cli;for(const k in e.parts)tot[k]=(tot[k]||0)+e.parts[k]}
    const ids=Object.keys(tot).filter(k=>isA()||k===ME.id).sort((a,b)=>(U(a)?.role==='admin'?0:1)-(U(b)?.role==='admin'?0:1));
    $('#ck').innerHTML=`<div class="kp">${isA()?kpi('Lucro sacado',rs(lucro),`${rs(base)} gerou comissão`)+kpi('Parte dos clientes',rs(cli+lucro-base)):''}${ids.map(k=>kpi(isA()?esc(uname(k)):'Sua comissão',rs(tot[k]),isA()?(U(k)?.role==='admin'?'sócio':'agente'):'',''+'',k===ME.id&&isG())).join('')||kpi('Comissões','R$ 0,00','nenhum saque com lucro')}</div>`;
    const cols=isA()?[...new Set(L.flatMap(e=>Object.keys(e.parts)))].sort((a,b)=>(U(a)?.role==='admin'?0:1)-(U(b)?.role==='admin'?0:1)):[ME.id];
    $('#ct').innerHTML=L.length?`<div class="scroll"><table class="rows"><thead><tr><th data-r="nl">Data</th><th data-r="t">Cliente</th><th data-r="nl">Conta</th><th class="n" data-r="a">Lucro do saque</th><th class="n">Recuperou</th><th class="n">Base</th><th class="n">Cliente</th>${cols.map(k=>`<th class="n">${esc(isA()?uname(k):'Você')}</th>`).join('')}</tr></thead><tbody>${L.map(e=>`<tr><td>${dtBR(e.t)}</td><td>${esc(uname(e.cid))}</td><td>${esc(accName(ACC(e.acc)))}</td><td class="n">${rs(e.lucro)}</td><td class="n">${e.rec>0.004?rs(e.rec):'—'}</td><td class="n">${rs(e.base)}</td><td class="n">${rs(e.cli)}</td>${cols.map(k=>`<td class="n">${e.parts[k]?rs(e.parts[k]):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<div class="empty">Nenhum saque com lucro neste período.</div>'};
  $('#cp').onchange=e=>{CMP=e.target.value;draw()};draw()}

/* ---- equipe (admin) ---- */
function vEquipe(){const L=[...D.users].sort((a,b)=>({admin:0,agent:1,client:2}[a.role]-{admin:0,agent:1,client:2}[b.role])||a.name.localeCompare(b.name));
  $('#main').innerHTML=`<div class="sec" style="margin-top:0"><h1>Equipe e clientes</h1><button class="btn pri" id="nu">+ Novo usuário</button></div><p class="sub">Cada pessoa entra com usuário e senha. Administradores lançam apostas; agentes cuidam dos clientes e das contas; clientes só acompanham.</p>
   <div class="scroll" style="margin-top:14px"><table class="rows"><thead><tr><th data-r="t">Nome</th><th>Usuário</th><th data-r="nl">Tipo</th><th data-r="nl">Telefone</th><th>Agentes</th><th>Telegram</th><th data-r="a">Status</th></tr></thead><tbody>${L.map(u=>`<tr class="click" data-u="${u.id}"><td><b>${esc(u.name)}</b></td><td>${esc(u.username)}</td><td>${ROLE[u.role]}</td><td>${esc(u.phone||'')}</td><td>${u.role==='client'?esc((u.agentIds||[]).map(uname).join(', ')||'—'):''}</td><td>${u.tg?.chat?'<span class="tag t-ok">conectado</span>':'—'}</td><td>${u.active===false?'<span class="tag t-void">desativado</span>':'<span class="tag t-ok">ativo</span>'}</td></tr>`).join('')}</tbody></table></div>`;
  if(D.pending.length)$('#main').insertAdjacentHTML('afterbegin',`<div class="card" style="border:1.5px solid var(--pri)"><h2>Pedidos de acesso pelo Google</h2><p class="sub">Pessoas que tentaram entrar com o Google e ainda não estão liberadas.</p>${D.pending.map(p=>`<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><div><b>${esc(p.name||'—')}</b><div class="hint">${esc(p.email)}</div></div><div class="row"><button class="btn sm pri" data-pok="${p.id}">Liberar</button><button class="btn sm ghost" data-pno="${p.id}">Recusar</button></div></div>`).join('')}</div>`);
  $$('[data-pok]').forEach(b=>b.onclick=()=>userModal(null,D.pending.find(p=>p.id===b.dataset.pok)));
  $$('[data-pno]').forEach(b=>b.onclick=()=>save([{op:'del',c:'pending',id:b.dataset.pno}],'Pedido recusado'));
  $('#nu').onclick=()=>userModal();$$('[data-u]').forEach(r=>r.onclick=()=>userModal(r.dataset.u))}
function userModal(id,pend){const u=id?U(id):{role:'client',agentIds:[],active:true,name:pend?.name||''};const ags=agentsAll();
  openModal(`<div class="mh"><h2>${id?esc(u.name):'Novo usuário'}</h2><button class="btn ghost" data-close>Fechar</button></div><form id="uf" class="grid">
   ${fld('Nome',inp('name',u.name,'text','required'))}${fld('Tipo de acesso',`<select name="role">${opt(Object.entries(ROLE),u.role)}</select>`)}
   ${pend?fld('Entra com a conta Google',`<input value="${esc(pend.email)}" disabled>`):id?fld('Usuário',`<input value="${esc(u.username)}" disabled>`):fld('Usuário (para entrar)',inp('username','','text','required autocapitalize="none"'))+fld('Senha inicial (mín. 6)',inp('pass','','text','required minlength="6"'))}
   ${fld('Telefone (com DDD)',inp('phone',u.phone,'tel'))}
   <div class="wide" id="agbox"><div class="hint" style="font-weight:700">Agentes responsáveis (um ou mais)</div>${ags.map(a=>`<label class="c"><input type="checkbox" name="ag_${a.id}" ${(u.agentIds||[]).includes(a.id)?'checked':''}> ${esc(a.name)}</label>`).join('')||'<p class="hint">Cadastre um agente primeiro.</p>'}</div>
   ${id?`<label class="c wide"><input type="checkbox" name="active" ${u.active!==false?'checked':''}> Acesso ativo</label>`:''}
   <div class="row wide"><button class="btn pri">${id?'Salvar':'Cadastrar'}</button></div></form>
   ${id?'<p class="hint">Para trocar a senha de alguém, desative este acesso e cadastre um novo usuário. Senhas não ficam guardadas no site.</p>':''}`);
  const f=$('#uf');const sync=()=>$('#agbox').hidden=val(f,'role')!=='client';f.querySelector('[name=role]').onchange=sync;sync();
  f.onsubmit=async e=>{e.preventDefault();const role=val(f,'role');const agentIds=role==='client'?ags.filter(a=>val(f,'ag_'+a.id)).map(a=>a.id):[];
    const v={name:val(f,'name'),role,phone:val(f,'phone'),agentIds};
    if(id){v.active=val(f,'active');if(id===ME.id&&(!v.active||role!=='admin')){toast('Você não pode tirar o seu próprio acesso de administrador');return}
      const ops=[{op:'update',c:'users',id,v}];
      if(JSON.stringify([...(u.agentIds||[])].sort())!==JSON.stringify([...agentIds].sort())){for(const n of ['accounts','accpriv','ledger','allocs'])for(const x of D[n].filter(x=>x.clientId===id))ops.push({op:'update',c:n,id:x.id,v:{agentIds}})}
      for(let i=0;i<ops.length;i+=450)if(!await save(ops.slice(i,i+450)))return;toast('Salvo');closeModal();return}
    if(pend){if(await save([{op:'set',c:'users',id:pend.id,v:{...v,username:pend.email,google:true,active:true,createdAt:Date.now(),by:ME.id}},{op:'del',c:'pending',id:pend.id}],`${ROLE[role]} liberado: ${pend.email}`))closeModal();return}
    const un=val(f,'username').toLowerCase().replace(/[^a-z0-9._-]/g,''),pw=val(f,'pass');if(!un||pw.length<6){toast('Usuário e senha (mín. 6) obrigatórios');return}
    if(D.users.some(x=>x.username===un)){toast('Esse usuário já existe');return}
    let uid;try{if(DEMO)uid=nid('u');else{const cr=await fb.createUserWithEmailAndPassword(secAuth,mailOf(un),pw);uid=cr.user.uid;await fb.signOut(secAuth)}}
    catch(er){toast(er.code==='auth/email-already-in-use'?'Esse usuário já existe':'Erro: '+(er.code||er.message));return}
    if(await save([{op:'set',c:'users',id:uid,v:{...v,username:un,active:true,createdAt:Date.now(),by:ME.id}}],`${ROLE[role]} cadastrado`)){closeModal();
      openModal(`<div class="mh"><h2>Acesso criado</h2><button class="btn ghost" data-close>Fechar</button></div><p>Envie para ${esc(v.name)}:</p><div class="ok">Site: ${esc(location.origin+location.pathname)}<br>Usuário: <b>${esc(un)}</b><br>Senha: <b>${esc(pw)}</b></div><button class="btn" id="cpy">Copiar</button>`);
      $('#cpy').onclick=async()=>{try{await navigator.clipboard.writeText(`Site: ${location.origin+location.pathname}\nUsuário: ${un}\nSenha: ${pw}`);toast('Copiado')}catch{toast('Não deu para copiar; selecione o texto e copie')}}}}}

/* ---- ajustes (admin) ---- */
function vAjustes(){$('#main').innerHTML=`<h1>Ajustes</h1><form class="card" id="sf" style="margin-top:14px"><div class="grid">
   ${fld('Casas (uma por linha)',`<textarea name="books" style="min-height:120px">${esc(S.books.join('\n'))}</textarea>`,1)}
   ${fld('Casa padrão',`<select name="book">${opt(S.books,S.book)}</select>`)}${fld('Esporte padrão',`<select name="sport">${opt(SPORTS,S.sport)}</select>`)}
   ${fld('Unidade da aposta simples (% da banca)',inp('unitSimple',S.unitSimple,'num'))}${fld('Unidade por aposta do sistema (% da banca)',inp('unitSys',S.unitSys,'num'))}
   ${fld('Endereço do serviço do Telegram',inp('worker',S.worker,'url'),1)}${fld('Usuário do bot (sem @)',inp('bot',S.bot))}</div>
   <div class="row" style="margin-top:12px"><button class="btn pri">Salvar ajustes</button></div></form>
   <div class="card"><h2>Zerar dados</h2><p class="sub">Para recomeçar depois de testes. Usuários (clientes, agentes, administradores), Telegram e ajustes são mantidos. Antes de apagar, o site baixa uma cópia de segurança.</p>
    <label class="c"><input type="checkbox" id="rz_b" checked> Apostas e valores por cliente (${D.bets.length} apostas)</label>
    <label class="c"><input type="checkbox" id="rz_a" checked> Contas nas casas e extratos (${D.accounts.length} contas, ${D.ledger.length} lançamentos)</label>
    <label class="c"><input type="checkbox" id="rz_p"> Celulares e chips (${D.phones.length+D.chips.length})</label>
    <div class="row" style="margin-top:10px"><button class="btn dng" id="rz">Zerar dados…</button></div></div>
   <div class="card"><h2>Cópia de segurança</h2><p class="sub">Baixa tudo (usuários, apostas, contas, extratos) num arquivo. Guarde de vez em quando.</p><button class="btn" id="bk">Baixar cópia (JSON)</button></div>`;
  const f=$('#sf');f.onsubmit=async e=>{e.preventDefault();const v={books:val(f,'books').split(/\n|,/).map(x=>x.trim()).filter(Boolean),book:val(f,'book'),sport:val(f,'sport'),unitSimple:num(val(f,'unitSimple'))||1.5,unitSys:num(val(f,'unitSys'))||1,worker:val(f,'worker'),bot:val(f,'bot').replace(/^@/,'')};
    await save([{op:'set',c:'meta',id:'settings',v,merge:true}],'Ajustes salvos')};
  $('#rz').onclick=async()=>{const sel={bets:$('#rz_b').checked,acc:$('#rz_a').checked,ph:$('#rz_p').checked};
    const cols=[...(sel.bets?['bets','allocs']:[]),...(sel.acc?['accounts','accpriv','ledger']:[]),...(sel.ph?['phones','chips']:[])];
    if(!cols.length){toast('Marque o que quer apagar');return}
    const n=cols.reduce((t,c)=>t+D[c].length,0);
    if(prompt(`Isso apaga ${n} registros para sempre (${cols.join(', ')}). Usuários ficam.\nUma cópia de segurança será baixada antes.\n\nDigite ZERAR para confirmar:`)!=='ZERAR'){toast('Nada foi apagado');return}
    $('#bk').click();const ops=[];for(const c of cols)for(const x of D[c])ops.push({op:'del',c,id:x.id});
    $('#rz').disabled=true;for(let i=0;i<ops.length;i+=400){if(!await save(ops.slice(i,i+400))){$('#rz').disabled=false;return}}
    toast(`Pronto: ${n} registros apagados`);vAjustes()};
  $('#bk').onclick=()=>{const blob=new Blob([JSON.stringify({at:new Date().toISOString(),S,...D},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`mesa-backup-${today()}.json`;a.click()}}

/* ================= CLIENTE ================= */
function vInicio(){const f=FIN[ME.id];if(!f){$('#main').innerHTML='<div class="empty">Carregando…</div>';return}
  const open=Object.values(f.acc).filter(a=>a.status!=='encerrada');const pend=visBets().filter(b=>b.result==='pending'&&b.status!=='canceled').length;
  $('#main').innerHTML=`<h1>Olá, ${esc(ME.name.split(' ')[0])}</h1><p class="sub">Seu agente: ${(ME.agentIds||[]).map(uname).join(', ')||'—'}. Tudo aqui é atualizado na hora em que a mesa lança, encerra ou movimenta.</p>
   <div style="margin-top:14px">${finKPIs(f,false)}</div>
   <div class="kp">${kpi('Lucro sacado',rs(f.lucroReal))}${kpi('Comissões descontadas',rs(f.comTot))}${f.carry>0.004?kpi('Prejuízo a recuperar',rs(f.carry),'antes de nova comissão','neg'):''}</div>
   <div class="sec"><h2>Suas contas abertas</h2></div>
   ${open.length?`<div class="lc">${open.map(a=>`<div class="cc" style="cursor:default"><b>${esc(a.house)}</b><div class="l">Saldo livre<em>${rs(a.saldo)}</em></div><div class="l">Em jogo<em>${rs(a.emJogo)}</em></div></div>`).join('')}</div>`:'<div class="empty">Nenhuma conta aberta no momento.</div>'}
   <div class="sec"><h2>Apostas pendentes</h2><a class="hint" href="#apostas">ver todas (${pend})</a></div><div id="plist"></div><span id="psum" hidden></span>
   <p class="hint" style="margin-top:20px">Como lemos os números: aposta pendente não é prejuízo, o valor fica "em jogo". O lucro é dividido só quando há saque de uma casa com lucro novo; prejuízo de conta encerrada é recuperado antes de qualquer comissão.</p>`;
  rPend()}
function vExtrato(){const f=FIN[ME.id];$('#main').innerHTML=`<h1>Extrato</h1><p class="sub">Cada aporte, depósito, saque, custo e divisão de lucro do seu dinheiro, com data e hora.</p><div style="margin-top:14px">${finKPIs(f,false)}</div>${extratoTable(ME.id,false)}`}

/* ================= NOTIFICAÇÕES ================= */
let tgPoll=null;
function vNotif(){const t=ME.tg||{},p=ME.prefs||{};const ready=S.worker&&S.bot;
  const items=isC()?[['novas','Quando uma aposta nova for feita com o meu dinheiro'],['encerradas','Quando uma aposta minha for encerrada (com o resultado)'],['extrato','Quando o agente registrar depósito, saque, custo ou aporte']]:[['novas','Novas apostas dos meus clientes'],['encerradas','Apostas encerradas dos meus clientes']];
  $('#main').innerHTML=`<h1>Notificações</h1><p class="sub">Receba avisos no seu Telegram.</p>
   <div class="card" style="margin-top:14px"><h2>Telegram</h2>
    ${t.chat?`<div class="ok">Conectado${t.name?' como <b>'+esc(t.name)+'</b>':''}${t.phone?' · '+esc(t.phone):''}.</div><div class="row"><button class="btn" id="tgt">Enviar teste</button><button class="btn ghost" id="tgx">Desconectar</button></div>`:
     ready?`<p>Toque em conectar: o Telegram abre; toque em <b>Iniciar</b>, depois em <b>Compartilhar meu número</b> e por fim no botão <b>Concluir no site da Mesa</b> que o bot enviar.</p>${ME.phone?`<p class="hint">Número do seu cadastro: ${esc(ME.phone)}</p>`:''}<div class="row"><button class="btn pri" id="tgc">Conectar Telegram</button></div><p class="hint" id="tgs"></p>`:
     '<div class="alert">O administrador ainda não ligou o bot do Telegram.</div>'}</div>
   <div class="card"><h2>O que você quer receber</h2>${items.map(([k,n])=>`<label class="c"><input type="checkbox" data-pf="${k}" ${p[k]!==false?'checked':''}> ${n}</label>`).join('')}</div>`;
  $$('[data-pf]').forEach(x=>x.onchange=()=>save([{op:'update',c:'users',id:ME.id,v:{prefs:{...(ME.prefs||{}),[x.dataset.pf]:x.checked}}}],'Preferência salva'));
  $('#tgx')?.addEventListener('click',()=>save([{op:'update',c:'users',id:ME.id,v:{tg:null}}],'Telegram desconectado'));
  $('#tgt')?.addEventListener('click',async()=>{if(DEMO){toast('Demonstração: teste enviado');return}
    try{const r=await fetch(S.worker.replace(/\/$/,'')+'/test',{method:'POST',headers:{authorization:'Bearer '+await idToken()}});toast(r.ok?'Teste enviado. Confira o Telegram':'Não foi possível enviar ('+r.status+')')}catch{toast('Sem conexão com o serviço do Telegram')}});
  if(tgPending())$('#tgs').innerHTML='Aguardando a confirmação do Telegram… <button class="btn sm" id="tgnow">Já compartilhei, concluir</button>';
  $('#tgnow')?.addEventListener('click',()=>tgClaim(true));
  $('#tgc')?.addEventListener('click',()=>{const code=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
    try{localStorage.setItem(TGK,JSON.stringify({code,uid:ME.id,at:Date.now()}))}catch{}
    window.open(`https://t.me/${S.bot}?start=${code}`,'_blank');vNotif();tgWatch()})}
/* conexão do Telegram: o código fica guardado no aparelho por 30 min, então funciona mesmo se a página recarregar ou fechar */
const TGK='mesa_tgcode';
/* veio do botão do Telegram (?tg=código): guarda o código para concluir assim que a pessoa estiver logada */
(()=>{const q=new URLSearchParams(location.search).get('tg');if(q&&/^[a-f0-9]{16,64}$/i.test(q)){try{localStorage.setItem(TGK,JSON.stringify({code:q,uid:'*',at:Date.now()}))}catch{}
  const u=new URL(location.href);u.searchParams.delete('tg');history.replaceState(null,'',u.toString())}})();
function tgPending(){try{const v=JSON.parse(localStorage.getItem(TGK)||'null');if(v&&(v.uid===ME?.id||v.uid==='*')&&Date.now()-v.at<30*60e3&&!ME.tg?.chat)return v;if(v&&(ME?.tg?.chat||Date.now()-v.at>=30*60e3))localStorage.removeItem(TGK)}catch{}return null}
let tgBusy=false;
async function tgClaim(manual){const v=tgPending();if(!v||tgBusy||DEMO)return;tgBusy=true;
  try{const r=await fetch(S.worker.replace(/\/$/,'')+'/claim?code='+v.code,{cache:'no-store'});const j=r.ok?await r.json():{};
    if(!j.chat){if(manual)toast('Ainda não chegou. No Telegram, toque em Iniciar e depois em Compartilhar meu número');return}
    try{localStorage.removeItem(TGK)}catch{};clearInterval(tgPoll);
    const dg=s=>String(s||'').replace(/\D/g,'').slice(-8);const match=!ME.phone||!j.phone||dg(ME.phone)===dg(j.phone);
    if(!match){openModal(`<div class="mh"><h2>Número diferente</h2><button class="btn ghost" data-close>Fechar</button></div><p>O número do Telegram (${esc(j.phone)}) é diferente do número do seu cadastro (${esc(ME.phone)}). Peça ao seu agente para corrigir o cadastro ou conecte o Telegram do número certo.</p>`);return}
    await save([{op:'update',c:'users',id:ME.id,v:{tg:{chat:j.chat,name:j.name||'',phone:j.phone||'',at:Date.now()},prefs:{novas:true,encerradas:true,extrato:true,...(ME.prefs||{})}}}],'Telegram conectado ✓');}
  catch{if(manual)toast('Sem conexão com o serviço do Telegram')}finally{tgBusy=false}}
function tgWatch(){clearInterval(tgPoll);if(!tgPending())return;tgClaim();tgPoll=setInterval(()=>{if(!tgPending()){clearInterval(tgPoll);return}tgClaim()},3000)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ME)tgWatch()});
