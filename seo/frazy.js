// ============================================================
//  FRAZY Z GOOGLE DLA KAŻDEGO PRODUKTU
//  To słowa, które ludzie wpisują w Google, gdy szukają takiej rzeczy.
//  Używa ich seo/zbuduj.js: w tytule strony, w opisie pod linkiem w Google,
//  w opisach zdjęć, w nagłówku „About this ...” i w linkach „You may also like”.
//
//  - fraza:     najważniejsza fraza (idzie na początek tytułu w Google)
//  - frazy:     dodatkowe frazy (idą do opisu w Google)
//  - kategoria: grupa produktów (do linków „More ...” między podobnymi produktami)
//  - co:        jak nazwać produkt w zdaniu, np. „About this cat water fountain”
//  Nowy produkt bez wpisu tutaj też zadziała, tylko z samą nazwą.
// ============================================================
const KATEGORIE = {
  interaktywne: "Interactive cat toys",
  kocimietka: "Catnip toys",
  laser: "Cat laser toys",
  woda: "Cat water fountains",
  legowiska: "Cat beds, hammocks and trees",
  pielegnacja: "Cat grooming and scratchers",
  zestawy: "Cat toy sets",
};

const FRAZY = {
  1: { fraza: "Feather Wand Cat Toy", frazy: ["cat teaser wand", "interactive cat toy with feathers and bell"], kategoria: "interaktywne", co: "feather wand set" },
  2: { fraza: "Catnip Kicker Toy", frazy: ["catnip pillow", "cat kick toy for lazy indoor cats"], kategoria: "kocimietka", co: "catnip kicker set" },
  3: { fraza: "Cat Snuffle Mat", frazy: ["slow feeder for cats", "cat puzzle feeder and enrichment toy"], kategoria: "interaktywne", co: "snuffle mat" },
  4: { fraza: "Automatic Rolling Ball for Cats", frazy: ["self-rolling cat ball", "interactive cat toy for indoor cats home alone"], kategoria: "interaktywne", co: "smart ball" },
  5: { fraza: "Electric Moving Mouse Cat Toy", frazy: ["remote control mouse for cats", "interactive cat toy"], kategoria: "interaktywne", co: "moving mouse toy" },
  6: { fraza: "Interactive Cat Ball with Tail", frazy: ["automatic cat toy", "self-rolling ball for indoor cats"], kategoria: "interaktywne", co: "smart ball" },
  7: { fraza: "Flopping Cat Toy", frazy: ["moving lobster kicker toy", "interactive plush cat toy"], kategoria: "interaktywne", co: "flopping cat toy" },
  8: { fraza: "Cat Window Hammock", frazy: ["window perch for cats", "suction cup cat bed for windows"], kategoria: "legowiska", co: "window hammock" },
  9: { fraza: "Quiet Cat Water Fountain", frazy: ["cat drinking fountain", "silent pet water dispenser 1.2 L"], kategoria: "woda", co: "cat water fountain" },
  10: { fraza: "Cotton Rope Cat Toys", frazy: ["cat chew toy", "rope toy for kittens"], kategoria: "kocimietka", co: "rope toy set" },
  11: { fraza: "Cat Laser Pointer Toy", frazy: ["rechargeable laser pointer for cats", "LED light projector cat toy"], kategoria: "laser", co: "cat laser pointer" },
  12: { fraza: "Automatic Laser Cat Toy", frazy: ["interactive laser toy for cats", "automatic cat laser for indoor cats"], kategoria: "laser", co: "automatic laser toy" },
  13: { fraza: "Cat Tree with House", frazy: ["small cat tower with scratching post", "cat condo and bed for indoor cats"], kategoria: "legowiska", co: "cat tree" },
  14: { fraza: "Flapping Bird Cat Toy", frazy: ["chirping bird toy for cats", "interactive plush cat toy with catnip"], kategoria: "interaktywne", co: "flapping bird toy" },
  15: { fraza: "Interactive Snake Cat Toy", frazy: ["automatic moving snake for cats", "electric cat toy"], kategoria: "interaktywne", co: "snake toy" },
  16: { fraza: "Cat Laser Collar", frazy: ["self-play laser toy for cats", "rechargeable laser cat toy"], kategoria: "laser", co: "laser collar" },
  17: { fraza: "Hide and Seek Cat Toy", frazy: ["moving feather cat toy", "interactive cat mat"], kategoria: "interaktywne", co: "hide and seek mat" },
  18: { fraza: "Cat Water Fountain 3 L", frazy: ["wireless pet water fountain", "filter-free cat drinking fountain"], kategoria: "woda", co: "cat water fountain" },
  19: { fraza: "Catnip Toys for Cats", frazy: ["organic catnip kicker sticks", "catnip chew toys"], kategoria: "kocimietka", co: "catnip toy pack" },
  20: { fraza: "Mouse Projector Cat Toy", frazy: ["moving mice light projector", "interactive cat toy for indoor cats"], kategoria: "laser", co: "mouse projector" },
  21: { fraza: "Hanging Door Cat Toy", frazy: ["electric mouse teaser for cats", "automatic door frame cat toy"], kategoria: "interaktywne", co: "door hanging toy" },
  22: { fraza: "Butterfly Cat Toy", frazy: ["spinning interactive cat toy", "cat teaser toy for indoor cats"], kategoria: "interaktywne", co: "butterfly toy" },
  23: { fraza: "Cat Self Groomer Arch", frazy: ["cat scratcher and brush", "cat massage arch"], kategoria: "pielegnacja", co: "self-groomer arch" },
  24: { fraza: "Cat Sleeping Bag", frazy: ["warm cave bed for cats", "plush cat bed for winter"], kategoria: "legowiska", co: "cat sleeping bag" },
  25: { fraza: "Cat Tunnel Bed", frazy: ["donut cat bed with tunnel", "plush cat tunnel"], kategoria: "legowiska", co: "tunnel bed" },
  26: { fraza: "Cardboard Cat Scratcher House", frazy: ["cat scratching board", "cardboard cat house"], kategoria: "pielegnacja", co: "scratcher house" },
  27: { fraza: "Cat Hair Remover", frazy: ["reusable pet hair remover for sofa and clothes", "lint roller for cat hair"], kategoria: "pielegnacja", co: "pet hair remover" },
  101: { fraza: "Cat Toy Set for Kittens", frazy: ["feather wand and rope cat toys bundle", "cat toy gift set"], kategoria: "zestawy", co: "toy set" },
  102: { fraza: "Automatic Cat Toy Set", frazy: ["two self-rolling balls for cats home alone", "interactive cat toy bundle"], kategoria: "zestawy", co: "toy set" },
  28: { fraza: "Cat Exercise Wheel", frazy: ["cat running wheel", "quiet cat treadmill for indoor cats"], kategoria: "legowiska", co: "cat wheel" },
  29: { fraza: "Automatic Cat Chase Toy", frazy: ["interactive cat toy with remote control", "cat string track toy for indoor cats"], kategoria: "interaktywne", co: "chase track" },
};

module.exports = { FRAZY, KATEGORIE };
