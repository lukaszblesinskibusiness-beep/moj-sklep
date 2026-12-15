// ============================================================
//  TWOJE PRODUKTY (sklep jest po angielsku, więc teksty piszemy po angielsku)
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: główne zdjęcie (link) LUB emoji (np. "🧺")
//  - zdjecia:  (opcjonalnie) wszystkie zdjęcia na stronie produktu
//  - autorzy:  (opcjonalnie) podpisy autorów zdjęć
//  - zalety:   (opcjonalnie) punkty „Why buy?” na stronie produktu
//  - opisDlugi: (opcjonalnie) dłuższy opis, akapity „About this toy”
//  - jakUzywac: (opcjonalnie) kroki „How to play”
//  - szczegoly: (opcjonalnie) tabela „Details”: ["nazwa", "wartość"]
//  - faq:       (opcjonalnie) pytania klientów: ["pytanie", "odpowiedź"]
//    Wymiary i wagę dopisz do „szczegoly” dopiero po sprawdzeniu na AliExpress.
//  Linki do AliExpress i ceny zakupu są w pliku dostawcy.js.
// ============================================================
const PRODUKTY = [
  {
    id: 1, nazwa: "Feather Cat Wands (set of 5)", cena: 19.9,
    opis: "A set of 5 colourful feather wands with little bells. Your cat hunts, and you get to play along.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sa22d65b5dffa4a459f965ad669474a0ak.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sa22d65b5dffa4a459f965ad669474a0ak.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S6379a791bdeb426ca316e5b84720e9d7L.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf115cb7d6f1443e6a1a68ce37d3e712b3.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sbdddc4e421164fab828858a412071f18y.jpg", "https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1786777031533-e67a73ccd700?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1744710835733-936ab49ee0b4?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1786777031547-ddd3d03efc9d?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1790180553751-76a25779b98c?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1718975463952-a7ca7d2c7daf?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1572513736580-4ed300379b05?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Piotr Musioł", "Anna Krylova", "Tatyana Rubleva", "Dmytro Koplyk", "Valent Lau", "Amanda Yum (Unsplash)"],
    zalety: [
      "Wakes up the hunter: the feathers move like a real bird, so your cat stalks, jumps and pounces.",
      "Playing together strengthens the bond between you and your cat.",
      "Great exercise for indoor cats that move too little and gain weight easily.",
      "Five different wands in one set, so there is always a fresh one when another wears out.",
      "Light, sturdy sticks and a bell that jingles with every move.",
    ],
    opisDlugi: [
      "Cats are born hunters, and a feather on a wand is the closest thing to a real bird. Each wand has colourful feathers and a small bell, so you can make it flutter, jingle and fly just out of reach.",
      "With five different wands in one set you can switch toys every few days. A 'new' toy keeps your cat curious, and you always have a spare when one gets chewed.",
    ],
    jakUzywac: [
      "Move the feather slowly along the floor, then let it hide behind a chair or a door.",
      "Let it 'fly' in short jumps so your cat has to stalk, wait and pounce.",
      "Let your cat catch it at the end of the game. A successful hunt makes cats calm and happy.",
      "Play 10 to 15 minutes, once or twice a day.",
    ],
    szczegoly: [
      ["In the box", "5 feather wands with bells"],
      ["Materials", "Plastic sticks, feathers, metal bells"],
      ["Best for", "Kittens and adult cats, indoor cats"],
    ],
    faq: [
      ["Can I leave the wand with my cat?", "No. Wands are for playing together. Put them away after play so your cat cannot chew off feathers or the bell."],
      ["What if a feather falls off?", "That happens with wild hunters. You have four more wands in the set, so the fun goes on."],
    ],
  },
  {
    id: 2, nazwa: "Catnip Kicker Pillows (set of 3)", cena: 12.9,
    opis: "Three soft kicker pillows filled with catnip. They wake up even the laziest cats.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S89012a38527c42e4922f8aebb99b6179I.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S89012a38527c42e4922f8aebb99b6179I.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S01fe66d42c8449b193bfddcddfe5128eN.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S8285f7d00e684dd695afc191f7440e7eO.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S4b6a3520c88d4800812068cd9ae02ddfw.jpg", "https://images.unsplash.com/photo-1647235861707-006ae4392464?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1795944366732-c14bd512fd27?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1570450466756-c1c0bc431719?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1736331552081-e716cfe8cf25?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1674424489764-7c5563105c34?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1658374143314-819920e8fc3b?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Akira Cake", "Johan Saenz", "Nina Mercado", "Tatyana Rubleva", "Francesca Pieleanu", "Long Nguyen (Unsplash)"],
    zalety: [
      "Perfect for bunny-kicking with the back legs, your cat's favourite play-fight move.",
      "Catnip gets even lazy and older cats playing again.",
      "Your cat lets off energy on the pillow, not on your hands or furniture.",
      "Three pillows in a set: one for each room, or a spare when one gets worn.",
      "Soft and cuddly, great for hugging and biting.",
    ],
    opisDlugi: [
      "Many cats grab toys with their front paws and kick with their back legs. It is called the bunny kick, and it is how cats play-fight. These pillows are made for exactly that.",
      "Each pillow is filled with catnip, which gets most cats rolling, licking and kicking. You get three, so you can leave one in every room or keep a fresh one in reserve.",
    ],
    jakUzywac: [
      "Give one pillow to your cat and watch: most cats start sniffing and rubbing within a minute.",
      "When your cat starts biting your hands, swap your hand for a pillow.",
      "Keep the spare pillows in a closed bag so the catnip stays fresh longer.",
    ],
    szczegoly: [
      ["In the box", "3 kicker pillows"],
      ["Filling", "Catnip"],
      ["Best for", "Cats that bite hands or kick during play, lazy or older cats"],
    ],
    faq: [
      ["Is catnip safe?", "Yes, catnip is a natural plant that is safe for cats. The effect lasts a few minutes and then fades."],
      ["My cat ignores catnip. Will it still play?", "About one in three cats does not react to catnip. They usually still enjoy the soft pillow for hugging and kicking."],
      ["Is it safe for kittens?", "Very young kittens often do not react to catnip yet. They can still play with the pillow under your eye."],
    ],
  },
  {
    id: 3, nazwa: "Snuffle Mat", cena: 19.9,
    opis: "Hide treats in the soft folds of this round mat. Your cat searches with nose and paws, calms down and never gets bored.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S2a18e58a44234c43bf878c47741836b0d.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S2a18e58a44234c43bf878c47741836b0d.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S02f97d73dbac4522826cde765bd6f63bk.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S883327b71a8a4ae39549bf69834827902.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sac7b5434f3bd490d95c9249d1082ed24r.jpg", "https://images.pexels.com/photos/41356149/pexels-photo-41356149.jpeg?auto=compress&cs=tinysrgb&w=900", "https://images.pexels.com/photos/41356156/pexels-photo-41356156.jpeg?auto=compress&cs=tinysrgb&w=900", "https://images.unsplash.com/photo-1577349516274-37ff88a53627?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1765603732941-1a839b7f1d44?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Helena Jankovičová Kováčová (Pexels)", "Anastasiia Rozumna (Unsplash)", "Zhen Yao (Unsplash)"],
    zalety: [
      "Turns mealtime into a hunt: your cat finds treats with nose and paws, just like in the wild.",
      "Tires the mind, not just the paws. A few minutes of sniffing calms and relaxes your cat.",
      "Helps cats that eat too fast, because every bite has to be found first.",
      "Keeps your cat busy when home alone, reducing boredom and mischief.",
      "Soft to the touch and easy to shake out and refresh.",
    ],
    opisDlugi: [
      "In the wild, cats spend a lot of time searching for food. At home, food just appears in a bowl, and many cats get bored. A snuffle mat gives that searching back.",
      "Hide dry food or treats between the soft folds. Your cat has to use nose and paws to find every piece. Sniffing is calming, so a short session often ends with a relaxed, sleepy cat.",
    ],
    jakUzywac: [
      "Start easy: put a few treats on top of the folds so your cat understands the game.",
      "Next time, hide them deeper between the folds.",
      "Use part of the daily dry food instead of extra treats, so your cat does not gain weight.",
      "Shake out the crumbs after use.",
    ],
    szczegoly: [
      ["Material", "Soft fabric folds"],
      ["Use with", "Dry food and treats"],
      ["Best for", "Fast eaters, bored or anxious cats, cats home alone"],
      ["Care", "Shake out after use"],
    ],
    faq: [
      ["Can I use wet food?", "No, the mat is made for dry food and treats. Wet food would stick to the fabric."],
      ["My cat doesn't get it. What now?", "Most cats learn in 2 or 3 sessions. Start with treats on top, and use a treat your cat really loves."],
      ["Can I leave it out all day?", "Yes, it is fine to leave it on the floor while you are home. If your cat starts chewing the fabric, put it away after meals."],
    ],
  },
  {
    id: 4, nazwa: "Self-Rolling Smart Ball", cena: 19.9,
    opis: "Rolls and bounces on its own, USB rechargeable. Fun for your cat even when you are out.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S145ce078b40941c6bcfa1fa9b187f2f6G.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S145ce078b40941c6bcfa1fa9b187f2f6G.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sa17c712c44cc418f9be62552c815e5caJ.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sd2d8989ffda74e75ae02fd8726e049ddd.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sdb4bb5055c0f4a53b19855161819bda39.jpg", "https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669891340245-5b787bb7fa70?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1516750105099-4b8a83e217ee?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669895968313-ea3eea70e09c?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Edgar Pimenta", "Anastasiya D", "Kim Davies (Unsplash)"],
    zalety: [
      "Play even when you are not home: the ball rolls by itself and changes direction.",
      "Unpredictable movement looks like escaping prey, so your cat gets interested fast.",
      "Lots of exercise for apartment cats.",
      "USB rechargeable: no batteries to buy or replace.",
      "Bounces off furniture and keeps going, so the fun doesn't stop after a minute.",
    ],
    opisDlugi: [
      "The Smart Ball rolls on its own and changes direction when it hits a wall or a sofa. The movement is hard to predict, which is exactly what makes cats chase it.",
      "It charges by USB, so you never have to buy batteries. Turn it on before you leave, and your cat has something to chase while you are out.",
    ],
    jakUzywac: [
      "Charge the ball with the USB cable before the first use.",
      "Switch it on and put it on a flat floor with some free space.",
      "Show it to your cat for the first time while you are home, so you can see how your cat reacts.",
      "Turn it off and charge it when the play session is over.",
    ],
    szczegoly: [
      ["Power", "Built-in battery, USB rechargeable"],
      ["Movement", "Rolls by itself, changes direction on contact"],
      ["Works best on", "Hard floors and low carpets"],
      ["Best for", "Active cats, apartment cats, cats home alone"],
    ],
    faq: [
      ["Does it need an app?", "No. Just turn it on and it starts moving."],
      ["Will it work on a thick carpet?", "It works best on hard floors and low carpets. On a thick carpet it moves more slowly."],
      ["Is it safe for my cat?", "Yes for normal play. As with any toy, check it from time to time and remove it if it gets damaged."],
    ],
  },
  {
    id: 5, nazwa: "Self-Moving Plush Mouse", cena: 19.9,
    opis: "A fluffy mouse that scurries across the floor on its own and changes direction when your cat touches it. USB rechargeable, remote control included.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S8c387832688747ae8b62251fdd372377P.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S8c387832688747ae8b62251fdd372377P.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sc414df9bc43243ccbc2ee50e8c918a99R.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sd9da33bdde38457f83b33d78754f1fcaG.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S2a35cc71a71046abb31269e114b14dc3D.jpg", "https://images.unsplash.com/photo-1573583182942-2091977a2f62?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1573583183199-5b451615c959?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1768042230944-885b8c1482a2?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["lilartsy", "Galina Bogdanova (Unsplash)"],
    zalety: [
      "Moves like a real mouse: it runs, turns and stops, so your cat truly hunts.",
      "Keeps your cat busy when you have no time or are away from home.",
      "Soft plush is safe for teeth and claws.",
      "Charges via USB, no batteries to buy.",
      "The cat favourite from viral online videos.",
    ],
    opisDlugi: [
      "This fluffy mouse runs across the floor, stops and turns, just like a real one. When your cat taps it, it changes direction and runs away again.",
      "The soft plush body is gentle on teeth and claws, and the built-in battery charges by USB. It is a great way to give your cat a real hunt without you holding the toy.",
    ],
    jakUzywac: [
      "Charge the mouse with the USB cable before the first use.",
      "Switch it on and put it on the floor a few steps away from your cat.",
      "Let your cat stalk and catch it. Many cats carry it away like a real prize.",
      "Switch it off when play is over so the battery lasts longer.",
    ],
    szczegoly: [
      ["Power", "Built-in battery, USB rechargeable"],
      ["Material", "Soft plush"],
      ["Movement", "Runs, stops and changes direction when touched"],
      ["In the box", "Mouse, remote control, USB cable"],
      ["Best for", "Hunters of all ages, cats home alone"],
    ],
    faq: [
      ["Is it loud?", "It makes a quiet motor sound while it moves, which many cats find interesting."],
      ["Can my cat break it?", "The mouse is made for play, but strong chewers can damage the plush. Put it away when your cat starts chewing it instead of hunting."],
      ["How long does it run on one charge?", "It depends on how much your cat plays. Charge it after each long play session to be sure."],
    ],
  },
];

// Dane sklepu
const SKLEP = {
  nazwa: "Happy Cat Toys",
  email: "lukaszblesinskibusiness@gmail.com", // e-mail, na który przychodzą zamówienia
  waluta: "eur",
  kosztDostawy: 4.9,
  darmowaDostawaOd: 50.0,
};

// (nie zmieniaj) — pozwala serwerowi płatności odczytać ceny
if (typeof module !== "undefined") module.exports = { PRODUKTY, SKLEP };
