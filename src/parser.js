const SPORTS=['Futebol','CS2','Dota 2','LoL','Valorant','Outros'];
const FP=['Over {m}','Under {m}','Handicap {m}','Over {m} time','Under {m} time'];
const EP=['Over {m}','Under {m}','Player duels'];
const SERIE=['Vencedor da série','Handicap de mapas','Over mapas','Under mapas','Placar exato'];
const MOBA=['Vencedor do mapa','Over kills do mapa','Under kills do mapa','Handicap de kills','Over duração','Under duração','First blood'];
const FPS_T=[['Kills do time',['Handicap de kills','Over kills time','Under kills time'],'T'],['Rounds',['Handicap de rounds','Over rounds','Under rounds','Pistol round'],'T'],['Mapas',['Vencedor da série','Vencedor do mapa','Handicap de mapas','Over mapas','Under mapas','Placar exato'],'T']];
const mk=(ns,p,a='J')=>ns.map(m=>[m,p,a]);
const RAW={
  'Futebol':[...mk(['Chutes','Chutes no gol','Faltas','Faltas sofridas','Desarmes','Passes'],FP),['Cartões',['Recebe cartão','Over cartões','Under cartões','Handicap cartões','Over cartões time','Under cartões time'],'J'],...mk(['Escanteios','Impedimentos'],FP,'T'),['Gols',['Over gols','Under gols','Ambas marcam','Handicap asiático','Over gols time','Under gols time'],'T'],['Jogador marca',['Marca a qualquer momento','Marca o 1º gol','Dá assistência','Marca ou dá assistência'],'J'],['Resultado',['1X2','Dupla chance','Empate anula','Handicap asiático'],'T']],
  'CS2':[...mk(['Kills','Headshots','Assists','Mortes','First kills','AWP kills'],EP),...FPS_T],
  'Valorant':[...mk(['Kills','Assists','Mortes','First bloods'],EP),...FPS_T],
  'Dota 2':[...mk(['Kills','Mortes','Assists','Last hits','GPM'],EP),['Mapa',[...MOBA,'Primeiro Roshan','Primeira torre'],'T'],['Série',SERIE,'T']],
  'LoL':[...mk(['Kills','Mortes','Assists','CS (farm)'],EP),['Mapa',[...MOBA,'Over dragões','Under dragões','Over barões','Under barões','Over torres','Under torres'],'T'],['Série',SERIE,'T']],
  'Outros':[]};
const CAT={};for(const s in RAW)CAT[s]=RAW[s].map(([m,p,a])=>({m,a,l:p.map(x=>x.replace('{m}',m.toLowerCase()))}));
const ESP=['CS2','Dota 2','LoL','Valorant'];
const PER={Futebol:['Jogo todo','1º tempo','2º tempo']},PER_E=['Mapa 1','Mapa 2','Mapa 3','Mapas 1-2','Mapas 1-3','Série'];
const fixSub=s=>/^comparativa|^player duel/i.test(s||'')?'Player duels':(s||'');
const dirOf=s=>/comparativa|player duel/i.test(s)?'Comparativa':/^over/i.test(s)?'Over':/^under/i.test(s)?'Under':/handicap/i.test(s)?'Handicap':/^ml\b/i.test(s)?'ML':/vencedor|1x2|dupla|empate anula/i.test(s)?'Vencedor':s?'Outro':'';
const alvoOf=b=>{if(/\btime\b/i.test(b.sub||''))return'Time/jogo';const m=CAT[b.sport]?.find(x=>x.m===b.market);return m?(m.a==='J'?'Jogador':'Time/jogo'):'—'};
const nz=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const fmtN=v=>String(v).replace('.',',');
const label=b=>{if(b.opp&&/comparativa|player duel/i.test(b.sub||'')){const v=num(b.line);return(b.player||'?')+(v?' '+(v>0?'+':'')+fmtN(b.line):'')+(v?' x ':' > ')+b.opp+(b.maps?' · '+b.maps:'')}
  const l=b.line!==''&&b.line!=null?' '+(num(b.line)>0&&/handicap/i.test(b.sub||'')?'+':'')+fmtN(b.line):'';
  return(b.player||b.event||'?')+(b.opp?' x '+b.opp:'')+' · '+(b.sub||b.market||'?')+l+(b.maps?' ('+b.maps+')':'')};
