/* ================= CATÁLOGO: esportes → mercados → submercados =================
   Cada submercado tem um TIPO, que decide quais campos aparecem no formulário e como o nome é montado:
   duel   = jogador x jogador (texto livre)                        ex.: elige +1,5 x insani mapa 2  /  Staehr > 9ine mapa 1
   pick   = escolhe um dos times da partida; o outro vira o "contra" ex.: Liverpool -7,5 chutes x Sunderland / Furia ML x Spirit
   team   = escolhe um dos times da partida (sem contra)            ex.: Milan under 10,5 faltas
   player = nome de um jogador (texto)                              ex.: luchov over 13,5 kills mapa 1
   sum    = dois jogadores somados                                  ex.: Miero + zeal under 11,5 kills mapa 1
   game   = jogo todo, basta a partida                              ex.: Under 25,5 faltas
   free   = texto livre (submercado criado na hora)                                                                */
const ESP=['CS2','Dota 2','LoL','Valorant'];
const SPORTS_BASE=['Futebol','CS2','Dota 2','LoL','Valorant'];
const futStat=(m,w)=>({m,w,subs:[['Handicap '+w,'pick'],['Over '+w,'game'],['Under '+w,'game'],['Over '+w+' time','team'],['Under '+w+' time','team']]});
const espPlayer=(m,w)=>({m,w,subs:[['Over '+w,'player'],['Under '+w,'player'],['Duelo de '+w,'duel']]});
const CAT={
  'Futebol':[futStat('Chutes','chutes'),futStat('Chutes no gol','chutes no gol'),futStat('Faltas','faltas'),futStat('Impedimentos','impedimentos'),futStat('Escanteios','escanteios'),futStat('Cartões','cartões'),
    {m:'Resultado',w:'',subs:[['ML','pick'],['Dupla chance','pick'],['Handicap asiático','pick'],['Classificar','team'],['Ganhar nos pênaltis','team']]},
    {m:'Gols',w:'gols',subs:[['Over gols','game'],['Under gols','game'],['Over gols time','team'],['Under gols time','team'],['Ambas marcam','game']]}],
  'CS2':[{m:'Kills',w:'kills',subs:[['Player duels','duel'],['Over kills','player'],['Under kills','player'],['Over kills somados','sum'],['Under kills somados','sum']]},
    espPlayer('First kills','first kills'),espPlayer('AWP kills','awp kills'),espPlayer('Headshots','hs'),espPlayer('Assists','assists'),
    {m:'Vencedor',w:'',subs:[['ML','pick'],['Handicap de mapas','pick'],['Handicap de rounds','pick']]},
    {m:'Rounds',w:'rounds',subs:[['Over rounds','game'],['Under rounds','game']]},
    {m:'Kills do time',w:'kills',subs:[['Over kills time','team'],['Under kills time','team'],['Handicap de kills','pick']]}],
  'Dota 2':[{m:'Kills',w:'kills',subs:[['Player duels','duel'],['Over kills','player'],['Under kills','player'],['Over kills somados','sum'],['Under kills somados','sum']]},
    {m:'Kills do mapa',w:'kills',subs:[['Over kills do mapa','game'],['Under kills do mapa','game'],['Over kills time','team'],['Under kills time','team'],['Handicap de kills','pick']]},
    {m:'Vencedor',w:'',subs:[['ML','pick'],['Handicap de mapas','pick']]},
    {m:'Duração',w:'min',subs:[['Over duração','game'],['Under duração','game']]},
    {m:'First blood',w:'first blood',subs:[['First blood time','team']]}]};
