/* ===== times por campeonato (temporada 2026/27 na Europa, 2027 no Brasil) =====
   cada linha: nome oficial | apelidos e grafias comuns (sem acento, minúsculas não importam) */
const TEAMS_BY_LEAGUE={
'Premier League':`Arsenal|gunners|ars
Aston Villa|villa|a villa|avl
Bournemouth|afc bournemouth|bournemouth afc|cherries
Brentford|bees
Brighton|brighton hove albion|brighton & hove albion|brighton and hove|seagulls|bha
Chelsea|blues|che
Coventry City|coventry
Crystal Palace|palace|c palace|cpfc
Everton|toffees|eve
Fulham|ful
Hull City|hull
Ipswich Town|ipswich
Leeds United|leeds|leeds utd
Liverpool|lfc|reds|liv
Manchester City|man city|mancity|city|mcfc|man c
Manchester United|man united|man utd|manchester utd|man u|manutd|mufc|united
Newcastle|newcastle united|newcastle utd|magpies|nufc
Nottingham Forest|forest|nottm forest|nott forest|nottingham
Sunderland|black cats|safc
Tottenham|tottenham hotspur|spurs|tottenhan|tot`,
'La Liga':`Alavés|deportivo alaves|alaves
Athletic Bilbao|athletic club|athletic|bilbao
Atlético Madrid|atletico de madrid|atl madrid|atleti|atletico madri|atl madri
Barcelona|barca|fc barcelona|barcelone|barsa
Celta Vigo|celta|celta de vigo|rc celta
Deportivo La Coruña|deportivo|depor|deportivo coruna|la coruna|coruna
Elche|elche cf
Espanyol|rcd espanyol|espanol
Getafe|getafe cf
Levante|levante ud
Málaga|malaga cf|malaga
Osasuna|ca osasuna
Racing Santander|racing|real racing club|racing de santander
Rayo Vallecano|rayo|vallecano
Real Betis|betis
Real Madrid|madrid|real madri|r madrid|realmadrid
Real Sociedad|sociedad|la real|real sociedade
Sevilla|sevilha|sevilla fc
Valencia|valencia cf|valência
Villarreal|villareal|vila real|submarino amarelo`,
'Calcio':`Atalanta|dea
Bologna|bolonha
Cagliari
Como|como 1907
Fiorentina|viola
Frosinone
Genoa
Inter Milan|inter|internazionale|inter de milao|inter milao|fc internazionale
Juventus|juve|juventus turin
Lazio|ss lazio
Lecce|us lecce
Milan|ac milan|milan ac|a c milan
Monza|ac monza
Napoli|napoles|ssc napoli
Parma
Roma|as roma
Sassuolo
Torino|toro
Udinese
Venezia|veneza`,
'Bundesliga':`Augsburg|fc augsburg
Bayer Leverkusen|leverkusen|bayer 04|bayer
Bayern Munich|bayern|bayern munchen|bayern de munique|fc bayern|bayern munique
Borussia Dortmund|dortmund|bvb|borussia d
Borussia Mönchengladbach|gladbach|monchengladbach|mgladbach|borussia m|m gladbach
Eintracht Frankfurt|frankfurt|eintracht
Elversberg|sv elversberg
Freiburg|sc freiburg
Hamburger SV|hamburg|hsv|hamburgo
Hoffenheim|tsg hoffenheim|tsg
Köln|koln|fc koln|cologne|colonia|1 fc koln
Mainz|mainz 05|fsv mainz
Paderborn|sc paderborn
RB Leipzig|leipzig|rasenballsport leipzig
Schalke 04|schalke
Stuttgart|vfb stuttgart
Union Berlin|union|fc union berlin
Werder Bremen|werder|bremen`,
'Ligue 1':`Angers|sco angers
Auxerre|aj auxerre
Brest|stade brestois
Le Havre|havre
Le Mans|le mans fc
Lens|rc lens
Lille|losc|lille osc
Lorient|fc lorient
Lyon|olympique lyonnais|ol|lyonnais
Marseille|olympique de marseille|om|marselha
Monaco|as monaco
Nice|ogc nice
Paris FC|paris fc
Paris Saint-Germain|psg|paris sg|paris saint germain
Rennes|stade rennais
Strasbourg|rc strasbourg|estrasburgo
Toulouse|tfc
Troyes|estac troyes`,
'Primeira Liga':`Alverca|fc alverca
Arouca|fc arouca
Académico de Viseu|academico viseu|viseu|academico
Benfica|sl benfica|slb
Braga|sc braga|sporting braga
Casa Pia
Estoril|estoril praia
Estrela da Amadora|estrela amadora|amadora|estrela
Famalicão|famalicao|fc famalicao
Gil Vicente
Marítimo|maritimo
Moreirense
Nacional|cd nacional|nacional madeira
Porto|fc porto|fcp
Rio Ave
Santa Clara
Sporting CP|sporting|sporting lisboa|sporting lisbon|scp
Vitória de Guimarães|vitoria guimaraes|vitoria sc|guimaraes`,
'Brasileirão - Série A':`Athletico-PR|athletico|athletico paranaense|atletico pr|atletico paranaense|cap|furacao
Atlético-MG|atletico mg|atletico mineiro|galo|cam|atl mg
Bahia|ec bahia|bahea
Bragantino|red bull bragantino|rb bragantino|braga sp|massa bruta
Corinthians|timao|sc corinthians|curintia|corintians
Coritiba|coxa
Cruzeiro|raposa
Flamengo|mengao|fla|flamengo rj|cr flamengo
Fluminense|flu|fluzao
Fortaleza|fortaleza ec|leao do pici
Grêmio|gremio|tricolor gaucho
Juventude|ec juventude
Mirassol
Novorizontino|gremio novorizontino
Palmeiras|verdao|porco|se palmeiras
Santos|peixe|santos fc
São Paulo|sao paulo|spfc|sp
Vasco|vasco da gama|vascao
Vila Nova|vila nova go|tigrao
Vitória|vitoria|ec vitoria|vitoria ba`,
'Brasileirão - Série B':`Athletic Club MG|athletic mg|athletic sao joao del rei
Atlético-GO|atletico go|atletico goianiense|dragao
Botafogo|botafogo rj|fogao|bfr
Botafogo-SP|botafogo sp|botafogo ribeirao
Ceará|ceara|vozao
Chapecoense|chape
CRB
Criciúma|criciuma
Cuiabá|cuiaba
Ferroviária|ferroviaria|ferrinha
Goiás|goias
Internacional|inter rs|inter porto alegre|colorado|sc internacional|internacional rs
Inter de Limeira|inter limeira
Maringá|maringa
Náutico|nautico|timbu
Operário-PR|operario|operario pr|operario ferroviario
Remo|clube do remo
Santa Cruz|santa|cobra coral
São Bernardo|sao bernardo|sao bernardo fc
Sport|sport recife|leao da ilha`,
'Campeonato Argentino':`Argentinos Juniors|argentinos|argentinos jrs
Atlético Tucumán|atletico tucuman|decano
Banfield
Barracas Central|barracas
Belgrano|belgrano cordoba|pirata
Boca Juniors|boca|boca jrs|xeneize
Central Córdoba|central cordoba|central cordoba sde
Defensa y Justicia|defensa|defensa justicia|halcon
Deportivo Riestra|riestra
Estudiantes La Plata|estudiantes|estudiantes lp|pincha
Gimnasia La Plata|gimnasia lp|gimnasia la plata|lobo
Gimnasia Mendoza|gimnasia mendoza
Godoy Cruz|godoy cruz|tomba
Huracán|huracan|globo
Independiente|rojo|independiente avellaneda
Independiente Rivadavia|independiente rivadavia|lepra mendoza
Instituto|instituto cordoba
Lanús|lanus|granate
Newell's Old Boys|newells|newell s|newells old boys
Platense
Racing Club|racing|racing avellaneda|racing club avellaneda
River Plate|river|millonarios arg
Rosario Central|central|rosario
San Lorenzo|ciclon|san lorenzo de almagro
Sarmiento|sarmiento junin
Talleres|talleres cordoba
Tigre
Unión|union santa fe|union sf
Vélez Sarsfield|velez|velez sarsfield|fortin`,
'Champions League':`Paris Saint-Germain
Aston Villa
Arsenal
Manchester City
Manchester United
Liverpool
Inter Milan
Napoli
Roma
Como
Barcelona
Real Madrid
Villarreal
Atlético Madrid
Real Betis
Bayern Munich
Borussia Dortmund
RB Leipzig
Stuttgart
Lens
Lille
PSV|psv eindhoven
Feyenoord
Porto
Sporting CP
Club Brugge|brugge|bruges
Slavia Prague|slavia praha|slavia praga|slavia
Galatasaray|gala
Shakhtar Donetsk|shakhtar|shaktar
AEK Athens|aek|aek atenas
LASK|lask linz
Viking
Slovan Bratislava|slovan
Sabah|sabah fk
Fenerbahçe|fenerbahce|fener
Bodø/Glimt|bodo glimt|bodo|glimt`,
'Europa League':`Juventus
Bayer Leverkusen
Benfica
Beşiktaş|besiktas
Bournemouth
Omonia|omonia nicosia
Ferencváros|ferencvaros
Lyon
Sunderland
Olympiacos|olympiakos|olympiacos piraeus
Sparta Prague|sparta praha|sparta praga|sparta
Union Saint-Gilloise|union sg|usg|union st gilloise
Rennes
Dinamo Zagreb|dinamo zagreb|dynamo zagreb
Crystal Palace
Milan
Jagiellonia|jagiellonia bialystok
OFI|ofi creta|ofi crete
Torreense
AZ|az alkmaar|alkmaar
Salzburg|red bull salzburg|rb salzburg
Lillestrøm|lillestrom
Real Sociedad
Hapoel Be'er Sheva|hapoel beer sheva|beer sheva
Levski Sofia|levski
Sturm Graz|sturm
NEC|nec nijmegen|nijmegen
Anderlecht
Celta Vigo
Hoffenheim
Marseille
Viktoria Plzeň|viktoria plzen|plzen
Ararat-Armenia|ararat armenia
Celtic
Celje|nk celje
Lech Poznań|lech poznan|lech`,
'Conference League':`Monaco
Sint-Truiden|sint truiden|stvv
Trabzonspor|trabzon
Freiburg
Brighton
Atalanta
Lugano
Universitatea Craiova|craiova
Brann
Ajax
Panathinaikos
Twente
Nordsjælland|nordsjaelland
AGF|aarhus
Copenhagen|fc copenhagen|kobenhavn|fc kobenhavn
Red Star Belgrade|estrela vermelha|crvena zvezda|red star
Egnatia
Gent|kaa gent|ghent
Braga
Mjällby|mjallby|mjallby aif
Midtjylland
Hajduk Split|hajduk
Jablonec
Kairat|kairat almaty
Getafe
CSKA Sofia
Iberia 1999|iberia
Hearts|heart of midlothian
Pafos
Borac Banja Luka|borac
Thun|fc thun
Inter Escaldes|inter club d escaldes|inter d escaldes
Riga|riga fc
Lincoln Red Imps|lincoln
Kauno Žalgiris|kauno zalgiris
KuPS|kuopio`};
const DOMESTIC=['Premier League','La Liga','Calcio','Bundesliga','Ligue 1','Primeira Liga','Brasileirão - Série A','Brasileirão - Série B','Campeonato Argentino'];
const UEFA_COMPS=['Champions League','Europa League','Conference League'];