const SYN={'Chutes no gol':/chutes?\s+(?:no|ao|a)\s+gol|finaliza\w*\s+(?:no|ao)\s+gol|\bsot\b/i,'Chutes':/\bchutes?\b|finaliza\w*/i,'Faltas sofridas':/faltas?\s+sofridas?/i,'Faltas':/\bfaltas?(?:\s+cometidas)?\b/i,'Desarmes':/\bdesarmes?\b|\btackles?\b/i,'Passes':/\bpasses?\b/i,'Cartões':/cart[aã]o|cart[oõ]es|amarelos?/i,'Escanteios':/escanteios?|\bcantos?\b|\bcorners?\b/i,'Impedimentos':/impedimentos?/i,'Gols':/\bgols?\b|ambas marcam/i,'Jogador marca':/\bmarca\b|anytime/i,'Resultado':/\b1x2\b|dupla chance|empate anula/i,
  'Kills do time':/kills?\s+(?:do\s+)?time\b|handicap\s+de\s+kills/i,'First kills':/first\s*kills?|\bfk\b|\bentry\b/i,'First bloods':/first\s*bloods?|\bfb\b/i,'AWP kills':/\bawp\b/i,'Headshots':/\bhs\b|headshots?/i,'Kills':/\bkills?\b|\babates?\b/i,'Assists':/\bassist\w*/i,'Mortes':/\bmortes?\b|\bdeaths?\b/i,'Last hits':/last\s*hits?|\blh\b/i,'GPM':/\bgpm\b/i,'CS (farm)':/\bfarm\b/i,'Rounds':/\brounds?\b|\bpistol\b/i,'Mapas':/\bmapas?\b|vencedor|placar/i,'Série':/s[ée]rie|vencedor|placar/i,'Mapa':/dura[cç][aã]o|first blood|roshan|torres?\b|drag[oõ]|bar[aã]o|bar[oõ]es/i};
const PRI=['Chutes no gol','Faltas sofridas','Kills do time','First kills','First bloods','AWP kills','Headshots','Mapa'];
const FUT=/\bchutes?\b|finaliza|\bfaltas?\b|escanteio|\bcantos?\b|cart[aã]o|cart[oõ]es|impedimento|desarmes?|\bgols?\b|ambas marcam|\b1x2\b/i;
const VS=/\s+(?:x|vs\.?|versus)\s+|\s*>\s*/i;
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function sportFromHist(lo){const m={};for(const b of bets)for(const n of[b.player,b.opp])if(n&&n.length>2)m[n.toLowerCase()]=b.sport;
  for(const n in m)if(new RegExp('(^|[^\\w])'+reEsc(n)+'($|[^\\w])').test(lo))return m[n];return''}
function pickSub(sport,market,dir,team,hasLine,maps){const L=((CAT[sport]||[]).find(x=>x.m===market)||{l:[]}).l;
  if(dir==='Comparativa')return'Player duels';
  if(dir==='ML'){if(market==='Mapas'||market==='Série')return/^mapa \d/i.test(maps)?'Vencedor do mapa':'Vencedor da série';return L.find(l=>/^ml\b/i.test(l))||('ML '+market.toLowerCase()).trim()}
  if(!dir)return'';return L.find(l=>dirOf(l)===dir&&/\btime\b/i.test(l)===team)||L.find(l=>dirOf(l)===dir)||(dir+' '+market.toLowerCase()).trim()}