CAT['LoL']=CAT['Dota 2'];
CAT['Valorant']=[CAT['CS2'][0],espPlayer('First kills','first kills'),espPlayer('Headshots','hs'),CAT['CS2'][5],CAT['CS2'][6]];
/* adições do admin ficam em S.custom = {sports:[], markets:{esporte:[mercado]}, subs:{'esporte|mercado':[[sub,tipo]]}} */
const CU=()=>S.custom||{sports:[],markets:{},subs:{}};
const sportsList=()=>[...new Set([...SPORTS_BASE,...(CU().sports||[])])];
const marketsOf=sp=>[...new Set([...(CAT[sp]||[]).map(x=>x.m),...((CU().markets||{})[sp]||[])])];
const mkInfo=(sp,m)=>(CAT[sp]||[]).find(x=>x.m===m);
function subsOf(sp,m){const base=(mkInfo(sp,m)?.subs)||[];const add=((CU().subs||{})[sp+'|'+m]||[]).map(x=>Array.isArray(x)?x:[x.n,x.t]);const seen=new Set();return[...base,...add].filter(([s])=>!seen.has(s)&&seen.add(s))}
function subType(sp,m,s){const f=subsOf(sp,m).find(x=>x[0]===s);if(f)return f[1];
  const l=(s||'').toLowerCase();if(/somad/.test(l))return'sum';if(/duel|comparativ/.test(l))return ESP.includes(sp)?'duel':'pick';
  if(/handicap|^ml\b/.test(l))return'pick';if(/ time\b/.test(l))return'team';if(/^(over|under)/.test(l))return ESP.includes(sp)?'player':'game';return'free'}
/* palavra do mercado usada no nome (kills, faltas…) */
function mkWord(sp,m){const i=mkInfo(sp,m);if(i)return i.w;return(m||'').toLowerCase()}
const decBR=v=>{if(v===''||v==null)return'';const n=num(v);return String(n).replace('.',',')};
const sgnL=v=>{const n=num(v);return(n>0?'+':'')+decBR(n)};
const mapTxt=l=>l.maps?' '+l.maps.toLowerCase():'';
/* nome no padrão do Rafael (sem casa, odd ou unidade) */
function legName(l){if(!l)return'';if(l.name&&l.manualName)return l.name;
  if(l.bb&&Array.isArray(l.parts))return l.parts.map(p=>legName({...l,...p,bb:false,parts:null,name:'',manualName:false})).join(' + ');
  const t=subType(l.sport,l.market,l.sub),w=mkWord(l.sport,l.market),s=(l.sub||'').toLowerCase(),ln=l.line!==''&&l.line!=null,dir=/^under/.test(s)?'under':/^over/.test(s)?'over':'';
  const p=l.player||'',o=l.opp||'';
  if(t==='duel'){const wd=/first|awp|hs|assist/.test(w)?' '+w:'';return(!ln||num(l.line)===0?`${p} > ${o}`:`${p} ${sgnL(l.line)} x ${o}`)+wd+mapTxt(l)}
  if(t==='sum')return`${p} + ${o} ${dir} ${decBR(l.line)} ${w}`.replace(/\s+/g,' ').trim()+mapTxt(l);
  if(t==='player')return`${p} ${dir} ${decBR(l.line)} ${w}`.replace(/\s+/g,' ').trim()+mapTxt(l);
  if(t==='pick'){if(/^ml\b/.test(s))return ESP.includes(l.sport)?`${p} ML x ${o}${mapTxt(l)}`:`${p} ML${w?' '+w:''}`;
    if(/dupla/.test(s))return`${p} ou empate`;
    return`${p} ${ln?sgnL(l.line)+' ':''}${w||''}`.replace(/\s+/g,' ').trim()+mapTxt(l)}
  if(t==='team'){if(/classificar/.test(s))return`${p} classifica`;if(/pênaltis|penaltis/.test(s))return`${p} ganhar nos pênaltis`;
    return`${p} ${dir} ${decBR(l.line)} ${w}`.replace(/\s+/g,' ').trim()+mapTxt(l)}
  if(t==='game'){if(/ambas/.test(s))return'Ambas marcam';const d=dir?dir[0].toUpperCase()+dir.slice(1):'';return`${d} ${decBR(l.line)} ${w}`.replace(/\s+/g,' ').trim()+mapTxt(l)}
  return`${p?p+' ':''}${l.sub||l.market||''}${ln?' '+decBR(l.line):''}${o?' x '+o:''}`.trim()+mapTxt(l)}
const nz=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const SPORTS=SPORTS_BASE;
