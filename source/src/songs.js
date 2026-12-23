// One line per song: title | artist | chords | capo | strum | videos | flags | note
// videos: teacher:CODE, first one is shown first. flags: ck = chords read off the first video,
// tab = riff/tab lesson, vid = chords are in the video only, xmas = Christmas song, sk = strum seen in the video
const T = { ben: 'Ben Newport', dave: 'Guitar Dave', mae: 'mae.b.eam', pge: 'Play Guitar Easy' };
const A = 'D.DU.UDU', B = 'D.D.D.D.', W = 'D.DUDU';
const RAW = `
A Horse with No Name|America|Em D6/9|0|A|dave:DYffxGFDqY0 ben:DhDIqpAxsy-|ck
505|Arctic Monkeys|Dm Em|0|A|dave:DXHaR1TjaI8|ck
Ain't No Sunshine|Bill Withers|Am Em G Dm|0|A|ben:Dg4u7HsK68T|
American Pie|Don McLean|G D Em Am C|0|A|ben:DfSDDHWE7-Z|
Bad Moon Rising|Creedence Clearwater Revival|D A G|0|A|dave:DaVKI54iqpN ben:DfXwXo_jviP|ck
Beautiful Boy|John Lennon|D Em7|0|A|dave:DaWBQbkicRd|ck
Black|Pearl Jam|E A C Em D|0|A|mae:DgllXnOtvRs|
Boulevard of Broken Dreams|Green Day|Em G D A|1|D.D.D.DU|dave:DaXxGNrilmm pge:DhMjw_XsFjI|ck
Brown Eyed Girl|Van Morrison|G Cadd9 D Em|0|A|dave:DVtHBwXj1yq ben:DgNw15XgMOH|ck
Can't Help Falling in Love|Elvis Presley|C Em Am F G|2|W|dave:DdR6RwuSgAu ben:Dg5RiptKXcJ|ck
Chasing Cars|Snow Patrol|A E D|0|DDDDDDDD|ben:Dg5s1TAM3a2|
Complicated|Avril Lavigne|F Dm Bb C|0|A|mae:DgBoNUMNhsT|
Country Roads|John Denver|G Em D C|2|D.D..UDU|dave:DWG28ikEQ4w ben:Dg7-H7zOA5k|sk
Cowpoke|Colter Wall|C Am|0|W|dave:DfSQ7q9t1Yj|ck
Dancing in the Dark|Bruce Springsteen|G Em C D|4|A|ben:DhScmZeucXU|
Don't Look Back in Anger|Oasis|C G Am E F|0|A|ben:DgR9o0tPcWd|
Down Under|Men at Work|Am G F C|2|A|ben:DgA5bt3D5tp|
Dreams|Fleetwood Mac|Fmaj7 G|0|A|dave:DaQAR81E_qY ben:DhSqnHqOxAI|ck
Fast Car|Tracy Chapman|Cmaj7 G Em D|2|A|ben:Dg8g6rPhZhh|
Free Bird|Lynyrd Skynyrd|G D Em F C|0|A|mae:DhEiuSIt2Pl|
Free Fallin'|Tom Petty|D Dsus4 A7sus4|3|A|dave:DWESJvBEXzq ben:Df0Itfejs4e|
Good Riddance|Green Day|G Cadd9 D Em|0|A|ben:Dg9yKrxBc5C|
Hallelujah|Jeff Buckley|C Am F G E|0|W|ben:Dg-BajxBfIx dave:Dac682ZCFTH|
Harvest Moon|Neil Young|D Em7 A|0|A|ben:DfKb2pmFKTa|
Have You Ever Seen the Rain|Creedence Clearwater Revival|Am F C G|0|A|dave:DWq5-KDydIV ben:Dg-UeVqBznU|ck
Heart of Gold|Neil Young|Em7 D Em C G|0|A|dave:DbBk8KipkTw|ck|The intro is Em7, D, Em. Dave shows it as tab.
Here Comes the Sun|The Beatles|D G A7 E7|7|A|ben:DgiVjPSRu4Y|
Hey There Delilah|Plain White T's|D F#m Bm G A|0|B|ben:DgzfikSgRQD|
Highway to Hell|AC/DC|A D G|0|B|dave:DdRZaB1xYJk|ck
Hotel California|Eagles|Am E G D F C Dm|2|A|dave:C-55AcUPYwH ben:DhDe9beOF-S|ck
House of the Rising Sun|The Animals|Am C D F E|0|W|ben:DhISujxOk1_|
How to Save a Life|The Fray|G D Em C|3|A|ben:DffsZlfk62m|
I See the Light|Tangled|C G F Am Em|0|W|mae:DhHBIiqSn8W|
I Thought I Saw Your Face Today|She & Him|Am D G E7|0|A|dave:DU86wu7Dhmz|ck
I'm Yours|Jason Mraz|G D Em C|4|A|ben:DhGEDKrRGB- dave:DakxiDbE_4v|
Iris|Goo Goo Dolls|Bm G D A Em|0|W|ben:DhFut8DBLnI dave:DdjVvgBx1k0||Dave teaches an easier way with three finger shapes.
Knockin' on Heaven's Door|Bob Dylan|G D Am C|0|A|ben:DhIGoHWPQFl|
Landslide|Fleetwood Mac|C G/B Am7|3|A|dave:DW9QMZlxneG ben:DfpVZq4HMs-|ck
Leaving on a Jet Plane|John Denver|G C D|2|A|ben:Df7rwbACEML|
Let It Be|The Beatles|C G Am F|0|A|dave:DVRl8osDqNb ben:DhC8YSXOkrj pge:DhQGHoVMbtp|ck
More Than a Feeling|Boston|G C Em D|0|A|dave:Db3X-tOgqtC|
More Than Words|Extreme|G Cadd9 Am7 C D Em|0|A|ben:Dfmwn2cAgj1|
My Sweet Lord|George Harrison|Em A D Bm|2|A|ben:DhIpMD9RQbd|
Perfect|Ed Sheeran|G Em C D|1|W|dave:DfQHt2ENO9O ben:Df_7DAOETl0|ck
Piano Man|Billy Joel|C G F Am D7|0|W|ben:DhQFN9LvveB|
Purple Rain|Prince|Asus2 F#m11 E Dsus2|1|B|dave:DfSvvwONRM2 ben:DhQZ7WFzfIe|ck
Ring of Fire|Johnny Cash|G C D|0|D.DUD.DU|dave:DWWTqU_hcG7|sk
Riptide|Vance Joy|Am G C|1|A|dave:Dcd_uwpxd5x ben:DhK6lmrse_n|ck
Say You Won't Let Go|James Arthur|G D Em C|3|A|ben:Dgaopb-Bi8A|
Self Aware|Temper City|C Am Em D|5|A|dave:DgIno9KBJwD|ck
Something|The Beatles|C Cmaj7 C7 F D7 G Am|0|B|ben:DgYA5ghB18Q|
Stand By Me|Ben E. King|G Em C D|2|A|dave:DaEP3EngZ1m ben:DfVj6xFj-rR|ck
Sweet Caroline|Neil Diamond|A D E F#m|2|A|ben:DfdihBVjhe6|
Sweet Home Alabama|Lynyrd Skynyrd|D C G|0|A|dave:DVvr4R1iJq- ben:Df2I1A6kTVA|
Wagon Wheel|Darius Rucker|G D Em C|2|A|dave:DdT8HyTuSMV ben:DgdOFF9sKqt|ck
Where Is My Mind?|Pixies|E C#m G#m A|0|A|mae:DgN__XRtSI_|
Wicked Game|Chris Isaak|Am G D|2|A|ben:Dgw452gBiNs|
Wish You Were Here|Pink Floyd|Em7 G A7sus4 C D Am|0|A|ben:DhNR7nhtE6W dave:DU_oDtvFcj_ mae:DgL1FJAtquy|
Wonderful Tonight|Eric Clapton|G D C|0|A|dave:DVPC7QLjQA2 ben:Df43ReKDOg7|ck
Wonderwall|Oasis|Em7 G Dsus4 A7sus4|2|A|pge:DhIwt-JMA0q ben:DhNf6t_ywRt|ck
Yellow|Coldplay|G D C Em|4|A|ben:DhN0ss0oNiX|
You're Still the One|Shania Twain|D G Em A|1|A|ben:Df7XIJ6k2NB|
Zombie|The Cranberries|Em C G D|0|DDDDDDDD|dave:DaOLVZnAqP_ ben:DgcW1wTIiyk mae:DgEGE2yNScz|sk|Dave plays eight downs, then one quick up.
Feliz Navidad|José Feliciano|D G A Bm|0|A|dave:Dgpto7RRZFB|xmas
Happy Xmas (War Is Over)|John Lennon|G Am D C Dm|2|W|ben:DgUjLbRBF56|xmas
Jingle Bell Rock|Bobby Helms|C Dm G F D7|0|A|ben:DhKsVh-NN9V dave:DgIXRcGh1RO|xmas
Jingle Bells|Christmas song|G C D A7|0|B|ben:DhFhc6ZTRWE|xmas
Last Christmas|Wham!|C Am Dm G|0|A|ben:DhP3TAOoUlg dave:Dfh8bkRN_Vc|ck sk xmas
Rockin' Around the Christmas Tree|Brenda Lee|G D C Bm Em A7|1|A|ben:DgsQdUYMp6H|xmas
Silent Night|Christmas song|G D C|0|W|ben:Dg0CT-zOo3U|xmas
Another One Bites the Dust|Queen|Em Am C G|0|A|dave:DaTjEnIgp99|tab|Played on one string.
Back in Black|AC/DC|E D A|0|A|dave:Dd1uYe7pHVq|tab
Beat It|Michael Jackson|Em D C|0|A|dave:Dgu1KoURlwA|tab
Blackbird|The Beatles|G Am G/B C D Em|0|B|ben:DhAk7x3A1TP|tab|A finger-picking song. Save this one for later.
Everlong|Foo Fighters|D Bm G|0|DDDDDDDD|ben:Dg8TE7ATMk3|tab|These are easy versions of the chords.
Ghost Riders in the Sky|Johnny Cash|Am C F|0|A|dave:De95Hyotp6S|tab
Let It Happen|Tame Impala|F Dm E Bm G A D|4|A|dave:Dfm7pdStnan|tab
Loser|Tame Impala|Em Bm C B7 Am D|1|A|dave:DfaGMyehhan|tab
Redemption Song|Bob Marley|G Em C Am D|0|A|dave:DdbqmT4RdIc|tab
Run to You|Bryan Adams|Em G D A C|2|A|dave:Dfz0S4ctC9M|tab
Satisfaction|The Rolling Stones|E A D B7|0|A|dave:DgybEE-g2JC|tab|Played on one string.
Scar Tissue|Red Hot Chili Peppers|F C Dm|0|A|dave:Dfk5DNGtMGe|tab
Smells Like Teen Spirit|Nirvana|Em A G C|1|A|dave:DdZXhSpxAlj|tab
Something in the Way|Nirvana|Em C|0|B|dave:DaNbMv4AJa9|tab|Two easy shapes up at fret 7.
Sparks|Coldplay|Am C Am7 Fmaj7|1|W|ben:DhFEGpBsoVh ben:DffY_x-gbG1|
Stairway to Heaven|Led Zeppelin|Am G Fmaj7 C D|0|A|dave:DcROFwFNf9V|tab
The Less I Know the Better|Tame Impala|Am G C Em F|4|A|dave:DfnplFoBNve|tab
The Reason|Hoobastank|C Am F G|4|A|dave:DeKMBstNbKB|tab
YKWIM?|Yot Club|Em C|4|A|dave:DVCKSKhErSI|tab
Black Sheep|Metric|Em G Bm|0|A|mae:DgtRKjpNZuf|
Close Your Eyes|The Backseat Lovers|D G Bm F#m Em A|0|A|mae:DgGrEZWNzz8|
Decode|Paramore|Am F Dm Em G C|1|A|mae:DgOe-O6t1vc||The video uses power chords. These are the full chords, which are easier to hear as a song.
Heavy|The Backseat Lovers||0||mae:Df8i-TtNMea|tab
I'm With You|Avril Lavigne|Em C G A D Am|2|A|mae:Df_FENdNTIz||The video uses power chords. These are the full chords, made easier with a capo.
Just a Boy|The Backseat Lovers|A Amaj7 D E Emaj7 Am C Cmaj7 F|0|A|mae:Dg_Sii1tsJp||A tricky one with nine chords. Save it for later.
Still a Friend|The Backseat Lovers|E F# G D A B|0|A|mae:DggeYQPt_HY||A tricky one, with two barre chords. Save it for later.
The Chain|Fleetwood Mac|Em A C Am|0|A|mae:DgY1Gn-tf-0|
The Night We Met|Lord Huron|Em D G C|2|W|ben:DgXJc9kotH9|
Trouble|Cage the Elephant|C E Am F G|0|A|mae:DgJQlzRN9q2|ck
Vienna|Billy Joel|Em G D F C A B7|3|A|ben:DgCg1X0jux_||Lots of chords in this one. Save it for later.
When Will My Life Begin|Tangled|A D G Bm Em E7|2|A|mae:Dg08TBXt4Xc|
Joy to the World|Christmas song|G C D|0|A|mae:DhO2cHoNrx8|xmas
5 Easy Riffs for Beginners|Riff lesson||0||dave:Df0TXAmN6jb|tab
5 Riffs with One Finger|Riff lesson||0||dave:DdJ1Q8Nx3M7|tab
6 Easy Beginner Riffs|Riff lesson||0||dave:DdZTgw8xcBy|tab
6 Easy Electric Riffs|Riff lesson||0||dave:DeKIN-DNctY|tab
Easiest Riffs of Each Decade|Riff lesson||0||dave:Df-dDE5BRhk|tab
3 Easy AC/DC Songs|Riff lesson||0||dave:DcQ5nsTxMyc|tab
3 Easy Beatles Songs|Riff lesson||0||dave:DbBF3AqA964|tab
5 Easy Led Zeppelin Riffs|Riff lesson||0||dave:DfVXiXNNe58|tab
3 Easy Metallica Riffs|Riff lesson||0||dave:DerusqmtlH_|tab
`;
const COLORS = ['#F59A3D', '#86C5EE', '#F4D24A', '#8FD6B4', '#C3B4F2', '#F79A8A', '#C2DD62', '#C5CED6'];
const slug = (s) => s.normalize('NFD').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const LIBRARY = RAW.trim().split('\n').map((line, i) => {
  const [title, artist, chords, capo, strum, videos, flags = '', note = ''] = line.split('|');
  const f = flags.split(' ');
  return {
    id: slug(title), title: title.replace(/'/g, '’'), artist: artist.replace(/'/g, '’'),
    chords: chords ? chords.split(' ') : [], capo: Number(capo),
    strum: { A, B, W }[strum] || strum || B,
    videos: videos.split(' ').map((v) => { const k = v.indexOf(':'); return { teacher: T[v.slice(0, k)], code: v.slice(k + 1) }; }),
    kind: f.includes('tab') ? 'tab' : f.includes('vid') ? 'video' : 'chords',
    checked: f.includes('ck'), strumSeen: f.includes('sk'), xmas: f.includes('xmas'), note, color: COLORS[i * 3 % 8]
  };
});
// Low E to high E: frets, then fingers
const SHAPES = {
  'Em': ['022000', '.23...'], 'G': ['320003', '21...3'], 'C': ['x32010', '.32.1.'], 'D': ['xx0232', '...132'],
  'Am': ['x02210', '..231.'], 'A': ['x02220', '..123.'], 'E': ['022100', '.231..'], 'F': ['xx3211', '..3211'],
  'Dm': ['xx0231', '...231'], 'Bm': ['x24432', '.13421'], 'Em7': ['022033', '.12.34'], 'Cadd9': ['x32033', '.21.34'],
  'Fmaj7': ['xx3210', '..321.'], 'Dsus4': ['xx0233', '...134'], 'A7sus4': ['x02033', '..1.34'], 'D6/9': ['200200', '2..3..'],
  'D7': ['xx0212', '...213'], 'A7': ['x02020', '..2.3.'], 'E7': ['020100', '.2.1..'], 'G7': ['320001', '32...1'],
  'B7': ['x21202', '.213.4'], 'C7': ['x32310', '.3241.'], 'Cmaj7': ['x32000', '.32...'], 'Am7': ['x02010', '..2.1.'],
  'G/B': ['x20003', '.2...3'], 'Asus2': ['x02200', '..23..'], 'Dsus2': ['xx0230', '...13.'], 'F#m': ['244222', '134111'],
  'F#m11': ['202200', '2.34..'], 'Bb': ['x13331', '.12341'], 'C#m': ['x46654', '.13421'], 'G#m': ['466444', '134111'],
  'F#': ['244322', '134211'], 'B': ['x24442', '.13331'], 'Amaj7': ['x02120', '..213.'], 'Emaj7': ['021100', '.312..']
};
if (typeof module !== 'undefined') module.exports = { LIBRARY, SHAPES };
