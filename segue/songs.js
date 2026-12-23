// Brandon's transition list. Add a song to `songs`, then add a pair to `mixes`.
// songs: id: [title, artist]. mixes: "first > second", which plays first into second.
const songs = {
  shutup: ['shut up', 'Ariana Grande'],
  motive: ['motive', 'Ariana Grande & Doja Cat'],
  magic: ['just like magic', 'Ariana Grande'],
  nasty: ['nasty', 'Ariana Grande'],
  testdrive: ['test drive', 'Ariana Grande'],
  worst: ['worst behavior', 'Ariana Grande'],
  intro: ['intro (end of the world)', 'Ariana Grande'],
  bye: ['bye', 'Ariana Grande'],
  again: ["don't wanna break up again", 'Ariana Grande'],
  eternal: ['eternal sunshine', 'Ariana Grande'],
  boyismine: ['the boy is mine', 'Ariana Grande'],
  ordinary: ['ordinary things (feat. Nonna)', 'Ariana Grande'],
  dandelion: ['dandelion', 'Ariana Grande'],
  hate: ['hate that i made you love me', 'Ariana Grande'],
  knewbetter: ['Knew Better / Forever Boy', 'Ariana Grande'],
  dontknowme: ["You Don't Know Me", 'Ariana Grande'],
  dontcare: ["I Don't Care", 'Ariana Grande'],
  letme: ['Let Me Love You (feat. Lil Wayne)', 'Ariana Grande'],
  rightthere: ['Right There (feat. Big Sean)', 'Ariana Grande'],
  theway: ['The Way (feat. Mac Miller)', 'Ariana Grande'],
  bloodline: ['bloodline', 'Ariana Grande'],
  imagine: ['imagine', 'Ariana Grande'],
  makeup: ['make up', 'Ariana Grande'],
  boyfriend: ['boyfriend', 'Ariana Grande & Social House'],

  comotequiero: ['Como Te Quiero Yo', 'Kali Uchis'],
  roses: ['I Wish you Roses', 'Kali Uchis'],
  fantasy: ['Fantasy (feat. Don Toliver)', 'Kali Uchis'],
  endlessly: ['Endlessly', 'Kali Uchis'],
  toolate: ['Not Too Late (interlude)', 'Kali Uchis'],
  deserve: ['Deserve Me', 'Kali Uchis & Summer Walker'],
  comoasi: ['¿Cómo Así?', 'Kali Uchis'],
  nohayley: ['No Hay Ley Parte 2', 'Kali Uchis & Rauw Alejandro'],
  heladito: ['Heladito', 'Kali Uchis'],
  angel: ['Igual Que Un Ángel', 'Kali Uchis & Peso Pluma'],
  silk: ['Silk Lingerie,', 'Kali Uchis'],
  fallapart: ['Fall Apart,', 'Kali Uchis'],
  sugar: ['Sugar! Honey! Love!', 'Kali Uchis'],
  foryou: ['For: You', 'Kali Uchis'],
  rain: ['Sunshine & Rain...', 'Kali Uchis'],
  metengo: ['ME TENGO QUE IR', 'KAROL G & Kali Uchis'],

  broken: ['Broken Clocks', 'SZA'],
  weekend: ['The Weekend', 'SZA'],
  drew: ['Drew Barrymore', 'SZA'],
  gina: ['Go Gina', 'SZA'],
  galore: ['Love Galore (feat. Travis Scott)', 'SZA'],
  lovelang: ['Love Language', 'SZA'],
  far: ['Far', 'SZA'],

  birds: ['The Birds, Pt. 1', 'The Weeknd'],
  highfor: ['High for This', 'The Weeknd'],
  saopaulo: ['São Paulo (feat. Anitta)', 'The Weeknd'],
  zero: ['Less Than Zero', 'The Weeknd'],
  someone: ['Is There Someone Else?', 'The Weeknd'],
  allikn: ['All I Know (feat. Future)', 'The Weeknd'],
  scared: ['Scared to Live', 'The Weeknd'],
  repeat: ['Repeat After Me (Interlude)', 'The Weeknd'],
  night: ['In the Night', 'The Weeknd'],
  cantwait: ["I Can't Wait to Get There", 'The Weeknd'],
  opening: ['Opening Night', 'The Weeknd'],
  dark: ['Dark Times (feat. Ed Sheeran)', 'The Weeknd'],

  shutcho: ['Shutcho', 'Doja Cat'],
  ninetyseven: ['97', 'Doja Cat'],
  demons: ['Demons', 'Doja Cat'],
  skull: ['Skull And Bones', 'Doja Cat'],
  ftg: ['F**k the Girls (FTG)', 'Doja Cat'],
  candy: ['Candy', 'Doja Cat'],
  addiction: ['Addiction', 'Doja Cat'],

  kiss: ['Kiss It Better', 'Rihanna'],
  pon: ['Pon de Replay', 'Rihanna'],
  daone: ['You Da One', 'Rihanna'],
  summer: ['SUMMER RENAISSANCE', 'Beyoncé'],
  problem: ['AMERICA HAS A PROBLEM', 'Beyoncé'],
  honey: ["SWEET ★ HONEY ★ BUCKIIN'", 'Beyoncé'],
  drunk: ['Drunk in Love (feat. Jay-Z)', 'Beyoncé'],
  alejandro: ['Alejandro', 'Lady Gaga'],
  telephone: ['Telephone (feat. Beyoncé)', 'Lady Gaga'],
  paparazzi: ['Paparazzi', 'Lady Gaga'],
  fashion: ['Fashion', 'Lady Gaga'],
  espresso: ['Espresso', 'Sabrina Carpenter'],
  please: ['Please Please Please', 'Sabrina Carpenter'],
  taste: ['Taste', 'Sabrina Carpenter'],
  vroom: ['Vroom Vroom', 'Charli xcx'],
  brat365: ['365', 'Charli xcx'],
  wants: ['Wants and Needs (feat. Lil Baby)', 'Drake'],
  jumpman: ['Jumpman', 'Drake & Future'],
  niagara: ['Niagara Falls (Foot or 2)', 'Metro Boomin, Travis Scott & 21 Savage'],
  tenam: ['10AM / Save the World (feat. Gucci Mane)', 'Metro Boomin'],
  paris: ['N****s in Paris', 'JAY-Z & Kanye West'],
  pyramids: ['Pyramids', 'Frank Ocean'],
  gaslight: ['GASLIGHT', 'INJI'],
  dancing: ['DANCING WITH DEMONS', 'Leon Thomas'],
  mutt: ['MUTT', 'Leon Thomas'],
  playing: ['Playing Games', 'Summer Walker'],
  doyou: ['Do You Want To', 'Xscape'],
  kickin: ["Just Kickin' It", 'Xscape'],
  crewremix: ['Crew (Remix) (feat. Gucci Mane)', 'GoldLink'],
  usay: ['U Say (feat. Tyler, the Creator & Jay Prince)', 'GoldLink'],
  nhie: ['n.h.i.e.', '21 Savage & Doja Cat'],
  unfazed: ['UnFazed (feat. The Weeknd)', 'Lil Uzi Vert'],
  crazy: ['drive ME crazy!', 'Lil Yachty'],
  illegal: ['Illegal', 'PinkPantheress'],
  tonight: ['Tonight', 'PinkPantheress'],
  rhythm: ['Me & the Rhythm', 'Selena Gomez'],
  sayright: ['Say It Right', 'Nelly Furtado'],
  feature: ['Feature Me', 'FLO'],
  cardboard: ['Cardboard Box', 'FLO'],
  bringme: ['Bring Me to Life', 'Evanescence'],
  american: ['American Boy (feat. Kanye West)', 'Estelle'],
  lust: ['Lust for Life (feat. The Weeknd)', 'Lana Del Rey'],
  copycat: ['COPYCAT', 'Billie Eilish'],
  unforgettable: ['Unforgettable (feat. Swae Lee)', 'French Montana'],
  luv: ['Luv a Thug', 'Key Glock'],
  perry: ['Perry Aye', 'A$AP Mob'],
  bigbeat: ['The Big Big Beat', 'Azealia Banks'],
  switchit: ['Switch It (feat. Cakes da Killa & GAWD)', 'TOKiMONSTA'],
  ranout: ['Ran Out', 'JT'],
  peanuts: ['Boiled Peanuts', 'Doechii'],
  memoir: ['Black Girl Memoir', 'Doechii'],
  queen: ['Queen Space', 'Ari Lennox & Summer Walker'],
  never: ['Never Call Me (feat. Kurupt)', 'Jhené Aiko'],
  best: ['Best Friend (feat. Doja Cat)', 'Saweetie'],
  missme: ['Do You Miss Me at All', 'Bridgit Mendler'],
  holdon: ['Hold On (feat. Dawn Richard)', 'KAYTRANADA'],
  loverfriend: ['Lover/Friend (feat. Rochelle Jordan)', 'KAYTRANADA'],
  trini: ['Trini Dem Girls (feat. LunchMoney Lewis)', 'Nicki Minaj'],
  seeu: ['When I See U', 'Fantasia'],
  casual: ['Casual', 'Chappell Roan'],
  pretty: ['Pretty Girl Rock', 'Keri Hilson'],
  hungup: ['Hung Up on Tokischa', 'Madonna & Tokischa'],
  vegas: ['Heaven or Las Vegas', 'The Weeknd'],
  strong: ['Comin Out Strong (feat. The Weeknd)', 'Future'],
  corazon: ["Corazón (You're Not Alone)", 'Prima J'],
  dade: ['Dade County Dreaming (feat. JT & Yung Miami)', 'Camila Cabello'],
  money: ['Money Trees (feat. Jay Rock)', 'Kendrick Lamar'],
  ring: ['Ring (feat. Kehlani)', 'Cardi B'],
  nocomma: ['No Comma', 'Slayyyter'],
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
`.trim().split('\n').map(line => line.split(' > '));

// From the same list, waiting for an artist name before they can go in the app.
const waiting = [
  'Better Than Me > Not To Be Trusted', 'The Birds, Pt. 1 > Dark Days', 'Wait > Sunshine & Rain...', 'No Hay Ley Parte 2 > lights',
  'SideLine Watching (Hold Up) > Master P (feat. Tay Keith)', 'In the Night > see the real', 'Do You Miss Me at All > GIVE IT TO EM (feat. Saweetie)',
  "Ain't No Fakin It > Double Homicide", 'Double Homicide > Heaven or Las Vegas', 'shut up > dance with me', 'I Like The Way You Are (Disco Shoes) > Sierra Leone',
  'DEATH ROLL > SKEDOS', 'Circuit Board > Silk Lingerie,', 'Circuit Board > Crew', '365 > Please Babe', "Don't Talk To My Man > Miami (feat. BIA)",
  'Nobody does it better (alt mix) > Headhigh', 'Nobody does it better (alt mix) > Act of Service', 'Niagara Falls > Act of Service', 'juicy > the boy',
];
