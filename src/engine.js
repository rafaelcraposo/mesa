/* ================= MOTOR FINANCEIRO (funções puras) =================
   Regras combinadas com o Rafael:
   - Saldo de uma conta = depósitos − saques + resultado das apostas resolvidas + ajustes − valor em jogo.
     Aposta pendente NÃO é prejuízo: fica "em jogo".
   - Lucro só é realizado num SAQUE da casa: a parte do saque acima do capital ainda dentro da conta é lucro;
     o resto devolve capital.
   - Prejuízo só existe quando a conta é ENCERRADA (limitada, bloqueada…): o capital que não voltou vira perda.
     Custos (celular, chip…) também entram como perda a recuperar.
   - Lucros novos primeiro recuperam as perdas acumuladas; só o que passar disso é dividido:
     50% cliente; os outros 50% em 3 terços: cada sócio apostador 1/3 e os agentes do cliente dividem 1/3.
   - Caixa = dinheiro do cliente fora das casas (com o agente). Banca = contas abertas (saldo + em jogo) + caixa. */
const R2=v=>Math.round((+v||0)*100)/100;
const nnum=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:0};
const ledT=l=>{let t=Date.parse((l.date||'1970-01-01')+'T'+(l.time||'12:00'));if(!isFinite(t))t=0;
  /* lançado "agora": usa o instante exato do registro, para ficar depois de apostas encerradas no mesmo minuto */
  const c=l.createdAt||0;if(c>=t&&c<t+(l.time?60000:864e5))return c;return t+30000};
const allocOn=a=>a.status!=='canceled';
const allocDone=a=>allocOn(a)&&a.result&&a.result!=='pending';
function allocPL(a){if(!allocDone(a))return 0;const s=nnum(a.stake),o=nnum(a.odds);
  if(a.kind==='system')return nnum(a.ret)-s;
  return a.result==='win'?s*(o-1):a.result==='hw'?s*(o-1)/2:a.result==='loss'?-s:a.result==='hl'?-s/2:0}
function splitCommission(base,admins,agents){const parts={};const half=base/2;
  if(!admins.length){agents.forEach(id=>parts[id]=(parts[id]||0)+half/agents.length);return{cli:half,parts}}
  if(agents.length){admins.forEach(id=>parts[id]=(parts[id]||0)+half*2/3/admins.length);agents.forEach(id=>parts[id]=(parts[id]||0)+half/3/agents.length)}
  else admins.forEach(id=>parts[id]=(parts[id]||0)+half/admins.length);
  return{cli:half,parts}}