/* clubes brasileiros fora das Séries A e B (para estaduais e Copa do Brasil), por estado; e o estado dos times das Séries A e B */
const BR_UF={'Athletico-PR':'PR','Atlético-MG':'MG','Bahia':'BA','Bragantino':'SP','Corinthians':'SP','Coritiba':'PR','Cruzeiro':'MG','Flamengo':'RJ','Fluminense':'RJ','Fortaleza':'CE','Grêmio':'RS','Juventude':'RS','Mirassol':'SP','Novorizontino':'SP','Palmeiras':'SP','Santos':'SP','São Paulo':'SP','Vasco':'RJ','Vila Nova':'GO','Vitória':'BA',
 'Athletic Club MG':'MG','Atlético-GO':'GO','Botafogo':'RJ','Botafogo-SP':'SP','Ceará':'CE','Chapecoense':'SC','CRB':'AL','Criciúma':'SC','Cuiabá':'MT','Ferroviária':'SP','Goiás':'GO','Internacional':'RS','Inter de Limeira':'SP','Maringá':'PR','Náutico':'PE','Operário-PR':'PR','Remo':'PA','Santa Cruz':'PE','São Bernardo':'SP','Sport':'PE'};
const BR_OTHERS={RJ:`Volta Redonda|voltaco
Madureira
Bangu
Nova Iguaçu|nova iguacu
Portuguesa-RJ|portuguesa rj|portuguesa carioca
Boavista-RJ|boavista rj|boavista saquarema
Sampaio Corrêa-RJ|sampaio correa rj|sampaio rj
Maricá|marica
Macaé|macae
Audax Rio|audax rj
Americano|americano rj
Friburguense`,SP:`Ponte Preta|ponte
Guarani|bugre
Portuguesa|lusa|portuguesa sp
Ituano
Água Santa|agua santa
Velo Clube|velo
Noroeste
Capivariano
Primavera|primavera sp
XV de Piracicaba|xv piracicaba
São Bento|sao bento
Santo André|santo andre
Oeste
Juventus-SP|juventus sp|juventus da mooca
Monte Azul
Red Bull Bragantino B`,MG:`América-MG|america mg|america mineiro|coelho
Tombense
URT
Pouso Alegre
Uberlândia|uberlandia
Democrata-GV|democrata gv|democrata
Betim
Caldense
Ipatinga
Itabirito
Athletic-MG`,RS:`Caxias
Ypiranga|ypiranga rs
São José-RS|sao jose rs|zequinha
Brasil de Pelotas|brasil pelotas|xavante
Novo Hamburgo
Avenida
Guarany de Bagé|guarany bage
São Luiz|sao luiz
Monsoon
Pelotas`,PR:`Londrina
Cascavel|fc cascavel
Paraná Clube|parana clube|parana
Azuriz
Cianorte
Andraus
Rio Branco-PR|rio branco pr
Operário Ferroviário B`,PE:`Retrô|retro
Central|central pe
Maguary
Afogados
Decisão|decisao
Petrolina
Salgueiro`,BA:`Juazeirense
Jacuipense
Atlético de Alagoinhas|atletico alagoinhas
Barcelona de Ilhéus|barcelona ilheus
Bahia de Feira|bahia feira
Jequié|jequie
Porto-BA|porto ba
Itabuna`,CE:`Ferroviário|ferroviario
Floresta
Iguatu
Maracanã|maracana ce
Caucaia
Horizonte
Atlético Cearense|atletico cearense`,GO:`Aparecidense
Anápolis|anapolis
CRAC
Goiânia|goiania
Inhumas
Goiatuba
Jataiense`,SC:`Avaí|avai
Figueirense|figueira
Brusque
Joinville|jec
Barra|barra sc
Marcílio Dias|marcilio dias
Concórdia|concordia
Hercílio Luz|hercilio luz`,PA:`Paysandu|papao
Tuna Luso|tuna
Águia de Marabá|aguia maraba
Castanhal
Bragantino-PA|bragantino pa
Cametá|cameta`,AL:`CSA
ASA
CSE
Murici`,MT:`Mixto
União Rondonópolis|uniao rondonopolis
Luverdense
Primavera-MT`,PB:`Botafogo-PB|botafogo pb|belo
Treze
Campinense
Sousa`,RN:`ABC
América-RN|america rn
Potiguar`,MA:`Sampaio Corrêa|sampaio correa|sampaio
Moto Club
Maranhão|maranhao`,PI:`River-PI|river pi
Fluminense-PI|fluminense pi
Altos`,AM:`Amazonas|amazonas fc
Manaus
Nacional-AM|nacional am`,SE:`Confiança|confianca
Sergipe
Itabaiana`,ES:`Rio Branco-ES|rio branco es
Vitória-ES|vitoria es
Rio Branco VN`,DF:`Gama
Brasiliense
Capital|capital df
Ceilândia|ceilandia`,MS:`Operário-MS|operario ms
Costa Rica-MS|costa rica ms`,TO:`Tocantinópolis|tocantinopolis
Araguaína|araguaina`,AC:`Rio Branco-AC|rio branco ac
Humaitá|humaita`,RO:`Porto Velho
Guaporé|guapore`,RR:`São Raimundo-RR|sao raimundo rr`,AP:`Trem|trem ap`};
/* clubes sul-americanos de fora do Brasil (para Libertadores e Sul-Americana), por país */
const SA_OTHERS={AR:`Aldosivi
Estudiantes de Río Cuarto|estudiantes rio cuarto
San Martín de San Juan|san martin san juan
Colón|colon
San Martín de Tucumán|san martin tucuman`,UY:`Peñarol|penarol|manya
Nacional|nacional uruguai|nacional montevideo|nacional uru|bolso
Defensor Sporting|defensor
Liverpool-URU|liverpool uruguai|liverpool montevideo
Danubio
Montevideo Wanderers|wanderers
Cerro Largo
Boston River
Racing-URU|racing montevideo`,CL:`Colo-Colo|colo colo
Universidad de Chile|u de chile|la u
Universidad Católica|universidad catolica|catolica chile|u catolica
Cobresal
Palestino
Huachipato
Everton-CHI|everton vina|everton chile
Audax Italiano
Coquimbo Unido|coquimbo
O'Higgins|ohiggins`,CO:`Atlético Nacional|atletico nacional|nacional medellin|verdolaga
Millonarios
América de Cali|america cali
Junior Barranquilla|junior
Independiente Medellín|independiente medellin|dim
Deportivo Cali
Independiente Santa Fe|santa fe
Once Caldas
Deportes Tolima|tolima
Atlético Bucaramanga|bucaramanga`,PY:`Olimpia
Cerro Porteño|cerro porteno|cerro
Libertad
Guaraní-PAR|guarani paraguai|guarani py
Nacional-PAR|nacional paraguai|nacional asuncion|nacional py|nacional
Sportivo Luqueño|luqueno
2 de Mayo|dos de mayo
Sportivo Trinidense|trinidense
Sportivo Ameliano|ameliano
Tacuary`,EC:`LDU Quito|ldu|liga de quito|liga quito
Barcelona SC|barcelona sc|barcelona guayaquil|barcelona de guayaquil|barcelona equador
Emelec
Independiente del Valle|independiente del valle|idv|del valle
Aucas
Universidad Católica-EC|catolica equador
Orense
Deportivo Cuenca|cuenca`,PE:`Universitario|universitario de deportes|la u peru
Alianza Lima|alianza
Sporting Cristal|cristal
Cienciano
Melgar|fbc melgar
Cusco FC|cusco
Alianza Atlético|alianza atletico
ADT|adt tarma`,BO:`Bolívar|bolivar
The Strongest|strongest
Always Ready
Jorge Wilstermann|wilstermann
Blooming
San Antonio Bulo Bulo|bulo bulo
Nacional Potosí|nacional potosi
Oriente Petrolero`,VE:`Carabobo
Caracas FC|caracas
Deportivo Táchira|deportivo tachira|tachira
Universidad Central|universidad central venezuela|ucv
Academia Puerto Cabello|puerto cabello
Estudiantes de Mérida|estudiantes merida
Monagas
Portuguesa-VEN|portuguesa venezuela
Deportivo La Guaira|la guaira`};
const SA_COUNTRY={'Brasileirão - Série A':'BR','Brasileirão - Série B':'BR','Campeonato Argentino':'AR'};
/* Libertadores e Sul-Americana 2027 (os brasileiros já definidos; dos outros países, os já conhecidos) */
const LIB27=new Set(['Flamengo','Palmeiras','Cruzeiro','Fluminense','Bahia','Athletico-PR','Santos','Grêmio','Belgrano','River Plate','Boca Juniors','Carabobo']);
const SUL27=new Set(['São Paulo','Bragantino','Vasco','Corinthians','Coritiba','Atlético-MG','Academia Puerto Cabello','Portuguesa-VEN','Universidad Central','Estudiantes de Mérida']);
const STOPW=new Set(['fc','cf','ac','sc','afc','cd','ud','rc','rcd','ssc','ss','us','sv','fk','club','clube','de','da','do','the','calcio','cp','ec','se','cr','sl','sad','1']);
const tkey=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ø/g,'o').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(w=>w&&!STOPW.has(w)).join(' ');
/* índice: chave do apelido -> {nome, campeonatos} (o mesmo time pode estar num nacional e numa copa europeia) */
const TEAM_IX=(()=>{const byName=new Map(),ix=new Map();
  for(const [lg,txt] of Object.entries(TEAMS_BY_LEAGUE))for(const line of txt.split('\n')){const parts=line.split('|').map(x=>x.trim()).filter(Boolean);if(!parts.length)continue;
    /* nas copas europeias o nome pode ser o mesmo de um time já cadastrado num campeonato nacional */
    const k0=tkey(parts[0]);let t=[...byName.values()].find(x=>x.keys.has(k0));
    if(!t){t={name:parts[0],leagues:new Set(),keys:new Set()};byName.set(parts[0],t)}
    t.leagues.add(lg);if(SA_COUNTRY[lg])t.country=SA_COUNTRY[lg];for(const p of parts){const k=tkey(p);if(!k)continue;t.keys.add(k)}}
  const addPlain=(txt,country,uf)=>{for(const line of txt.split('\n')){const parts=line.split('|').map(x=>x.trim()).filter(Boolean);if(!parts.length)continue;
    const t={name:parts[0],leagues:new Set(),keys:new Set(),country,uf};byName.set(parts[0]+'#'+country+(uf||''),t);for(const p of parts){const k=tkey(p);if(k)t.keys.add(k)}}};
  for(const [uf,txt] of Object.entries(BR_OTHERS))addPlain(txt,'BR',uf);
  for(const [c,txt] of Object.entries(SA_OTHERS))addPlain(txt,c,'');
  for(const t of byName.values())if(t.country==='BR'&&!t.uf)t.uf=BR_UF[t.name]||'';
  for(const t of byName.values())for(const k of t.keys){if(!ix.has(k))ix.set(k,new Set());ix.get(k).add(t)}
  return ix})();
