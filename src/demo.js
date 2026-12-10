/* ================= DEMONSTRAÇÃO (?demo=admin|agent|client) ================= */
function startDemo(){const t=today(),y=addDays(t,-1),d3=addDays(t,-3),d10=addDays(t,-10),ms=(d,h='12:00')=>Date.parse(d+'T'+h);
  D.users=[{id:'raf',name:'Rafael',username:'rafael',role:'admin',active:true,agentIds:[]},{id:'far',name:'Farinha',username:'farinha',role:'admin',active:true,agentIds:[]},
    {id:'ag1',name:'João Agente',username:'joao',role:'agent',active:true,agentIds:[],phone:'81 99999-0001'},{id:'ag2',name:'Pedro Agente',username:'pedro',role:'agent',active:true,agentIds:[]},
    {id:'c1',name:'Ana Souza',username:'ana',role:'client',active:true,agentIds:['ag1'],phone:'81 98888-0001',tg:{chat:111,name:'Ana'},prefs:{}},
    {id:'c2',name:'Bruno Lima',username:'bruno',role:'client',active:true,agentIds:['ag1','ag2'],phone:'81 98888-0002'},
    {id:'c3',name:'Carla Dias',username:'carla',role:'client',active:true,agentIds:['ag2'],phone:'81 98888-0003'}];
  D.accounts=[{id:'a1',clientId:'c1',agentIds:['ag1'],house:'Bet365',status:'ativa',createdAt:ms(d10)},{id:'a2',clientId:'c1',agentIds:['ag1'],house:'Betano',status:'ativa',createdAt:ms(d10)},
    {id:'a3',clientId:'c2',agentIds:['ag1','ag2'],house:'Bet365',status:'ativa',createdAt:ms(d10)},{id:'a4',clientId:'c3',agentIds:['ag2'],house:'Bet365',status:'ativa',limited:true,createdAt:ms(d10)},
    {id:'a5',clientId:'c3',agentIds:['ag2'],house:'Superbet',status:'encerrada',closeWhy:'Bloqueada',closedAt:ms(d3,'18:00'),createdAt:ms(d10)}];
  D.accpriv=[{id:'a1',clientId:'c1',agentIds:['ag1'],owner:'Maria F.',phoneId:'p1',chipId:'k1'},{id:'a2',clientId:'c1',agentIds:['ag1'],owner:'José P.',phoneId:'p2',chipId:'k2'},{id:'a3',clientId:'c2',agentIds:['ag1','ag2'],owner:'Luiza M.',phoneId:'p1'},{id:'a4',clientId:'c3',agentIds:['ag2'],owner:'Rui T.'},{id:'a5',clientId:'c3',agentIds:['ag2'],owner:'Rui T.'}];
  D.phones=[{id:'p1',agentId:'ag1',nick:'Cel 01',model:'Moto G24',status:'Em uso'},{id:'p2',agentId:'ag1',nick:'Cel 02',model:'Galaxy A15',status:'Em uso'}];
  D.chips=[{id:'k1',agentId:'ag1',number:'81 97777-0001',carrier:'Vivo',phoneId:'p1',status:'Em uso'},{id:'k2',agentId:'ag1',number:'81 97777-0002',carrier:'Claro',phoneId:'p2',status:'Em uso'}];
  const L=(id,c,type,amount,date,accountId='',extra={})=>({id,clientId:c,agentIds:U(c).agentIds,type,amount,date,time:'10:00',accountId,by:'ag1',createdAt:ms(date),...extra});
  D.ledger=[L('l1','c1','aporte',5000,d10),L('l2','c1','deposito',3000,d10,'a1'),L('l3','c1','deposito',1500,d10,'a2'),L('l4','c1','custo',120,d10,'',{costKind:'Chip'}),
    L('l5','c2','aporte',3000,d10),L('l6','c2','deposito',3000,d10,'a3'),L('l7','c3','aporte',4000,d10),L('l8','c3','deposito',2000,d10,'a4'),L('l9','c3','deposito',2000,d10,'a5'),L('l10','c3','saque',800,d3,'a5'),
    L('l11','c1','saque',400,y,'a1',{time:'20:00'})];
  const B=(id,o)=>({id,sport:'CS2',book:'Bet365',event:'',player:'',opp:'',market:'Kills',sub:'Player duels',line:0,maps:'Mapa 1',units:1,kind:'simple',status:'on',by:'raf',log:[],...o});
  D.bets=[B('b1',{raw:'frozen > broky mapa 1',date:d3,time:'15:00',odds:1.85,result:'win',createdAt:ms(d3,'14:20'),settledAt:ms(d3,'16:10'),event:'MOUZ x FaZe'}),
    B('b2',{raw:'Luchov over 2,5 chutes',sport:'Futebol',market:'Chutes',sub:'Over chutes',line:2.5,maps:'',date:y,time:'16:00',odds:1.9,result:'loss',createdAt:ms(y,'15:00'),settledAt:ms(y,'18:00'),event:'Besiktas x Levski'}),
    B('b3',{raw:'m0NESY +3.5 x donk mapa 2',date:t,time:'17:00',odds:1.8,result:'pending',createdAt:Date.now()-3600e3,event:'G2 x Spirit'}),
    B('b4',{raw:'Champions + Major',kind:'system',sysK:3,sysN:7,odds:'',date:t,time:'13:00',result:'pending',createdAt:Date.now()-7200e3,book:'Bet365'})];
  const A=(b,c,acc,stake,odds,o={})=>({id:b+'_'+c,betId:b,clientId:c,agentIds:U(c).agentIds,accountId:acc,house:ACC(acc)?.house||'Bet365',kind:o.kind||'simple',units:1,stake,odds,line:0,result:o.result||'pending',status:'on',createdAt:o.createdAt||Date.now(),...o});
  D.allocs=[A('b1','c1','a1',75,1.85,{result:'win',settledAt:ms(d3,'16:10'),createdAt:ms(d3,'14:20')}),A('b1','c2','a3',45,1.83,{result:'win',settledAt:ms(d3,'16:10'),createdAt:ms(d3,'14:20')}),A('b1','c3','a5',60,1.85,{result:'loss',ovr:true,settledAt:ms(d3,'16:10'),createdAt:ms(d3,'14:20')}),
    A('b2','c1','a1',75,1.9,{result:'loss',settledAt:ms(y,'18:00'),createdAt:ms(y,'15:00')}),A('b2','c2','a3',45,1.9,{result:'loss',settledAt:ms(y,'18:00'),createdAt:ms(y,'15:00')}),
    A('b3','c1','a1',72,1.8),A('b3','c2','a3',44,1.78),A('b4','c1','a1',330,'',{kind:'system'}),A('b4','c2','a3',200,'',{kind:'system'})];
  D.allocs.find(a=>a.id==='b1_c3').ovr=true;D.allocs.find(a=>a.id==='b1_c3').result='loss';
  const who=QS.get('demo')||'admin';const pick={admin:'raf',agent:'ag1',client:'c1'}[who]||who;ME=D.users.find(u=>u.id===pick)||D.users[0];
  S.worker='';S.bot='mesa_demo_bot';
  $('#demobar').hidden=false;$('#demobar').innerHTML=`Demonstração — nada é salvo. Ver como: <select id="dsw">${opt(D.users.map(u=>[u.id,u.name+' ('+ROLE[u.role]+')']),ME.id)}</select>`;
  $('#dsw').onchange=e=>{ME=D.users.find(u=>u.id===e.target.value);location.hash='';afterData()};
  afterData()}
boot();
