// Brandon's transition list. Add a song to `songs`, then add a pair to `mixes`.
// songs: id: [title, artist, Apple's track number]. Without a number the app searches by name.
// mixes: "first > second", which plays first into second.
const songs = {
  shutup: ['shut up', 'Ariana Grande', 1537476582],
  motive: ['motive', 'Ariana Grande & Doja Cat', 1537476600],
  magic: ['just like magic', 'Ariana Grande', 1537476938],
  nasty: ['nasty', 'Ariana Grande', 1537477058],
  testdrive: ['test drive', 'Ariana Grande', 1553944494],
  worst: ['worst behavior', 'Ariana Grande', 1553944500],
  intro: ['intro (end of the world)', 'Ariana Grande', 1440825193],
  bye: ['bye', 'Ariana Grande', 1725877947],
  again: ["don't wanna break up again", 'Ariana Grande', 1725913562],
  eternal: ['eternal sunshine', 'Ariana Grande', 1725877964],
  boyismine: ['the boy is mine', 'Ariana Grande', 1725878239],
  ordinary: ['ordinary things (feat. Nonna)', 'Ariana Grande', 1725878248],
  dandelion: ['dandelion', 'Ariana Grande', 1800580284],
  hate: ['hate that i made you love me', 'Ariana Grande', 6763656725],
  knewbetter: ['Knew Better / Forever Boy', 'Ariana Grande', 1440835727],
  dontknowme: ["You Don't Know Me", 'Ariana Grande', 1440853260],
  dontcare: ["I Don't Care", 'Ariana Grande', 1440835723],
  letme: ['Let Me Love You (feat. Lil Wayne)', 'Ariana Grande', 1440843933],
  rightthere: ['Right There (feat. Big Sean)', 'Ariana Grande', 1440860825],
  theway: ['The Way (feat. Mac Miller)', 'Ariana Grande', 1440861225],
  bloodline: ['bloodline', 'Ariana Grande', 1450330601],
  imagine: ['imagine', 'Ariana Grande', 1450330590],
  makeup: ['make up', 'Ariana Grande', 1450330680],
  boyfriend: ['boyfriend', 'Ariana Grande & Social House', 1474647486],

  comotequiero: ['Como Te Quiero Yo', 'Kali Uchis', 1665311710],
  roses: ['I Wish you Roses', 'Kali Uchis', 1665311699],
  fantasy: ['Fantasy (feat. Don Toliver)', 'Kali Uchis', 1665311706],
  endlessly: ['Endlessly', 'Kali Uchis', 1665311714],
  toolate: ['Not Too Late (interlude)', 'Kali Uchis', 1665312209],
  deserve: ['Deserve Me', 'Kali Uchis & Summer Walker', 1665312225],
  comoasi: ['¿Cómo Así?', 'Kali Uchis', 1710860378],
  nohayley: ['No Hay Ley Parte 2', 'Kali Uchis & Rauw Alejandro', 1710860485],
  heladito: ['Heladito', 'Kali Uchis', 1710860486],
  angel: ['Igual Que Un Ángel', 'Kali Uchis & Peso Pluma', 1710860382],
  silk: ['Silk Lingerie,', 'Kali Uchis', 1804747465],
  fallapart: ['Fall Apart,', 'Kali Uchis', 1804747467],
  sugar: ['Sugar! Honey! Love!', 'Kali Uchis', 1804747460],
  foryou: ['For: You', 'Kali Uchis', 1804747464],
  rain: ['Sunshine & Rain...', 'Kali Uchis', 1804747472],
  metengo: ['ME TENGO QUE IR', 'KAROL G & Kali Uchis', 1697659135],

  broken: ['Broken Clocks', 'SZA', 1239976610],
  weekend: ['The Weekend', 'SZA', 1239976607],
  drew: ['Drew Barrymore', 'SZA', 1194816230],
  gina: ['Go Gina', 'SZA', 1239976608],
  galore: ['Love Galore (feat. Travis Scott)', 'SZA', 1239976603],
  lovelang: ['Love Language', 'SZA', 1657869464],
  far: ['Far', 'SZA', 1657869536],

  birds: ['The Birds, Pt. 1', 'The Weeknd', 1714909161],
  highfor: ['High for This', 'The Weeknd', 1714908977],
  saopaulo: ['São Paulo (feat. Anitta)', 'The Weeknd', 1793654352],
  zero: ['Less Than Zero', 'The Weeknd', 1603171970],
  someone: ['Is There Someone Else?', 'The Weeknd', 1603171893],
  allikn: ['All I Know (feat. Future)', 'The Weeknd', 1440872295],
  scared: ['Scared to Live', 'The Weeknd', 1499378135],
  repeat: ['Repeat After Me (Interlude)', 'The Weeknd', 1615103224],
  night: ['In the Night', 'The Weeknd', 1440826580],
  cantwait: ["I Can't Wait to Get There", 'The Weeknd', 1793702852],
  opening: ['Opening Night', 'The Weeknd', 1793654631],
  dark: ['Dark Times (feat. Ed Sheeran)', 'The Weeknd', 1440826586],

  shutcho: ['Shutcho', 'Doja Cat', 1707932015],
  ninetyseven: ['97', 'Doja Cat', 1707937768],
  demons: ['Demons', 'Doja Cat', 1704921701],
  skull: ['Skull And Bones', 'Doja Cat', 1707937878],
  ftg: ['F**k the Girls (FTG)', 'Doja Cat', 1707932002],
  candy: ['Candy', 'Doja Cat', 1360506336],
  addiction: ['Addiction', 'Doja Cat', 1486263367],

  kiss: ['Kiss It Better', 'Rihanna', 1440933708],
  pon: ['Pon de Replay', 'Rihanna', 1440867324],
  daone: ['You Da One', 'Rihanna', 1443061969],
  summer: ['SUMMER RENAISSANCE', 'Beyoncé', 1630006149],
  problem: ['AMERICA HAS A PROBLEM', 'Beyoncé', 1636790823],
  honey: ["SWEET ★ HONEY ★ BUCKIIN'", 'Beyoncé', 1738371323],
  drunk: ['Drunk in Love (feat. Jay-Z)', 'Beyoncé', 780330308],
  alejandro: ['Alejandro', 'Lady Gaga', 1440814297],
  telephone: ['Telephone (feat. Beyoncé)', 'Lady Gaga', 1440814438],
  paparazzi: ['Paparazzi', 'Lady Gaga', 1440818663],
  fashion: ['Fashion', 'Lady Gaga', 1451767875],
  espresso: ['Espresso', 'Sabrina Carpenter', 1740212434],
  please: ['Please Please Please', 'Sabrina Carpenter', 1750307080],
  taste: ['Taste', 'Sabrina Carpenter', 1750307079],
  vroom: ['Vroom Vroom', 'Charli xcx', 1083723407],
  brat365: ['365', 'Charli xcx', 1739080656],
  wants: ['Wants and Needs (feat. Lil Baby)', 'Drake', 1556658055],
  jumpman: ['Jumpman', 'Drake & Future', 1440848846],
  niagara: ['Niagara Falls (Foot or 2)', 'Metro Boomin, Travis Scott & 21 Savage', 1657584260],
  tenam: ['10AM / Save the World (feat. Gucci Mane)', 'Metro Boomin', 1441385306],
  paris: ['Ni**as in Paris', 'JAY-Z & Kanye West', 1442228487],
  pyramids: ['Pyramids', 'Frank Ocean', 1440766589],
  gaslight: ['GASLIGHT', 'INJI', 1694501487],
  dancing: ['DANCING WITH DEMONS', 'Leon Thomas', 1770205020],
  mutt: ['MUTT', 'Leon Thomas', 1761678083],
  playing: ['Playing Games', 'Summer Walker', 1481897987],
  doyou: ['Do You Want To', 'Xscape', 157453582],
  kickin: ["Just Kickin' It", 'Xscape'],
  crewremix: ['Crew (Remix) (feat. Gucci Mane)', 'GoldLink', 1215426433],
  usay: ['U Say (feat. Tyler, the Creator & Jay Prince)', 'GoldLink', 1466671231],
  nhie: ['n.h.i.e.', '21 Savage & Doja Cat', 1724494847],
  unfazed: ['UnFazed (feat. The Weeknd)', 'Lil Uzi Vert', 1274152825],
  crazy: ['drive ME crazy!', 'Lil Yachty', 1669140193],
  illegal: ['Illegal', 'PinkPantheress', 1806614466],
  tonight: ['Tonight', 'PinkPantheress', 1803594042],
  rhythm: ['Me & the Rhythm', 'Selena Gomez', 1440826928],
  sayright: ['Say It Right', 'Nelly Furtado', 1442464133],
  feature: ['Feature Me', 'FLO', 1631459856],
  cardboard: ['Cardboard Box', 'FLO', 1617835061],
  bringme: ['Bring Me to Life', 'Evanescence', 1440666111],
  american: ['American Boy (feat. Kanye West)', 'Estelle', 1712041678],
  lust: ['Lust for Life (feat. The Weeknd)', 'Lana Del Rey', 1440900135],
  copycat: ['COPYCAT', 'Billie Eilish', 1440899117],
  unforgettable: ['Unforgettable (feat. Swae Lee)', 'French Montana', 1254531914],
  luv: ['Luv a Thug', 'Key Glock', 1591314539],
  perry: ['Perry Aye', 'A$AP Mob', 1271974871],
  bigbeat: ['The Big Big Beat', 'Azealia Banks', 1684400662],
  switchit: ['Switch It (feat. Cakes da Killa & GAWD)', 'TOKiMONSTA', 1748053144],
  ranout: ['Ran Out', 'JT', 1803715627],
  peanuts: ['Boiled Peanuts', 'Doechii', 1796274189],
  memoir: ['Black Girl Memoir', 'Doechii', 1538788669],
  queen: ['Queen Space', 'Ari Lennox & Summer Walker', 1639000616],
  never: ['Never Call Me (feat. Kurupt)', 'Jhené Aiko', 1440907494],
  best: ['Best Friend (feat. Doja Cat)', 'Saweetie', 1542954266],
  missme: ['Do You Miss Me at All', 'Bridgit Mendler', 1447579089],
  holdon: ['Hold On (feat. Dawn Richard)', 'KAYTRANADA', 1747040097],
  loverfriend: ['Lover/Friend (feat. Rochelle Jordan)', 'KAYTRANADA', 1747040110],
  trini: ['Trini Dem Girls (feat. LunchMoney Lewis)', 'Nicki Minaj', 1440893188],
  seeu: ['When I See U', 'Fantasia', 207246319],
  casual: ['Casual', 'Chappell Roan', 1707413103],
  pretty: ['Pretty Girl Rock', 'Keri Hilson', 1442903154],
  hungup: ['Hung Up on Tokischa', 'Madonna & Tokischa', 1644982474],
  vegas: ['Heaven or Las Vegas', 'The Weeknd', 1714909173],
  strong: ['Comin Out Strong (feat. The Weeknd)', 'Future', 1208302564],
  corazon: ["Corazón (You're Not Alone)", 'Prima J', 735201287],
  dade: ['Dade County Dreaming (feat. JT & Yung Miami)', 'Camila Cabello', 1755048232],
  money: ['Money Trees (feat. Jay Rock)', 'Kendrick Lamar', 1471277629],
  ring: ['Ring (feat. Kehlani)', 'Cardi B', 1368105804],
  sideline: ['SideLine Watching (Hold Up)', 'Lil Uzi Vert', 1142356815],
  masterp: ['Master P (feat. Tay Keith)', 'Pooh Shiesty', 1552115290],
  thereal: ['see the real', '21 Savage', 1725240689],
  babe: ['Please Babe', 'KAYTRANADA', 1747040098],
  service: ['Acts of Service', 'Doja Cat', 1842222889],
  circuit: ['Circuit Board', 'Raveena', 1607279879],
  crew: ['Crew (feat. Brent Faiyaz & Shy Glizzy)', 'GoldLink', 1215426433],
  better: ['Better Than Me', 'Doja Cat', 1486263371],
  trusted: ['Not To Be Trusted', 'HoodRich Pablo Juan & Danny Wolf', 1578416875],
  giveit: ['Give It To Em', 'HoodRich Pablo Juan & Danny Wolf', 1578416794],
  darkdays: ['dark days', '21 Savage & Mariah the Scientist', 1724495073],
  wait: ['WAIT', 'Doechii', 1763934456],
  lights: ['Lights', 'Ellie Goulding', 1440788691],
  fakin: ["Ain't No Fakin It", 'Kodak Black', 986030388],
  homicide: ['Double Homicide', 'cupcakKe', 1753351908],
  dance: ['Dance With Me', '112', 599900039],
  disco: ['I Like The Way You Are (Disco Shoes)', 'Joseline Hernandez', 1796621515],
  sierra: ['Sierra Leone', 'Frank Ocean', 1440766139],
  deathroll: ['DEATH ROLL', 'Doechii', 1763934463],
  skedos: ['SKEDOS', 'Smino', 1441333956],
  myman: ["Don't Talk To My Man", 'Ariana Grande'],
  miami: ['Miami (feat. BIA)', 'Kali Uchis', 1358286041],
  nobody: ['Nobody Does It Better (alt mix)', 'Ariana Grande'],
  headhigh: ['HEADHIGH', 'Doja Cat', 1739235771],
  juicy: ['Juicy', 'Doja Cat', 1453882731],
  nocomma: ['No Comma', 'Slayyyter', 1761847107],
};