const TIME_RE=/(?:^|\s)([01]?\d|2[0-3])(?::([0-5]\d)|h([0-5]\d)?)(?=\s|$)/i;
function parseLine(t,ctx={}){const b=blank(),lo=t.toLowerCase();let r=' '+t+' ',dir='',gotDate=false,gotBook=false;
  const take=re=>{const m=r.match(re);if(m)r=r.replace(m[0],' ');return m};
  let m=take(/\(([^)]*)\)/);if(m)b.note=m[1].trim();
  m=take(/@\s*(\d+(?:[.,]\d+)?)/)||take(/\bodds?\s*(\d+(?:[.,]\d+)?)/i);if(m)b.odds=num(m[1]);
  m=take(/(\d+(?:[.,]\d+)?)\s*u(?:nid\w*)?\b/i);if(m)b.stake=num(m[1]);
  m=take(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);if(m){const y=m[3]?(m[3].length===2?'20'+m[3]:m[3]):today().slice(0,4);b.date=`${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;gotDate=true}
  if(take(/(?:^|\s)amanh[ãa](?=\s|$)/i)){b.date=addDays(today(),1);gotDate=true}else if(take(/\bhoje\b/i))gotDate=true;
  m=take(TIME_RE);if(m)b.time=m[1].padStart(2,'0')+':'+(m[2]||m[3]||'00');
  for(const bk of S.books)if(new RegExp('(^|[^\\w])'+reEsc(bk.toLowerCase())+'($|[^\\w])').test(lo)){b.book=bk;r=r.replace(new RegExp(reEsc(bk),'i'),' ');gotBook=true;break}
  if(take(/\b(?:valorant|valo|vct)\b/i))b.sport='Valorant';else if(take(/\bdota\s*2?\b/i))b.sport='Dota 2';else if(take(/\blol\b|league of legends/i))b.sport='LoL';else if(take(/\bcs\s*2?\b|\bcsgo\b/i))b.sport='CS2';
  else if(take(/\bfutebol\b/i)||FUT.test(r))b.sport='Futebol';else{const h=ctx.sport||sportFromHist(lo+' '+(ctx.event||'').toLowerCase());const espKw=/\bkills?\b|\bmapas?\b|\bmap\s*\d|\brounds?\b|headshots?|\bhs\b|\bawp\b|first\s*(?:kills?|bloods?)|\bassists?\b|\bmortes?\b|\bdeaths?\b/i.test(r);b.sport=h||((r.split(VS).length===2||espKw)&&!ESP.includes(defSport())?'CS2':defSport())}
  const esp=ESP.includes(b.sport);
  if(esp){m=take(/\b(?:mapas?|m)\s*(\d)\s*[-–a]\s*(\d)\b/i);if(m)b.maps=`Mapas ${m[1]}-${m[2]}`;else{m=take(/\b(?:mapa|m)\s*(\d)\b/i);if(m)b.maps=`Mapa ${m[1]}`;else if(take(/\bs[ée]rie\s+(?:toda|inteira)\b/i))b.maps='Série'}}
  else if(b.sport==='Futebol'){if(take(/\b1\s*[º°o]?\s*t(?:empo)?\b|primeiro tempo|\bht\b/i))b.maps='1º tempo';else if(take(/\b2\s*[º°o]?\s*t(?:empo)?\b|segundo tempo/i))b.maps='2º tempo'}
  if(take(/✅|✔\uFE0F?|\bgreen\b/i))b.result='win';else if(take(/❌|✖\uFE0F?|\bred\b/i))b.result='loss';else if(take(/\b(?:void|devolvida|reembolso)\b/i))b.result='void';
  m=take(/\b(?:over|mais\s+de)\s*(\d+(?:[.,]\d+)?)/i)||take(/\bo\s?(\d+[.,]5)\b/i);if(m){dir='Over';b.line=num(m[1])}
  else{m=take(/\b(?:under|menos\s+de)\s*(\d+(?:[.,]\d+)?)/i)||take(/\bu\s?(\d+[.,]5)\b/i);if(m){dir='Under';b.line=num(m[1])}
  else{m=take(/\b(?:hc|handicap|ah)\s*([+-]?\d+(?:[.,]\d+)?)/i);if(m){dir='Handicap';b.line=num(m[1])}else if(take(/\bml\b/i))dir='ML'}}
  const ms=(CAT[b.sport]||[]).map(x=>x.m).sort((a,c)=>PRI.includes(c)-PRI.includes(a));
  for(const mm of ms){const re=SYN[mm];if(re&&re.test(r)){b.market=mm;r=r.replace(re,' ');break}}
  const team=!!take(/\b(?:do\s+|da\s+)?time\b/i);
  const vs=r.split(VS);
  if(esp&&vs.length===2){dir='Comparativa';m=vs[1].match(/([+-]\d+(?:[.,]\d+)?)/)||vs[0].match(/([+-]\d+(?:[.,]\d+)?)/);
    if(m&&b.line==='')b.line=num(m[1]);if(b.line==='')b.line=0;vs[0]=vs[0].replace(/[+-]\d+(?:[.,]\d+)?/,' ');vs[1]=vs[1].replace(/[+-]\d+(?:[.,]\d+)?/,' ');
    b.player=vs[0].replace(/\s+/g,' ').trim();b.opp=vs[1].replace(/\s+/g,' ').trim()}
  else if(vs.length===2)b.event=vs.map(x=>x.replace(/\s+/g,' ').trim()).join(' x ');
  else{if(!dir){m=r.match(/(?:^|\s)([+-]\d+(?:[.,]\d+)?)(?=\s|$)/);if(m){dir='Handicap';b.line=num(m[1]);r=r.replace(m[1],' ')}}b.player=r.replace(/\s+/g,' ').trim()}
  if(!b.market&&esp&&dir==='ML')b.market='Mapas';
  if(!b.market&&esp&&dir&&dir!=='Handicap')b.market='Kills';
  b.sub=pickSub(b.sport,b.market,dir,team,b.line!==''&&!(dir==='Comparativa'&&num(b.line)===0),b.maps);
  if(!b.time&&ctx.time)b.time=ctx.time;if(!gotDate&&ctx.date)b.date=ctx.date;if(!b.event&&ctx.event)b.event=ctx.event;if(!gotBook&&ctx.book)b.book=ctx.book;
  return norm(b)}
function parseBlock(text){const out=[],ctx={};
  for(const raw of text.split('\n')){const t=raw.replace(/[\u2060\u200b\u00a0]/g,' ').replace(/^\s*[-•*–·]+\s*/,'').trim();if(!t)continue;
    const isBet=/@\s*\d|\bodds?\s*\d|\d[.,]\d|\d\s*u\b|✅|❌|\b(over|under|hc|handicap|ml)\b|>/i.test(t);
    if(!isBet){let m;
      if(m=t.match(/^([01]?\d|2[0-3])(?::([0-5]\d)|h([0-5]\d)?)h?$/i)){ctx.time=m[1].padStart(2,'0')+':'+(m[2]||m[3]||'00');continue}
      if(/^hoje$/i.test(t)){ctx.date=today();continue}if(/^amanh[ãa]$/i.test(t)){ctx.date=addDays(today(),1);continue}
      if(m=t.match(/^(\d{1,2})\/(\d{1,2})$/)){ctx.date=`${today().slice(0,4)}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;continue}
      if(m=t.match(/^([\w .-]{2,24}):$/)){const k=S.books.find(x=>x.toLowerCase()===m[1].trim().toLowerCase());ctx.book=k||m[1].trim();continue}
      if(/\s(?:x|vs\.?|versus)\s/i.test(t)){ctx.event=t.split(/\s+(?:x|vs\.?|versus)\s+/i).map(x=>x.trim()).join(' x ');const s=sportFromHist(t.toLowerCase());if(s)ctx.sport=s;else delete ctx.sport;continue}}
    const pb=parseLine(t,ctx);if(ctx.event&&!ctx.sport&&ESP.includes(pb.sport))ctx.sport=pb.sport;/* apostas seguintes da mesma partida herdam o esporte */
    out.push({...pb,raw:t})}
  return out}