function editDist(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1),i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?d[i-2][j-2]+1:9):j}return d[a.length][b.length]}
/* acha o(s) time(s) digitado(s): igual a um apelido; senão o começo do nome; senão com até 1–2 letras erradas. Pode voltar mais de um (o jogo decide) */
function findTeams(txt){const k=tkey(txt);if(k.length<2)return[];
  if(TEAM_IX.has(k))return[...TEAM_IX.get(k)];
  if(k.length>=4){const c=new Set();for(const [ak,ts] of TEAM_IX)if(ak.startsWith(k)||(ak.length>=5&&k.startsWith(ak+' ')))ts.forEach(t=>c.add(t));if(c.size)return[...c]}
  if(k.length>=4){let best=9;const c=new Set();const lim=k.length>=7?2:1;
    for(const [ak,ts] of TEAM_IX){if(ak.length<4)continue;const d=editDist(k,ak);if(d>lim)continue;if(d<best){best=d;c.clear()}if(d===best)ts.forEach(t=>c.add(t))}
    return[...c]}
  return[]}
const findTeam=txt=>{const c=findTeams(txt);return c.length===1?c[0]:null};
const SA=new Set(['BR','AR','UY','CL','CO','PY','EC','PE','BO','VE']);
function leagueOfPair(a,b){if(a===b)return'';
  for(const lg of DOMESTIC)if(a.leagues.has(lg)&&b.leagues.has(lg))return lg;
  for(const lg of UEFA_COMPS)if(a.leagues.has(lg)&&b.leagues.has(lg))return lg;
  if(a.country==='BR'&&b.country==='BR')return a.uf&&a.uf===b.uf?'Estaduais':'Copas Nacionais';
  if(SA.has(a.country)&&SA.has(b.country)&&a.country!==b.country){if(LIB27.has(a.name)||LIB27.has(b.name))return'Libertadores';if(SUL27.has(a.name)||SUL27.has(b.name))return'Sulamericana';return''}
  return''}
/* campeonato provável de um jogo; se um nome servir para mais de um time, fica o que fizer sentido com o adversário */
function guessLeague(ta,tb){const A=findTeams(ta),B=findTeams(tb);if(!A.length||!B.length)return'';
  const r=new Set();for(const a of A)for(const b of B){const g=leagueOfPair(a,b);if(g)r.add(g)}
  return r.size===1?[...r][0]:''}
