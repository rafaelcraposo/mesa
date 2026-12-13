/* ================= DEMONSTRAÇÃO (?demo=admin|agent|client) ================= */
function startDemo(){const t=today(),y=addDays(t,-1),d3=addDays(t,-3),d10=addDays(t,-10),ms=(d,h='12:00')=>Date.parse(d+'T'+h);
  S.usdRate=5;S.houses=[{name:'1win',cur:'USD'},{name:'Thunderpick',cur:'USD'},{name:'Betgreen',cur:'BRL'}];S.book='1win';
  D.users=[{id:'raf',name:'Rafael',username:'rafael',role:'admin',active:true,agentIds:[]},{id:'far',name:'Farinha',username:'farinha',role:'admin',active:true,agentIds:[]},
    {id:'ag1',name:'João Agente',username:'joao',role:'agent',active:true,agentIds:[],phone:'81 99999-0001'},{id:'ag2',name:'Pedro Agente',username:'pedro',role:'agent',active:true,agentIds:[]},
    {id:'c1',name:'Ana Souza',username:'ana',role:'client',active:true,agentIds:['ag1'],phone:'81 98888-0001',unitUSD:10,unitBRL:50,tg:{chat:111,name:'Ana'},prefs:{}},
    {id:'c2',name:'Bruno Lima',username:'bruno',role:'client',active:true,agentIds:['ag1','ag2'],phone:'81 98888-0002',unitUSD:20,unitBRL:100},
    {id:'c3',name:'Carla Dias',username:'carla',role:'client',active:true,agentIds:['ag2'],phone:'81 98888-0003',unitUSD:10,unitBRL:50}];
  const AC=(id,house,cur,cids,o={})=>({id,house,cur,clientIds:cids,clientId:cids[0],agentIds:[...new Set(cids.flatMap(c=>U(c).agentIds))],status:'ativa',createdAt:ms(d10),...o});
  D.accounts=[AC('a1','1win','USD',['c1','c2'],{nick:'Maria'}),AC('a2','Thunderpick','USD',['c1']),AC('a3','Betgreen','BRL',['c2','c3']),AC('a4','1win','USD',['c3'],{nick:'Rui',status:'encerrada',closeWhy:'Bloqueada',closedAt:ms(d3,'18:00')})];
  D.accpriv=[{id:'a1',clientIds:['c1','c2'],agentIds:['ag1','ag2'],owner:'Maria Ferreira',cpf:'529.982.247-25',email:'maria.f@gmail.com',birth:'1990-04-12',phoneIds:['p1']},{id:'a2',clientIds:['c1'],agentIds:['ag1'],owner:'José Pereira',cpf:'111.444.777-35',email:'',birth:'1987-09-02',phoneIds:['p2']},{id:'a3',clientIds:['c2','c3'],agentIds:['ag1','ag2'],owner:'Luiza M.',phoneIds:[]},{id:'a4',clientIds:['c3'],agentIds:['ag2'],owner:'Rui T.'}];
  D.phones=[{id:'p1',agentId:'ag1',name:'Cel 01',desc:'Moto G24 preto',carrier:'Vivo',number:'81 97777-0001',active:true,lastRecharge:addDays(t,-8)},{id:'p2',agentId:'ag1',name:'Cel 02',desc:'',carrier:'Pague Menos',number:'81 97777-0002',active:true,lastRecharge:addDays(t,-33)},{id:'p3',agentId:'ag2',name:'Cel 03',desc:'Galaxy A15',carrier:'TIM',number:'81 96666-0003',active:true,lastRecharge:addDays(t,-27)},{id:'p4',agentId:'ag1',name:'Cel antigo',desc:'tela quebrada',carrier:'Claro',number:'81 95555-0004',active:false}];
  D.chips=[];
  let n=0;const L=(o)=>{const a=o.accountId?ACC(o.accountId):null;return{id:'l'+(++n),time:'10:00',by:'ag1',createdAt:ms(o.date),agentIds:a?a.agentIds:U(o.clientId).agentIds,...(a?{clientIds:a.clientIds,cur:a.cur}:{}),...o}};
  D.ledger=[L({type:'aporte',clientId:'c1',amount:5000,date:d10}),L({type:'aporte',clientId:'c2',amount:6000,date:d10}),L({type:'aporte',clientId:'c3',amount:3000,date:d10}),
    L({type:'deposito',clientId:'c1',accountId:'a1',amount:300,brl:1560,date:d10}),L({type:'deposito',clientId:'c2',accountId:'a1',amount:600,brl:3120,date:d10}),
    L({type:'deposito',clientId:'c1',accountId:'a2',amount:200,brl:1040,date:d10}),L({type:'deposito',clientId:'c2',accountId:'a3',amount:2000,brl:2000,date:d10}),L({type:'deposito',clientId:'c3',accountId:'a3',amount:1000,brl:1000,date:d10}),
    L({type:'deposito',clientId:'c3',accountId:'a4',amount:300,brl:1560,date:d10}),L({type:'saque',clientId:'c3',accountId:'a4',amount:100,brl:510,group:'g0',date:d3,time:'17:00'}),
    L({type:'perda',clientId:'c3',accountId:'a4',amount:1040,date:d3,time:'23:59',note:'Encerramento: Bloqueada'}),L({type:'custo',clientId:'c1',amount:60,date:d10,costKind:'Chip'})];
  const leg=(o)=>({date:t,time:'',sport:'CS2',ta:'',tb:'',market:'Kills',sub:'Player duels',player:'',opp:'',line:'',odds:1.85,maps:'',result:'pending',...o});
  const B=(id,o)=>({id,status:'on',by:'raf',log:[],book:'1win',cur:'USD',kind:'simple',result:'pending',createdAt:ms(o.legs[0].date,'09:00'),...o});
  D.bets=[B('b1',{legs:[leg({date:d3,time:'15:00',ta:'MOUZ',tb:'FaZe',player:'frozen',opp:'broky',line:0,maps:'Mapa 1',result:'win',name:'frozen > broky mapa 1'})],result:'win',settledAt:ms(d3,'16:10')}),
    B('b2',{book:'Betgreen',cur:'BRL',legs:[leg({date:y,time:'16:00',sport:'Futebol',ta:'Besiktas',tb:'Levski',market:'Chutes',sub:'Handicap chutes',player:'Besiktas',opp:'Levski',line:-7.5,odds:1.9,result:'loss',name:'Besiktas -7,5 chutes x Levski'})],result:'loss',settledAt:ms(y,'18:00')}),
    B('b3',{legs:[leg({time:'17:00',ta:'G2',tb:'Spirit',player:'m0NESY',opp:'donk',line:3.5,odds:1.8,maps:'Mapa 2',name:'m0NESY +3,5 x donk mapa 2'})]}),
    B('b4',{kind:'system',sysK:2,legs:[leg({time:'13:00',sport:'Futebol',ta:'Liverpool',tb:'Sunderland',market:'Chutes',sub:'Handicap chutes',player:'Liverpool',opp:'Sunderland',line:-7.5,odds:1.85,result:'win',name:'Liverpool -7,5 chutes x Sunderland'}),
      leg({time:'16:00',ta:'Navi',tb:'Liquid',player:'b1t',sub:'Over kills',line:15.5,odds:1.9,maps:'Mapa 1',name:'b1t over 15,5 kills mapa 1'}),leg({time:'20:00',sport:'Futebol',ta:'Milan',tb:'Inter',market:'Faltas',sub:'Under faltas time',player:'Milan',line:12.5,odds:1.75,name:'Milan under 12,5 faltas'})]}),
    B('b5',{kind:'multiple',legs:[leg({time:'18:00',ta:'Vitality',tb:'NIP',player:'ZywOo',opp:'r1nkle',line:-2.5,odds:1.8,maps:'Mapa 1',name:'ZywOo -2,5 x r1nkle mapa 1'}),leg({time:'19:30',sport:'Futebol',ta:'Real Madrid',tb:'Getafe',market:'Faltas',sub:'Over faltas time',player:'Getafe',line:11.5,odds:1.7,name:'Getafe over 11,5 faltas'})]})];
  for(const b of D.bets)b.odds=b.kind==='simple'?b.legs[0].odds:Math.round(b.legs.reduce((p,l)=>p*l.odds,1)*100)/100;
  const A=(b,acc,stake,o={})=>{const a=ACC(acc),bt=D.bets.find(x=>x.id===b);return{id:b+'_'+acc,betId:b,accountId:acc,clientIds:a.clientIds,agentIds:a.agentIds,house:a.house,cur:a.cur,kind:bt.kind,stake,odds:bt.odds,result:bt.kind==='simple'?bt.result:'pending',status:'on',createdAt:bt.createdAt,settledAt:bt.settledAt,...o}};
  D.allocs=[A('b1','a1',30),A('b1','a2',10),A('b2','a3',150),A('b3','a1',30,{odds:1.78}),A('b3','a2',10),A('b4','a1',60),A('b5','a1',15),A('b5','a2',5)];
  /* histórico fictício para a tela de resultados */
  {let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const pk=a=>a[Math.floor(rnd()*a.length)];
   const CS=[['FURIA','MOUZ',['yuurih','KSCERATO','molodoy'],['torzsi','Brollan','xertioN']],['Vitality','Spirit',['ZywOo','ropz','flameZ'],['donk','sh1ro','zont1x']],['Navi','FaZe',['b1t','iM','w0nderful'],['frozen','broky','rain']],['G2','Falcons',['m0NESY','NiKo','huNter-'],['kyousuke','Magisk','TeSeS']]];
   const DT=[['Team Spirit','Tundra',['Yatoro','Collapse'],['Pure','33']],['Falcons','Liquid',['skiter','ATF'],['miCKe','Boxi']]];
   const FT=[['Liverpool','Sunderland'],['Milan','Inter'],['Real Madrid','Getafe'],['Palmeiras','Santos'],['Besiktas','Levski'],['Friburgo','Mainz']];
   for(let i=0;i<140;i++){const dd=addDays(t,-1-Math.floor(rnd()*80)),r=rnd(),sp=r<.55?'CS2':r<.75?'Dota 2':'Futebol';let lg;
     if(sp==='CS2'){const m=pk(CS),pl=pk(m[2]),op=pk(m[3]),ln=pk([0,1.5,2.5,-1.5,3.5]),mp='Mapa '+(1+Math.floor(rnd()*2));lg=rnd()<.75?leg({date:dd,time:'15:00',ta:m[0],tb:m[1],player:pl,opp:op,line:ln,maps:mp}):leg({date:dd,time:'16:00',ta:m[0],tb:m[1],player:pl,sub:pk(['Over kills','Under kills']),line:pk([14.5,15.5,16.5]),maps:mp})}
     else if(sp==='Dota 2'){const m=pk(DT);lg=leg({date:dd,time:'13:00',sport:sp,ta:m[0],tb:m[1],player:pk(m[2]),opp:pk(m[3]),line:pk([0,1.5,-1.5]),maps:'Mapa 1'})}
     else{const m=pk(FT),h=rnd()<.5;lg=leg({date:dd,time:'17:00',sport:sp,ta:m[0],tb:m[1],market:pk(['Chutes','Faltas']),sub:'Handicap chutes',player:h?m[0]:m[1],opp:h?m[1]:m[0],line:pk([-3.5,-5.5,2.5,4.5])})}
     lg.odds=Math.round((1.65+rnd()*0.6)*100)/100;const res=rnd()<.56?'win':rnd()<.08?'hw':'loss';lg.result=res;
     const id='h'+i,bk=sp==='Futebol'?'Betgreen':pk(['1win','1win','Thunderpick']);const b=B(id,{book:bk,cur:bk==='Betgreen'?'BRL':'USD',legs:[lg],result:res,settledAt:ms(dd,'22:00'),odds:lg.odds});D.bets.push(b);
     if(bk==='Betgreen')D.allocs.push(A(id,'a3',150));else if(bk==='Thunderpick')D.allocs.push(A(id,'a2',10));else D.allocs.push(A(id,'a1',30))}}
  D.ledger.push(L({type:'saque',clientId:'c1',accountId:'a1',amount:200,brl:1040,group:'g1',date:y,time:'21:00'}),L({type:'saque',clientId:'c2',accountId:'a1',amount:400,brl:2080,group:'g1',date:y,time:'21:00'}));
  D.payouts=[{id:'y1',to:'raf',amount:100,date:y,note:'Pix',by:'far',createdAt:ms(y)}];
  const who=QS.get('demo')||'admin';const pick={admin:'raf',agent:'ag1',client:'c1'}[who]||who;ME=D.users.find(u=>u.id===pick)||D.users[0];
  S.worker='';S.bot='mesa_demo_bot';
  $('#demobar').hidden=false;$('#demobar').innerHTML=`Demonstração — nada é salvo. Ver como: <select id="dsw">${opt(D.users.map(u=>[u.id,u.name+' ('+ROLE[u.role]+')']),ME.id)}</select>`;
  $('#dsw').onchange=e=>{ME=D.users.find(u=>u.id===e.target.value);location.hash='';afterData()};
  afterData()}
boot();