const mixes = `
shutup > comotequiero
broken > kiss
shutcho > fallapart
weekend > worst
dancing > intro
playing > ninetyseven
gaslight > espresso
espresso > birds
heladito > tenam
pyramids > pon
nasty > doyou
comotequiero > skull
summer > testdrive
testdrive > crewremix
rain > ordinary
bye > kickin
bye > nhie
bye > please
saopaulo > nohayley
foryou > demons
comoasi > motive
silk > drew
silk > tonight
knewbetter > nasty
dontknowme > wants
dandelion > knewbetter
hate > fallapart
gina > niagara
gina > zero
gina > hungup
niagara > paris
crazy > doyou
illegal > eternal
honey > jumpman
jumpman > rhythm
rhythm > drunk
drunk > sayright
candy > feature
zero > lovelang
someone > highfor
highfor > bringme
fashion > american
problem > nhie
lust > copycat
copycat > far
allikn > unforgettable
paparazzi > luv
perry > bigbeat
switchit > mutt
again > scared
again > memoir
fantasy > ranout
ranout > peanuts
queen > repeat
magic > never
best > daone
vroom > night
addiction > missme
taste > theway
holdon > trini
trini > seeu
bloodline > casual
pretty > sayright
vegas > strong
corazon > dade
brat365 > loverfriend
usay > money
money > angel
alejandro > telephone
cantwait > testdrive
toolate > ftg
boyismine > rain
dark > fallapart
nocomma > scared
boyfriend > imagine
sugar > opening
opening > alejandro
roses > letme
endlessly > lovelang
cardboard > makeup
deserve > metengo
memoir > galore
dontcare > rightthere
rightthere > niagara
ring > unfazed
sideline > masterp
night > thereal
brat365 > babe
niagara > service
circuit > silk
circuit > crew
better > trusted
birds > darkdays
wait > rain
nohayley > lights
missme > giveit
fakin > homicide
homicide > vegas
shutup > dance
disco > sierra
deathroll > skedos
myman > miami
nobody > headhigh
nobody > service
juicy > boyismine
`.trim().split('\n').map(line => line.split(' > '));