/* D = {users, accounts, ledger, allocs}; admins = ids dos sócios apostadores */
function clientFin(cid,D,admins){
  const user=D.users.find(u=>u.id===cid)||{agentIds:[]};const agents=user.agentIds||[];
  const accs=D.accounts.filter(a=>a.clientId===cid);
  const led=D.ledger.filter(l=>l.clientId===cid&&!l.void);
  const al=D.allocs.filter(a=>a.clientId===cid&&allocOn(a));
  const evs=[],A={};
  for(const ac of accs){const items=[];
    for(const l of led)if(l.accountId===ac.id&&(l.type==='deposito'||l.type==='saque'||l.type==='ajuste'))items.push({t:ledT(l),k:l.type,v:nnum(l.amount),ref:l});
    for(const a of al)if(a.accountId===ac.id&&allocDone(a))items.push({t:a.settledAt||a.createdAt||0,k:'pl',v:allocPL(a)});
    if(ac.status==='encerrada')items.push({t:ac.closedAt||Date.now(),k:'fecha'});
    items.sort((x,y)=>x.t-y.t||(x.k==='fecha')-(y.k==='fecha'));
    let dep=0,saq=0,pl=0,aj=0,B=0,cap=0,real=0,loss=0;
    for(const it of items){
      if(it.k==='deposito'){dep+=it.v;B+=it.v;cap+=it.v}
      else if(it.k==='saque'){saq+=it.v;let r=Math.max(0,Math.min(it.v,B-cap));const back=it.v-r,cb=Math.min(back,cap);cap-=cb;r+=back-cb;B-=it.v;
        if(r>0.004){real+=r;evs.push({t:it.t,k:'lucro',v:r,acc:ac.id,ref:it.ref})}}
      else if(it.k==='ajuste'){aj+=it.v;B+=it.v}
      else if(it.k==='pl'){pl+=it.v;B+=it.v}
      else if(it.k==='fecha'){if(cap>0.004){loss+=cap;evs.push({t:it.t,k:'perda',v:cap,acc:ac.id})}cap=0}}
    const pend=al.filter(a=>a.accountId===ac.id&&!allocDone(a));
    const emJogo=pend.reduce((s,a)=>s+nnum(a.stake),0);
    A[ac.id]={id:ac.id,house:ac.house,status:ac.status,dep:R2(dep),saq:R2(saq),pl:R2(pl),aj:R2(aj),patr:R2(B),emJogo:R2(emJogo),saldo:R2(B-emJogo),cap:R2(cap),real:R2(real),loss:R2(loss),nPend:pend.length,
      res:R2(B+saq-dep)}}
  let aportes=0,retiradas=0,dep=0,saq=0,custos=0;
  for(const l of led){const v=nnum(l.amount);
    if(l.type==='aporte')aportes+=v;else if(l.type==='retirada')retiradas+=v;else if(l.type==='custo'){custos+=v;evs.push({t:ledT(l),k:'custo',v,ref:l})}
    else if(l.type==='deposito'&&A[l.accountId])dep+=v;else if(l.type==='saque'&&A[l.accountId])saq+=v}
  evs.sort((x,y)=>x.t-y.t);
  let carry=0,lucroReal=0,perdas=0,recup=0,comTot=0,cliPart=0;const com=[];
  for(const e of evs){
    if(e.k==='perda'||e.k==='custo'){carry+=e.v;perdas+=e.v;continue}
    lucroReal+=e.v;const rec=Math.min(e.v,carry);carry-=rec;recup+=rec;const base=e.v-rec;
    e.rec=rec;e.base=base;
    if(base>0.004){const s=splitCommission(base,admins,agents);const p=Object.values(s.parts).reduce((a,b)=>a+b,0);comTot+=p;cliPart+=s.cli;
      com.push({t:e.t,acc:e.acc,lucro:R2(e.v),rec:R2(rec),base:R2(base),cli:R2(s.cli),parts:Object.fromEntries(Object.entries(s.parts).map(([k,v])=>[k,R2(v)])),ref:e.ref,cid})}}
  const open=Object.values(A).filter(a=>a.status!=='encerrada');
  const caixa=aportes-retiradas-dep+saq-custos-comTot;
  const contas=open.reduce((s,a)=>s+a.patr,0);
  const banca=contas+caixa,investido=aportes-retiradas;
  const emJogo=open.reduce((s,a)=>s+a.emJogo,0);
  const plAp=al.filter(allocDone).reduce((s,a)=>s+allocPL(a),0);
  return{cid,acc:A,evs,com,aportes:R2(aportes),retiradas:R2(retiradas),custos:R2(custos),caixa:R2(caixa),contas:R2(contas),banca:R2(banca),investido:R2(investido),
    resultado:R2(banca-investido),emJogo:R2(emJogo),saldoContas:R2(contas-emJogo),plApostas:R2(plAp),lucroReal:R2(lucroReal),perdas:R2(perdas),recup:R2(recup),
    carry:R2(carry),comTot:R2(comTot),cliPart:R2(cliPart)}}
/* valor sugerido por aposta: simples = 1,5% da banca × unidades; sistema = 1% da banca × nº de apostas × unidades */
function stakeFor(banca,units,kind,n,S){const pct=kind==='system'?(nnum(S.unitSys)||1)*(nnum(n)||1):(nnum(S.unitSimple)||1.5);return Math.max(0,Math.round(banca*pct/100*nnum(units)))}
