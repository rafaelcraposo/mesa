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
const DOMESTIC=['Premier League','La Liga','Calcio','Bundesliga','Ligue 1','Primeira Liga','Brasileirão - Série A','Brasileirão - Série B'];
const UEFA_COMPS=['Champions League','Europa League','Conference League'];
const STOPW=new Set(['fc','cf','ac','sc','afc','cd','ud','rc','rcd','ssc','ss','us','sv','fk','club','clube','de','da','do','the','calcio','cp','ec','se','cr','sl','sad','1']);
const tkey=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ø/g,'o').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(w=>w&&!STOPW.has(w)).join(' ');
/* índice: chave do apelido -> {nome, campeonatos} (o mesmo time pode estar num nacional e numa copa europeia) */
const TEAM_IX=(()=>{const byName=new Map(),ix=new Map();
  for(const [lg,txt] of Object.entries(TEAMS_BY_LEAGUE))for(const line of txt.split('\n')){const parts=line.split('|').map(x=>x.trim()).filter(Boolean);if(!parts.length)continue;
    /* nas copas europeias o nome pode ser o mesmo de um time já cadastrado num campeonato nacional */
    const k0=tkey(parts[0]);let t=[...byName.values()].find(x=>x.keys.has(k0));
    if(!t){t={name:parts[0],leagues:new Set(),keys:new Set()};byName.set(parts[0],t)}
    t.leagues.add(lg);for(const p of parts){const k=tkey(p);if(!k)continue;t.keys.add(k)}}
  for(const t of byName.values())for(const k of t.keys){if(!ix.has(k))ix.set(k,new Set());ix.get(k).add(t)}
  return ix})();
function editDist(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1),i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?d[i-2][j-2]+1:9):j}return d[a.length][b.length]}
/* acha o time digitado: igual a um apelido; senão o começo do nome; senão com até 1–2 letras erradas. Empate entre times diferentes = não sabe */
function findTeam(txt){const k=tkey(txt);if(k.length<2)return null;
  const one=set=>set&&set.size===1?[...set][0]:null;
  if(TEAM_IX.has(k))return one(TEAM_IX.get(k));
  if(k.length>=4){const c=new Set();for(const [ak,ts] of TEAM_IX)if(ak.startsWith(k)||(ak.length>=5&&k.startsWith(ak+' ')))ts.forEach(t=>c.add(t));if(c.size)return one(c)}
  if(k.length>=4){let best=9;const c=new Set();const lim=k.length>=7?2:1;
    for(const [ak,ts] of TEAM_IX){if(ak.length<4)continue;const d=editDist(k,ak);if(d>lim)continue;if(d<best){best=d;c.clear()}if(d===best)ts.forEach(t=>c.add(t))}
    return one(c)}
  return null}
/* campeonato provável de um jogo: mesmo campeonato nacional; senão a mesma copa europeia */
function guessLeague(ta,tb){const a=findTeam(ta),b=findTeam(tb);if(!a||!b||a===b)return'';
  for(const lg of DOMESTIC)if(a.leagues.has(lg)&&b.leagues.has(lg))return lg;
  for(const lg of UEFA_COMPS)if(a.leagues.has(lg)&&b.leagues.has(lg))return lg;
  return''}
