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
//  - wideo:     (opcjonalnie) krótki film MP4 z folderu wideo/
//  - faq:       (opcjonalnie) pytania klientów: ["pytanie", "odpowiedź"]
//    Wymiary i wagę dopisz do „szczegoly” dopiero po sprawdzeniu na AliExpress.
//  Linki do AliExpress i ceny zakupu są w pliku dostawcy.js.
// ============================================================
const PRODUKTY = [
  {
    id: 1, nazwa: "Feather Cat Wands (set of 5)", cena: 13.9,
    wideo: "wideo/1.mp4",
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
    id: 2, nazwa: "Catnip Kicker Pillows (set of 3)", cena: 13.9,
    wideo: "wideo/kot-2.mp4",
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
    id: 3, nazwa: "Snuffle Mat", cena: 17.9,
    wideo: "wideo/3.mp4",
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
    id: 4, nazwa: "Self-Rolling Smart Ball", cena: 17.9,
    wideo: "wideo/4.mp4",
    opis: "Rolls and bounces on its own, USB rechargeable. Fun for your cat even when you are out.",
    obrazek: "https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669891340245-5b787bb7fa70?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1516750105099-4b8a83e217ee?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669895968313-ea3eea70e09c?w=900&q=80&auto=format&fit=crop"],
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
    id: 5, nazwa: "Self-Moving Plush Mouse", cena: 18.9,
    wideo: "wideo/5.mp4",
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
  {
    id: 6, nazwa: "Tail Chaser Smart Ball", cena: 17.9,
    wideo: "wideo/kot-6.mp4",
    opis: "A smart ball with a fluffy tail that rolls and spins on its own. Your cat chases the tail, the ball changes direction, and the game goes on.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S8d609e625dcf41a2a4a973c41a7a0f95d.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S8d609e625dcf41a2a4a973c41a7a0f95d.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S317f73d8dd9b496fa81cad3fb210abea8.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sc522bc6e54224c2c9614454b89ce0c1ex.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf6c1fd3f2f76415da844360d3acd0953d.jpg"],
    zalety: [
      "The moving tail looks like escaping prey, so even lazy cats start to hunt.",
      "Rolls, spins and changes direction by itself, so your cat never knows where it goes next.",
      "Two speed settings: slow for kittens and older cats, fast for wild hunters.",
      "Keeps your cat busy while you work or relax.",
      "One of the most popular cat toys on TikTok right now.",
    ],
    opisDlugi: [
      "Cats love to chase things that run away. This ball does exactly that: it rolls across the floor while its fluffy tail flicks behind it like a mouse's tail.",
      "When it bumps into furniture it turns and keeps going, so the chase does not stop after a few seconds. Pick the slow speed for a gentle game or the fast speed for a real workout.",
    ],
    jakUzywac: [
      "Switch the ball on and choose a speed.",
      "Put it on the floor a few steps away from your cat.",
      "Let your cat stalk and pounce. Most cats go for the tail first.",
      "Switch it off after play to save battery.",
    ],
    szczegoly: [
      ["Movement", "Rolls and spins by itself, changes direction on contact"],
      ["Speeds", "2 settings"],
      ["Colours", "Blue or orange"],
      ["Best for", "Active cats, bored indoor cats"],
    ],
    faq: [
      ["Is it loud?", "It makes a quiet motor sound while it moves. Most cats get used to it in a few minutes."],
      ["Does it work on carpet?", "It works best on hard floors and low carpets."],
      ["Can my cat chew the tail?", "The tail is made for play. Check it now and then and put the toy away if the tail gets damaged."],
    ],
  },
  {
    id: 7, nazwa: "Flopping Lobster Cat Toy", cena: 13.9,
    wideo: "wideo/7.mp4",
    opis: "A plush lobster that jumps and flops like a live one when your cat taps it. USB rechargeable, no batteries needed.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S8bf60c8860304440b940fd78d2ad0b3au.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S8bf60c8860304440b940fd78d2ad0b3au.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sb26abdb2f39947498eadd42e8c1959d8z.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S0b94373892154c57963c1b2322fbd22dh.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S5eceaf1dd29f4427ba55ae06dd7b899fB.jpg"],
    zalety: [
      "Starts flopping as soon as your cat touches it, just like real prey.",
      "Soft plush: great for hugging, kicking and biting.",
      "USB rechargeable, so no batteries to buy.",
      "Stops by itself when your cat loses interest, saving the battery.",
      "The flopping toy cats go crazy for in viral videos.",
    ],
    opisDlugi: [
      "Inside this soft lobster is a small motor with a touch sensor. When your cat paws or bites it, the lobster starts to jump and wiggle, and your cat's hunting instinct kicks in.",
      "When play is over, it rests on its own. Charge it with the USB cable and it is ready for the next round.",
    ],
    jakUzywac: [
      "Charge the lobster with the USB cable before the first use.",
      "Switch it on and put it near your cat.",
      "Tap it once to show your cat how it moves.",
      "Charge it again when it stops moving.",
    ],
    szczegoly: [
      ["Activation", "Touch and vibration sensor"],
      ["Power", "Built-in battery, USB rechargeable"],
      ["Material", "Soft plush"],
      ["Best for", "Cats that love to kick and wrestle"],
    ],
    faq: [
      ["Can I wash it?", "Wipe it with a damp cloth. Do not put it in water or the washing machine, because there is a motor inside."],
      ["Is it safe for my cat?", "Yes for normal play. Put it away if your cat starts tearing the plush open."],
      ["Will it scare my cat?", "Some cats are surprised the first time. Let your cat sniff it while it is switched off first."],
    ],
  },
  {
    id: 8, nazwa: "Window Hammock for Cats", cena: 46.9,
    wideo: "wideo/8.mp4",
    opis: "A cosy bed that sticks to your window with strong suction cups. Your cat can sunbathe and watch birds all day.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S3a8e34ea400e47beb76cdcd0151a25c3m.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S3a8e34ea400e47beb76cdcd0151a25c3m.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S8d08a201d8ac404293b832cde542eb1eE.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S24f1ec237b6d43139aa52783340ab99eK.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sc9dfd36bbda34efc92df959304c82b03L.jpg"],
    zalety: [
      "Gives your cat the best seat in the house: warm sun and a view of birds outside.",
      "Strong suction cups hold up to 20 kg, so even big cats are safe.",
      "No drilling and no tools: it mounts on the glass in a minute.",
      "Saves space, because it does not take up any room on the floor.",
      "Soft, removable cushion that is easy to keep clean.",
    ],
    opisDlugi: [
      "Cats love high places and sunny spots. A window hammock gives them both, and it keeps them away from your shelves and kitchen counters.",
      "The bed attaches to a clean window with large suction cups and holds up to 20 kg. Many cats spend hours there every day, watching birds and napping in the sun.",
    ],
    jakUzywac: [
      "Clean the glass and the suction cups with water. Do not use oily cleaners.",
      "Press the suction cups firmly onto the window and lock them.",
      "Push down on the bed with your hand to check it holds.",
      "Put a treat on it so your cat finds the new spot.",
    ],
    szczegoly: [
      ["Size", "Oval, about 50 x 36 cm"],
      ["Max load", "20 kg (static)"],
      ["Mounting", "Suction cups, no drilling"],
      ["Best for", "Indoor cats, sun lovers, bird watchers"],
    ],
    faq: [
      ["Will it fall off?", "On clean, smooth glass the suction cups hold very well. Check them every few weeks and press them on again."],
      ["Does it work on any window?", "It needs smooth glass. It does not hold on frosted, textured or dirty glass, or on walls."],
      ["Can two cats use it?", "Yes, if they fit on it and weigh 20 kg or less together."],
    ],
  },
  {
    id: 9, nazwa: "Quiet Cat Water Fountain 1.2 L", cena: 26.9,
    wideo: "wideo/kot-9.mp4",
    opis: "Fresh, flowing water all day. Cats drink more from running water, which is good for their kidneys. Quiet pump, USB powered.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sb6e4aa86a2ec4592b77bf1cf3cf00e8du.png",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sb6e4aa86a2ec4592b77bf1cf3cf00e8du.png", "https://ae-pic-a1.aliexpress-media.com/kf/S3ddbe6b2a6194c0981042f60e4f7c813A.png", "https://ae-pic-a1.aliexpress-media.com/kf/S8ed28b2661fb41adb16d16c9daac6f25n.png", "https://ae-pic-a1.aliexpress-media.com/kf/S8f551a3e689a4bb784414e33e1ac4130W.png"],
    zalety: [
      "Moving water attracts cats, so they drink more, which helps their kidneys and bladder.",
      "Filter foam catches hair and dirt, so the water stays clean longer.",
      "Quiet pump that will not keep you up at night.",
      "USB powered: plug it into any USB charger.",
      "1.2 litres: enough water for one cat for several days.",
    ],
    opisDlugi: [
      "Many cats do not drink enough from a still bowl. In the wild, running water is fresh water, so cats are drawn to it. A fountain keeps the water moving and makes your cat want to drink.",
      "The filter foam traps hair and food bits. Top it up when it gets low and clean it once a week.",
    ],
    jakUzywac: [
      "Rinse all parts and fill the fountain with fresh water.",
      "Plug the USB cable into a phone charger or power bank.",
      "Top up the water before it gets too low, so the pump does not run dry.",
      "Clean the bowl and rinse the filter foam once a week.",
    ],
    szczegoly: [
      ["Capacity", "1.2 litres"],
      ["Power", "USB (charger not included)"],
      ["Filter", "Filter foam"],
      ["Best for", "Cats that drink too little, households with 1 to 2 cats"],
    ],
    faq: [
      ["How often do I change the water?", "Top it up every day or two, and change all of it once a week when you clean the fountain."],
      ["Is it loud?", "The pump is quiet. If it gets louder, the water level is too low or the pump needs cleaning."],
      ["Do I need a special charger?", "No, any USB phone charger works."],
    ],
  },
  {
    id: 10, nazwa: "Cotton Rope Toys (set of 3)", cena: 8.9,
    wideo: "wideo/kot-10.mp4",
    opis: "Three colourful knotted rope toys made of cotton. Great for biting, kicking and carrying around.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Scb3a39d626bc47d18fbe5b28cff0f0f7z.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Scb3a39d626bc47d18fbe5b28cff0f0f7z.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sb23e514034004e1a9918bc8d96599989N.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sd0db286934044e498d8ace67cda9d802m.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sbec780a589bb4c24ac197d92e38363f7n.jpg"],
    zalety: [
      "Cotton rope is perfect for biting and helps clean teeth while your cat plays.",
      "Light enough to carry and toss, so your cat can play alone.",
      "Three toys in a set: one for each room.",
      "Bright colours that catch your cat's eye.",
      "Great value add-on to any order.",
    ],
    opisDlugi: [
      "Simple toys are often the favourites. These knotted cotton ropes are soft to bite, easy to grab with the paws and fun to kick.",
      "Leave them around the house and your cat will find a new one to play with every day.",
    ],
    jakUzywac: [
      "Drag a rope slowly across the floor to start the game.",
      "Toss it so your cat can chase and catch it.",
      "Check the ropes from time to time and replace them when they start to fray.",
    ],
    szczegoly: [
      ["In the box", "3 rope toys, random colours"],
      ["Material", "Cotton rope"],
      ["Size", "About 15 cm each"],
      ["Best for", "Chewers and kickers, kittens"],
    ],
    faq: [
      ["Can I wash them?", "Yes, wash them by hand in warm water and let them dry."],
      ["Are they safe?", "Yes for play. Throw a rope away when it starts to fray, so your cat does not swallow loose threads."],
      ["Which colours will I get?", "Colours are random and come in bright mixed shades."],
    ],
  },
  {
    id: 11, nazwa: "Paw Laser Projector (5 patterns)", cena: 13.9,
    wideo: "wideo/11.mp4",
    opis: "A paw-shaped light projector with 5 patterns, including a running mouse. USB rechargeable, fits on your keyring.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S8f96b42941db481088934600402d52c6N.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S8f96b42941db481088934600402d52c6N.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S5d71f064db11438986b675d76e741bc9c.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Se79bf46ba74042efacfd980b959e2b71G.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S3614a5c034874577913a86a52279b18b6.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf337ec969820419b8ebad33b0a1f131ah.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S00ea4c647393456295be8cbfb9983e27E.jpg"],
    zalety: [
      "5 patterns in one toy: mouse, fish, butterfly, star and smiley face.",
      "Turn the wheel to change the shape, so the game never gets boring.",
      "USB rechargeable: no batteries to buy.",
      "Small paw design with a keyring, always at hand.",
      "Lets you play with your cat from the sofa.",
    ],
    opisDlugi: [
      "Cats can't resist a light that runs away. Point the paw at the floor or wall and watch your cat stalk, chase and jump after the little mouse.",
      "It is a quick way to give an indoor cat real exercise. Five minutes of chasing is often enough for a tired, happy cat.",
    ],
    jakUzywac: [
      "Charge the toy with the USB cable before first use.",
      "Choose a pattern with the wheel and press the button.",
      "Move the light slowly along the floor and walls, like escaping prey.",
      "Never shine the light into the eyes of your cat, other pets or people.",
      "End every game by letting your cat catch a real toy or a treat, so the hunt feels finished.",
    ],
    szczegoly: [
      ["In the box", "1 paw projector, USB charging cable"],
      ["Patterns", "5: mouse, fish, butterfly, star, smiley face"],
      ["Power", "Built-in rechargeable battery, USB"],
      ["Size and weight", "About 5 x 5 cm, 40 g"],
      ["Colour", "White and pink or black"],
    ],
    faq: [
      ["Is it safe for my cat?", "Yes, when used correctly. Never point it at the eyes and keep it away from children."],
      ["Why should my cat catch something at the end?", "A light can never be caught. Ending with a real toy or a treat stops your cat from feeling frustrated."],
      ["How long does one charge last?", "Many play sessions. Recharge it with the USB cable when the light gets weaker."],
    ],
  },
  {
    id: 12, nazwa: "Automatic Laser Cat Toy", cena: 44.9,
    wideo: "wideo/kot-12.mp4",
    opis: "Stands on the floor and projects a moving laser path that your cat chases on its own. 3 modes, auto shut-off.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sfc6a4f7de1714eeb8092788d4507fa90q.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sfc6a4f7de1714eeb8092788d4507fa90q.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S16eae996e29648bf9abe0a98dc29ebcfY.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf7ceec2b7a0f4c1280f6eb03d68a1a7cI.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S01cdf40561df4e38a05b6c95df229ab9D.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9ee0774cf43046f6acdeeca15369eb2eM.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sd34dd483830c4439b3c77ce1872c7b612.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9afac58d0b3549f8ae9a5d4808294cc3l.jpg"],
    zalety: [
      "Plays with your cat on its own: put it on a shelf or the floor and switch it on.",
      "The light moves randomly across the floor, so your cat never knows where it goes next.",
      "3 modes: fast, slow and a handheld mode for playing together.",
      "Turns itself off automatically, so it never runs all day.",
      "Works on USB power or 4 AA batteries.",
    ],
    opisDlugi: [
      "Indoor cats need to hunt, even when you are busy. This little tower projects a moving light onto the floor in front of it, and your cat runs, pounces and swats at it with its paws.",
      "In the timer mode it starts by itself every few hours for short play sessions, so your cat gets exercise while you are at work.",
    ],
    jakUzywac: [
      "Put the toy on the floor or a low shelf in an open space, away from stairs and fragile things.",
      "Connect the USB cable or put in 4 AA batteries.",
      "Choose a mode with the button: fast, slow, or handheld.",
      "Never let the light shine into eyes. Do not leave very young kittens alone with it.",
      "After the game, give your cat a real toy or a treat to catch, so the hunt feels finished.",
    ],
    szczegoly: [
      ["In the box", "1 automatic laser toy, USB cable"],
      ["Modes", "Fast (15 min), timer (every 2 hours, up to 12 hours), handheld"],
      ["Power", "USB cable or 4 x AA batteries (not included)"],
      ["Projection", "Adjustable angle, moving light on the floor"],
      ["Best for", "Indoor cats, cats home alone during the day"],
    ],
    faq: [
      ["Does it work when I am not home?", "Yes. In the timer mode it plays for a short time every 2 hours and turns off after 12 hours."],
      ["Is the laser safe?", "It uses a low-power light. Place it so the light points at the floor, not at eye level, and never look into it."],
      ["Do I need batteries?", "No, you can use the USB cable. Batteries (4 x AA) are only needed if you want to use it without a cable."],
    ],
  },
  {
    id: 13, nazwa: "Tree Trunk Cat Tree with Cosy House", cena: 82.9,
    wideo: "wideo/13.mp4",
    opis: "A 53 cm cat tree that looks like a tree trunk, with a cosy hideaway, a soft bed on top, jute scratching posts and hanging play balls. Brown and green.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S6f0c676f71924bdc8b902bf6dc5b53d7b.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S6f0c676f71924bdc8b902bf6dc5b53d7b.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sb11bf34beb274ae997fba8e2afb4be23E.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sb554348cd4c947689fedd955931e681e8.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S96d11b84586d4598a108e64b73847e02M.jpg"],
    zalety: [
      "Looks like a little forest tree, so it fits nicely into your living room.",
      "A cosy hideaway where your cat can hide, nap and feel safe.",
      "Jute scratching posts save your sofa and keep claws healthy.",
      "Hanging balls for quick play between naps.",
      "Ships from a European warehouse, so it arrives fast.",
    ],
    opisDlugi: [
      "Cats love to hide, scratch and watch the room from a safe spot. This tree trunk cat tree gives them all three in one compact piece of furniture.",
      "The house in the trunk is a quiet hideaway, the bed on top is a soft lookout, and the jute posts are made for scratching. At 53 cm it is a great fit for kittens, smaller cats and flats with little space.",
    ],
    jakUzywac: [
      "Assemble the tree with the included parts and tighten all screws.",
      "Put it on a flat floor near a window or where your family spends time.",
      "Rub a little catnip on the jute posts or put a treat in the house to make it interesting.",
      "Check the screws every few weeks and tighten them if needed.",
    ],
    szczegoly: [
      ["Height", "About 53 cm"],
      ["Features", "Cat house, top bed, jute scratching posts, hanging play balls"],
      ["Colour", "Brown and green"],
      ["Best for", "Kittens, small and medium cats, smaller flats"],
    ],
    faq: [
      ["Is it hard to assemble?", "No. It comes with simple instructions and the parts you need. It takes about 15 to 20 minutes."],
      ["Is it big enough for a large cat?", "It is a compact tree, about 53 cm tall. It is best for kittens and small to medium cats."],
      ["How long does delivery take?", "It ships from a warehouse in Europe, so it usually arrives within a few working days."],
    ],
  },
  {
    id: 14, nazwa: "Flapping Sparrow Cat Toy", cena: 17.9,
    wideo: "wideo/14.mp4",
    opis: "A soft plush sparrow that flaps its wings and chirps like a real bird when your cat touches it. USB rechargeable, with catnip inside.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Se5bbd1a695774f52aa27898e552f41d46.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Se5bbd1a695774f52aa27898e552f41d46.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S956988d23fdd4c50a43ca2659fa08e57Z.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9311423c948647b79502e06feb10acc2P.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sbcde451d10494e23a9fcb506a6c40aa3m.jpg"],
    zalety: [
      "Flaps its wings like a real bird, so your cat's hunting instinct kicks in at once.",
      "Soft, bite-resistant plush for hugging, kicking and biting.",
      "Keeps your cat busy on its own when you are working or out.",
      "USB rechargeable, so there are no batteries to buy.",
      "One of the most loved cat toys online, with over 10,000 sold.",
    ],
    opisDlugi: [
      "Birds are the prey cats dream about. This plush sparrow flaps its wings, so it looks alive, and even calm cats get curious.",
      "It is soft and made to be grabbed, kicked and carried around, just like a real catch.",
    ],
    jakUzywac: [
      "Put the sparrow on the floor near your cat.",
      "Make it flap once so your cat sees it move.",
      "Let your cat stalk and catch it.",
      "Check the toy from time to time and put it away if it gets damaged.",
    ],
    szczegoly: [
      ["Material", "Soft plush with catnip"],
      ["Movement", "Flapping wings and chirping sounds, 3 modes"],
      ["Power", "Built-in battery, USB rechargeable"],
      ["Best for", "Hunters of all ages, bored indoor cats"],
    ],
    faq: [
      ["Can it fly?", "No. It flaps its wings on the spot, which is exactly what makes cats pounce."],
      ["Is it safe?", "Yes for normal play. Put it away if your cat starts tearing the plush open."],
    ],
  },
  {
    id: 15, nazwa: "Smart Wiggle Snake Cat Toy", cena: 26.9,
    wideo: "wideo/15.mp4",
    opis: "An electronic snake that wiggles across the floor, avoids obstacles and starts when your cat touches it. USB rechargeable.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sc87c4b79f9774dfba1bcf0673fbb9c9fZ.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sc87c4b79f9774dfba1bcf0673fbb9c9fZ.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S440e354aefe54ad6932782edcd8d2f34k.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9b637c6038ea4070878f764f3c701c97o.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S6890af8a00b64e75b48d0ea0846e7fd0a.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S0e70241959fe4d64967db63e53a14ab2Z.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sdb409bee890148c890e645953b5792ebe.jpeg"],
    zalety: [
      "Wiggles like a real worm or snake, so your cat cannot resist chasing it.",
      "Smart sensor: it starts moving when touched and goes around obstacles.",
      "USB rechargeable, so there are no batteries to buy.",
      "Great exercise for indoor cats while you are busy.",
      "Very popular with cat owners, with thousands sold.",
    ],
    opisDlugi: [
      "Cats love prey that wriggles and escapes. This little snake moves in unpredictable wiggles across the floor and changes direction when it hits a wall or furniture.",
      "Touch it and it comes to life. Charge it by USB and it is ready for the next chase.",
    ],
    jakUzywac: [
      "Charge the snake with the USB cable before the first use.",
      "Switch it on and put it on a flat floor.",
      "Let your cat discover it. A gentle tap makes it move again.",
      "Switch it off after play to save the battery.",
    ],
    szczegoly: [
      ["Power", "Built-in battery, USB rechargeable"],
      ["Movement", "Wiggles, senses touch, avoids obstacles"],
      ["Works best on", "Hard floors and low carpets"],
      ["Best for", "Active cats, cats home alone"],
    ],
    faq: [
      ["Will it scare my cat?", "Some cats are surprised the first time. Let your cat sniff it while it is switched off first."],
      ["Does it work on carpet?", "It works best on hard floors and low carpets."],
    ],
  },
  {
    id: 16, nazwa: "Laser Play Collar for Cats", cena: 13.9,
    wideo: "wideo/16.mp4",
    opis: "A light, adjustable collar with a small built-in light pointer. Your cat chases the dot it makes itself. USB rechargeable.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S705f58fcde104fe4bb4a3b9381da916eO.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S705f58fcde104fe4bb4a3b9381da916eO.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S8670729cc56741238538d452cbbd59f7p.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S45127ac696c241ffbd7f3a4b9ea68314a.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf5b60778d4044b38892775d5eca7ce01U.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf12fe661dcb04236b6213dcbe2579887q.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Scad48d4474734257a759e61e38ea4714H.jpg"],
    zalety: [
      "Your cat plays with itself: every move of the head moves the light dot.",
      "Light and adjustable, fits most cats.",
      "USB rechargeable, no batteries needed.",
      "A fun, new way to get lazy cats moving.",
    ],
    opisDlugi: [
      "The small pointer sits on the collar and projects a light dot onto the floor in front of your cat. When your cat moves, the dot moves too, and the chase begins.",
      "Use it for short play sessions while you are at home, then take the collar off.",
    ],
    jakUzywac: [
      "Charge the pointer with the USB cable.",
      "Put the collar on loosely: two fingers should fit underneath.",
      "Switch it on and watch your cat play for 10 to 15 minutes.",
      "Use it only while you are watching, and take it off after play.",
    ],
    szczegoly: [
      ["Power", "Built-in battery, USB rechargeable"],
      ["Size", "Adjustable collar"],
      ["Best for", "Lazy or bored indoor cats"],
    ],
    faq: [
      ["Is it safe for my cat's eyes?", "The light points down at the floor in front of your cat. Use it only under supervision and never point it at eyes."],
      ["Can my cat wear it all day?", "No. It is a toy for short play sessions while you are watching. Take it off after play."],
    ],
  },
  {
    id: 17, nazwa: "Hide & Seek Feather Mat", cena: 26.9,
    wideo: "wideo/17.mp4",
    opis: "A feather spins and hides under a soft fish-print cover. Your cat sees it move, pounces and digs to catch it. USB-C rechargeable.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S801ae476879f4ac2b0bca94f1b98ad58H.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S801ae476879f4ac2b0bca94f1b98ad58H.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sa60370e3e9db48e49fa6164d746910f4S.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S704e0b547d1a4db29f7da7dbde0bbb18k.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S4931e4a00def474a9234b642c92a1143N.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S34708dec64264fd893dd05788199e30du.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S4419554eb7b949b48a10204ea0e08a340.jpg"],
    zalety: [
      "Hide-and-seek hunting: the feather pops out and disappears under the cover, just like a mouse under leaves.",
      "Moves in an unpredictable 360° pattern, so your cat never knows where it shows up next.",
      "Keeps your cat busy on its own while you work or relax.",
      "USB-C rechargeable: no batteries to buy.",
      "Soft cover with a fun fish and starfish print, easy to take off.",
    ],
    opisDlugi: [
      "Cats love what they can only half see. In this toy a feather spins around under a soft cover, peeks out at the edges and slips away again. Your cat pounces, digs under the fabric and tries to catch it.",
      "Put it on the floor, switch it on and watch your cat turn into a little hunter. It is a great way to give indoor cats exercise and fun even when you have no time to play.",
    ],
    jakUzywac: [
      "Charge the toy with the USB-C cable before the first use.",
      "Put the base on a flat floor and lay the cover over it.",
      "Switch it on and let your cat discover the moving feather.",
      "Switch it off after play and check the feather from time to time.",
    ],
    szczegoly: [
      ["In the box", "Motor base with feather, fish-print cover, USB-C cable"],
      ["Power", "Built-in battery, USB-C rechargeable"],
      ["Movement", "Feather spins 360° in a random pattern under the cover"],
      ["Best for", "Indoor cats, bored cats, cats home alone"],
    ],
    faq: [
      ["Can I wash the cover?", "Take the cover off the base and wash it gently by hand. Never put the base with the motor in water."],
      ["Is it loud?", "It makes a quiet motor sound while the feather moves. Most cats find it interesting."],
      ["What if the feather gets worn?", "Feathers wear out with wild hunters. Put the toy away when the feather is damaged so your cat does not swallow pieces."],
    ],
  },
  {
    id: 18, nazwa: "Smart Fresh Water Fountain 3 L", cena: 74.9,
    wideo: "wideo/kot-18.mp4",
    opis: "Always fresh water: a separate tank for clean water and one for used water, so dirty water never goes back into the bowl. No filters, wireless and rechargeable.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S07fcfa72c89343289fa3c4cdea09629cb.png",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S07fcfa72c89343289fa3c4cdea09629cb.png", "https://ae-pic-a1.aliexpress-media.com/kf/Sf597f6baa1c0455fb292f40df9785d93s.png", "https://ae-pic-a1.aliexpress-media.com/kf/S33434337763f4f5e8ec371fc65831903W.png", "https://ae-pic-a1.aliexpress-media.com/kf/Sbef8ed4c5620406d84e5b145e7d8fb7cD.png", "https://ae-pic-a1.aliexpress-media.com/kf/Sc7ceb5fd2ff344febf7d49f9ddcc60eeZ.png", "https://ae-pic-a1.aliexpress-media.com/kf/S7a5da6a2a6fc4cbe84a90ef78a938c3dn.png", "https://ae-pic-a1.aliexpress-media.com/kf/S59b356aa1f4242b19415b7fccab1eb0aX.jpg"],
    zalety: [
      "Used water never goes back into the bowl: clean water and waste water are kept in separate tanks.",
      "Refills the bowl with fresh water by itself.",
      "No filters to buy or replace.",
      "Wireless with a rechargeable battery: put it anywhere, no cable on the floor.",
      "3-litre tank: fresh water for days, even when you are away.",
    ],
    opisDlugi: [
      "In a normal fountain the same water goes round and round, together with hair, food crumbs and saliva. This fountain works differently: fresh water comes from the clean tank, and used water goes into a separate tank.",
      "It runs on a built-in rechargeable battery, so you can put it wherever your cat likes to drink. You only refill the clean tank and empty the used water from time to time.",
    ],
    jakUzywac: [
      "Charge the fountain and rinse the bowl and tanks.",
      "Fill the clean water tank and put the fountain where your cat likes to drink.",
      "Show your cat the bowl. Most cats start drinking within a day.",
      "Refill the clean tank and empty the used water when needed.",
    ],
    szczegoly: [
      ["Capacity", "3 litres"],
      ["System", "Separate tanks for clean and used water, automatic refill"],
      ["Filter", "Not needed"],
      ["Power", "Wireless, built-in rechargeable battery"],
      ["Best for", "Cats that drink too little, owners who are often away"],
    ],
    faq: [
      ["Do I need to buy filters?", "No. Used water goes to a separate tank instead of being filtered and reused."],
      ["How often do I refill it?", "It depends on how much your cat drinks. With one cat a full tank usually lasts several days."],
      ["How do I clean it?", "Rinse the bowl and tanks with warm water about once a week."],
    ],
  },
  {
    id: 19, nazwa: "Catnip Pre-Rolls Pack (3 kicker sticks)", cena: 17.9,
    wideo: "wideo/19.mp4",
    opis: "A funny fabric pack with 3 soft sticks filled with organic catnip. Your cat bites, kicks and hugs them, and you get the best photos.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S92cc6748258a448fb94204e55a17e9bd5.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S92cc6748258a448fb94204e55a17e9bd5.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S0beaa8d5078b44d5ac0403e746d1d03aL.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Scea835692e0c4b7a97b1cc8bb06ce01ay.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S51c8c4117283438bab34eb696ae22021N.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9ff8773cd59a4edba01c5ac08e0e23d1q.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S5d359734d8484e23b4fd2f1ab9603396k.jpg"],
    zalety: [
      "Filled with natural catnip that wakes up even lazy cats.",
      "3 soft sticks plus a fabric pack your cat can play with too.",
      "Perfect size for biting, hugging and bunny-kicking.",
      "A funny gift idea that makes great photos and videos.",
    ],
    opisDlugi: [
      "This playful set looks like a little pack of 'pre-rolls', but inside each soft stick is natural catnip. Most cats start sniffing, licking and rolling within a minute.",
      "The sticks are just the right size to grab with the front paws and kick with the back legs. Keep one out and the rest in the pack so the catnip stays fresh.",
    ],
    jakUzywac: [
      "Give your cat one stick and watch the fun start.",
      "Keep the other sticks in the closed pack so the catnip stays fresh longer.",
      "Swap sticks every few days to keep the toy interesting.",
      "Check the sticks from time to time and replace them when the fabric gets damaged.",
    ],
    szczegoly: [
      ["In the box", "1 fabric pack and 3 catnip sticks"],
      ["Filling", "Natural catnip"],
      ["Best for", "Cats that love to bite and kick, catnip lovers"],
    ],
    faq: [
      ["Is catnip safe?", "Yes, catnip is a natural plant that is safe for cats. The effect lasts a few minutes and then fades."],
      ["My cat ignores catnip. Will it still play?", "About one in three cats does not react to catnip. Many still enjoy the soft sticks for biting and kicking."],
    ],
  },
  {
    id: 20, nazwa: "Mouse Projector Cat Toy (cat head)", cena: 39.9,
    wideo: "wideo/20.mp4",
    opis: "A cute cat-head projector that shows animated mice popping out of glowing holes on your floor. Your cat stalks, chases and pounces. USB powered.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S9881ca32c6ea484297c151faf35ff53dA.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S9881ca32c6ea484297c151faf35ff53dA.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Scbf8fc9b68504ef7922a0eb29fe2768eH.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S45ad0daeec104e42a44bd4238666289ci.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sae1aa3b8e51a490fb79bbaa1dfe2a091Z.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S4bcf47a8cb374ef2bffbc79bbd885d70v.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S80958cc501f64df18a03466c7a056401g.jpg"],
    zalety: [
      "Animated mice pop up, scurry and disappear into glowing holes, just like real prey.",
      "Keeps indoor cats moving and busy, even when you are not playing with them.",
      "Works on hardwood floors and low-pile carpet.",
      "Cute cat-head design that looks nice in any room.",
    ],
    opisDlugi: [
      "Cats are hunters, and nothing wakes up that instinct like a mouse that suddenly appears and runs away. This projector shows moving mice on the floor that pop out of glowing portals, run a few steps and vanish again.",
      "Your cat never knows where the next mouse will appear, so it keeps stalking, chasing and pouncing. A great way to burn extra energy on rainy days and in the evening.",
    ],
    jakUzywac: [
      "Place the projector on the floor and plug it in with the USB cable.",
      "Dim the lights a little, so the mice are easy to see.",
      "Turn it on and let your cat chase the mice.",
      "Keep play sessions short and switch it off afterwards, so the toy stays exciting.",
    ],
    szczegoly: [
      ["Power", "USB, 5 V (plug-in)"],
      ["Projection", "Animated mice and glowing holes on the floor"],
      ["Best for", "Indoor cats and kittens that love to hunt"],
    ],
    faq: [
      ["Is the light safe for my cat's eyes?", "It is a soft LED projection on the floor, not a laser. Still, do not let your cat stare into the lens up close."],
      ["Does it need batteries?", "No. It is powered by a USB cable, so it never runs out in the middle of play."],
    ],
  },
  {
    id: 21, nazwa: "Door Hanging Mouse Teaser (electric)", cena: 34.9,
    wideo: "wideo/21.mp4",
    opis: "An electric toy that hangs on any door frame and makes a plush mouse jump, shake and dance on a string. USB rechargeable, 3 mice included.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sdea475db25764c85b74bfc5923dc80c4H.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sdea475db25764c85b74bfc5923dc80c4H.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S1da5a9669eee40fd906a61498f82c7c1q.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S2716c8c6fa764787baf67c80b0d6fc46r.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9819c9886f15422b87ef2d0986098f26G.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Scb8ab5688dfd4c0996ae46891c6e259dn.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S61ce4edb3c0f448f9df9aa300c2b5935Z.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sa7b8e9287a9f4939bb577d1df14fea4ak.jpg"],
    zalety: [
      "The mouse moves up and down, shakes and jumps by itself, so your cat jumps, stretches and swats like a real hunter.",
      "Hangs on a standard door frame in seconds: no drilling, no tools.",
      "Keeps your cat busy while you work, cook or relax.",
      "3 plush mice in the box, so you always have a spare.",
      "USB rechargeable: no batteries to buy.",
    ],
    opisDlugi: [
      "Cats love prey that dangles just out of reach. This toy clips onto the top of a door and moves a plush mouse on a string: up and down, shaking and jumping, so your cat never knows what comes next.",
      "It is a great way to get indoor cats jumping and stretching. Switch it on with one press, and your cat gets a real workout without you holding a wand.",
    ],
    jakUzywac: [
      "Charge the toy with the USB cable before the first use.",
      "Open the hook and clip it onto the top of the door.",
      "Attach one of the plush mice to the string.",
      "Press the button and let your cat jump and catch it.",
      "Switch it off after play and keep the door from closing on the toy.",
    ],
    szczegoly: [
      ["In the box", "Door toy, 3 plush mice, USB cable"],
      ["Movement", "Up and down, shaking and jumping"],
      ["Power", "Built-in battery, USB rechargeable"],
      ["Mounting", "Clips onto a standard door, no drilling"],
      ["Best for", "Active and young cats, cats that love to jump"],
    ],
    faq: [
      ["Will it damage my door?", "No. It clips onto the top edge of the door with a soft hook, without screws or glue."],
      ["Can I leave my cat alone with it?", "Play together at first. Put it away when you leave home, because cats can tangle themselves in strings."],
      ["Does it fit every door?", "It is made for standard interior doors. Check that the door can stay open while the toy is on it."],
    ],
  },
  {
    id: 22, nazwa: "Spinning Butterfly Cat Toy", cena: 14.9,
    wideo: "wideo/22.mp4",
    opis: "A colourful butterfly flies in circles around a flower on a springy wire. Your cat watches, swats and jumps, even when you are busy.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S4e458de9fab24589b82bb33448ce24950.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S4e458de9fab24589b82bb33448ce24950.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Saac12fe80c35426e848d68d2addbb49ar.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S32bb3628651746aaa1e77f24cbd177c1v.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S2a112aa912624483b79c2bd1b59a52fcJ.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S39e022ecf05d41518ce82c306155eed9m.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S8b1b61a6b93c47ea8af6f78451f13102X.jpg"],
    zalety: [
      "The butterfly circles 360 degrees around the flower, just like a real insect.",
      "The springy wire bounces when your cat swats it, so the game keeps going.",
      "Keeps your cat busy on its own, without you holding a wand.",
      "Small and light: put it on the floor, a table or a windowsill.",
      "Fun to watch for you, too.",
    ],
    opisDlugi: [
      "Cats can't resist things that fly. This toy has a little butterfly on a thin, springy wire that spins around a flower base. It moves fast enough to be exciting, and close enough for your cat to catch.",
      "When your cat swats it, the wire bends and bounces back, and the butterfly keeps flying. It is a simple way to get a bored indoor cat watching, jumping and playing.",
    ],
    jakUzywac: [
      "Put the flower on a flat floor with some free space around it.",
      "Switch it on and step back.",
      "Let your cat watch, stalk and swat the butterfly.",
      "Switch it off after play so it stays exciting next time.",
    ],
    szczegoly: [
      ["Movement", "Butterfly circles 360 degrees around the flower"],
      ["Topper", "Butterfly on a springy wire"],
      ["Best for", "Curious cats and kittens, cats that love birds and insects"],
    ],
    faq: [
      ["Is it safe for my cat?", "Yes for normal play. Check the wire and the butterfly from time to time and put the toy away if it gets damaged."],
      ["Will my cat break it?", "The springy wire is made to be swatted. Very rough cats can bend it, so play together at first."],
    ],
  },
  {
    id: 23, nazwa: "Arch Self-Groomer & Scratcher", cena: 24.9,
    wideo: "wideo/23.mp4",
    opis: "A brush arch your cat walks through to scratch, massage and groom itself. The base is a scratching pad, and loose hair stays on the bristles, not on your sofa.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sc15f0c12fc5d47adb513a6841a44ec910.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sc15f0c12fc5d47adb513a6841a44ec910.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S2aa2e3d0c24c4d37bdb6e3e89655d4f61.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sa9e3d7017f804dfbb398d2b207d34af5G.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S35d928b7f250445ab534e441c9cdeb9ew.jpg"],
    zalety: [
      "Your cat grooms itself: it rubs its back and cheeks on the soft bristles whenever it likes.",
      "Catches loose hair, so you find less fur on the sofa, bed and clothes.",
      "Scratching pad in the base saves your furniture and carpets.",
      "Feels like a massage, many cats walk through it again and again.",
      "Simple to set up: no batteries, no tools.",
    ],
    opisDlugi: [
      "Cats love to rub against corners, legs and door frames. This arch gives them a better place to do it. The bristles brush the back, sides and cheeks every time your cat walks through.",
      "Loose hair stays on the brush instead of on your furniture, and the scratching pad in the base gives claws something better than your sofa. Rub a little catnip on the base to get shy cats interested.",
    ],
    jakUzywac: [
      "Click the arch into the base.",
      "Put it in a place your cat passes often, for example next to its bed or bowl.",
      "Sprinkle a little catnip on the pad to make it more interesting.",
      "Pull the collected hair off the bristles from time to time.",
    ],
    szczegoly: [
      ["Size", "About 36 x 28.5 cm base, 33 cm high"],
      ["Parts", "Brush arch and round scratching pad base"],
      ["Best for", "Cats that shed a lot, cats that love to rub and scratch"],
    ],
    faq: [
      ["Is it good for long-haired cats?", "Yes. It brushes off loose hair, but long-haired cats still need regular brushing by you."],
      ["My cat ignores it. What can I do?", "Put it where your cat already rubs, and sprinkle some catnip on the base. Most cats try it within a few days."],
    ],
  },
  {
    id: 24, nazwa: "Cosy Cat Sleeping Bag", cena: 34.9,
    wideo: "wideo/24.mp4",
    opis: "A soft, plush sleeping bag your cat can crawl into. Warm and safe on cold winter days, and it folds back into an open bed.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S31ce628b205245859605462f8f0dcc4eD.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S31ce628b205245859605462f8f0dcc4eD.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sd3cf4773e27945b5a637bb289f8e7405f.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S5cc0bb47198844e298e249077acfa0a3s.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S36f838e057954285a51440be09b266642.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9652796d3d9c46b7a1ddceda585a6004z.jpg"],
    zalety: [
      "Cats love to hide and burrow: inside the bag your cat feels safe and calm.",
      "Thick plush lining keeps your cat warm on cold days and nights.",
      "Use it as a closed cave or fold the edge back for an open bed.",
      "Light and soft, easy to move to the sofa, a sunny window or the car.",
      "A great Christmas gift for any cat lover.",
    ],
    opisDlugi: [
      "Many cats crawl under blankets or into wardrobes to sleep. This sleeping bag gives them their own warm hiding place. The soft opening stays round, so your cat can walk in easily and look out.",
      "The thick plush keeps body heat inside, which is perfect in winter and for older cats who get cold easily.",
    ],
    jakUzywac: [
      "Put the bag in a quiet, warm place where your cat likes to sleep.",
      "Place a treat or a favourite toy inside the first time.",
      "Fold the opening back if your cat prefers an open bed.",
    ],
    szczegoly: [
      ["Material", "Soft plush, warm fleece lining"],
      ["Style", "Closed cave that folds into an open bed"],
      ["Best for", "Cats that love to hide, older cats, winter"],
    ],
    faq: [
      ["Is it big enough for my cat?", "It is made for adult cats of normal size. Very large breeds may prefer an open bed."],
      ["Can I wash it?", "Yes, wash it gently by hand or on a delicate cycle at low temperature and let it air dry."],
    ],
  },
  {
    id: 25, nazwa: "2-in-1 Plush Tunnel Bed", cena: 69.9,
    wideo: "wideo/25.mp4",
    opis: "A fluffy donut bed and a play tunnel in one. Your cat can nap in the middle, hide inside and chase the hanging ball. Washable cushion.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S157b0e2c8c6d4cc1984fb9aa6824fa73i.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S157b0e2c8c6d4cc1984fb9aa6824fa73i.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S1b4bdabd1b3f49acbb6dd546ff7c0bc5X.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S2c983c94e26348468647c590b2abbff4D.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S0e9433d388eb4c07a7c81a3bcd806172A.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sc07666994153482593b03ba8505f0f40L.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sc2cf98443b714fa6b4dd487a83c2e110b.jpg"],
    zalety: [
      "Two in one: a soft round bed in the middle and a tunnel around it.",
      "Hanging ball inside the tunnel for play and pouncing.",
      "Your cat can run, hide, play and then sleep in the same place.",
      "Unbutton the tunnel to use it on its own, or the cushion as a separate bed.",
      "Machine-washable cushion and non-slip bottom.",
    ],
    opisDlugi: [
      "Cats love tunnels and they love soft beds. This one gives them both. The fluffy tunnel goes round the cushion, so your cat can dash through it, peek out of the openings and then curl up in the middle.",
      "The parts connect with buttons. You can use the whole set, only the tunnel or only the bed, and the cushion goes into the washing machine.",
    ],
    jakUzywac: [
      "Button the tunnel ends together to make a ring.",
      "Button the cushion into the middle.",
      "Hang the ball inside the tunnel and let your cat explore.",
      "Wash the cushion on a gentle cycle when needed.",
    ],
    szczegoly: [
      ["Parts", "Plush tunnel, round cushion bed, hanging ball"],
      ["Care", "Machine-washable cushion"],
      ["Bottom", "Non-slip"],
      ["Best for", "Playful cats and kittens, homes with 1 to 2 cats"],
    ],
    faq: [
      ["Is it big enough for two cats?", "Many cats share it: one in the tunnel and one in the bed. For two large cats, the bed part can be tight."],
      ["Can I use the tunnel on its own?", "Yes. Unbutton the cushion and use the tunnel straight, round or as a separate toy."],
    ],
  },
  {
    id: 26, nazwa: "2-in-1 Cardboard Scratcher House", cena: 44.9,
    wideo: "wideo/26.mp4",
    opis: "A cat house with a scratching board on top and a cosy hideout inside, with two hanging pom-pom balls. Scratch, play, hide and sleep in one.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/A65a17b5b873e458a90572f47e2cab4d9x.png",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/A65a17b5b873e458a90572f47e2cab4d9x.png", "https://ae-pic-a1.aliexpress-media.com/kf/Acf77643ea54a4539bb0e1dda7a90bfa7c.png", "https://ae-pic-a1.aliexpress-media.com/kf/A34dcfc74ab1c41b39ad6cb98af6c897ak.png", "https://ae-pic-a1.aliexpress-media.com/kf/A9c713f342fc94de1b9e02ff08bc55ac0o.png", "https://ae-pic-a1.aliexpress-media.com/kf/Aaac85199c2a34a7980d9f4f3bee4a83dM.png", "https://ae-pic-a1.aliexpress-media.com/kf/Abe15112ff97c4c39bc74301a871133f49.png", "https://ae-pic-a1.aliexpress-media.com/kf/Ae5f0e6aaef264d1384c4fbede7001dc1R.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/A0f9dcf756d9c4a10a3783ff4f6940369q.png"],
    zalety: [
      "Scratching board on the roof saves your sofa, chairs and carpets.",
      "A cosy hideout inside: cats feel safe in small, closed spaces.",
      "Two hanging pom-pom balls for play.",
      "Lightweight but sturdy, with a wood-look finish that fits any room.",
      "Ships from a warehouse in the EU, so it arrives fast.",
    ],
    opisDlugi: [
      "Scratching is natural for cats: it keeps their claws healthy and marks their territory. Give them a better place to do it than your sofa. The roof of this house is a corrugated scratching board, and cats love to lie on it too.",
      "Inside there is a quiet hideout with two pom-pom balls hanging from the ceiling. Your cat can play, hide and nap, all in one place.",
    ],
    jakUzywac: [
      "Fold the house together as shown in the instructions.",
      "Put it next to the furniture your cat likes to scratch.",
      "Sprinkle a little catnip on the roof to get your cat interested.",
      "Reward your cat when it scratches the board instead of the sofa.",
    ],
    szczegoly: [
      ["Size", "About 56 x 28 x 30 cm"],
      ["Material", "Corrugated cardboard"],
      ["Inside", "Hideout with 2 hanging pom-pom balls"],
      ["Best for", "Cats that scratch furniture, cats that love to hide"],
    ],
    faq: [
      ["Will it hold my cat on the roof?", "Yes. It is made for cats to lie and scratch on top."],
      ["How long does the scratching board last?", "It depends on your cat. Corrugated cardboard wears down slowly with use, which is normal."],
    ],
  },
  {
    id: 27, nazwa: "Reusable Cat Hair Remover Brush", cena: 19.9,
    wideo: "wideo/27.mp4",
    opis: "Brush cat hair off your sofa, clothes and car seats in seconds. No sticky tape, no refills: it works again and again.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S8a1ac764266d4083a921235b53d86f1cR.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S8a1ac764266d4083a921235b53d86f1cR.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf11ddff54489480a8cb6943db34b8f60m.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S53ef4d0e523647ada5b6014ff270f34bh.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sf44bb5d31f604573befe61ea02fd3f05K.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S9bacab7499604d81a585a459a295c224O.jpg"],
    zalety: [
      "Picks up cat hair from sofas, beds, clothes and car seats.",
      "Reusable: no sticky sheets to buy, ever.",
      "Works on both sides, so you clean faster.",
      "Slim and light, easy to keep in a drawer, bag or car.",
      "Every cat owner needs one, a great small gift.",
    ],
    opisDlugi: [
      "Living with a cat means finding hair everywhere. This brush has a soft fabric surface that grabs loose hair, fluff and dust when you brush in one direction.",
      "There is no tape and nothing to refill. Just clean the brush and use it again, as often as you like.",
    ],
    jakUzywac: [
      "Brush the fabric in one direction only, with short strokes.",
      "The hair collects on the brush.",
      "Wipe the hair off the brush in the opposite direction, or with your hand.",
    ],
    szczegoly: [
      ["Size", "About 24 x 5.5 cm"],
      ["Use on", "Sofas, beds, clothes, car seats, cushions"],
      ["Refills", "None needed, reusable"],
    ],
    faq: [
      ["Does it work on all fabrics?", "It works best on upholstery, wool, cotton and felt. On very smooth fabrics it picks up less."],
      ["How do I clean it?", "Brush it the opposite way or wipe it with your hand. If it gets dusty, rinse with water and let it dry."],
    ],
  },
  {
    id: 28, nazwa: "Silent Cat Exercise Wheel (100 cm)", cena: 119.9,
    wideo: "wideo/28.mp4",
    opis: "A large, quiet running wheel for indoor cats. Your cat can run, burn energy and stay slim, even in a small flat. With a soft running mat and a safety lock.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/S65b6187d33434be78c690c1195627b43s.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/S65b6187d33434be78c690c1195627b43s.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S899cb5c41f774598b95e86d22c3452890.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sb0a44b2a8f674bdea4c189a5f020cc5a8.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S17e24f0c40244b708a58a5a46f884332g.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S883912c82b55445588e3f7b0468232b12.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S2645fdb0deec41cab693c44913e86ffeM.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Se3ebd7ab6cb6480eb6df9d696de6045bs.jpg"],
    zalety: [
      "Very quiet: silent rollers, so it does not wake you up at night.",
      "Burns extra energy, helps your cat lose weight and stay fit.",
      "Less boredom means less scratching of your sofa and night-time zoomies.",
      "Safety lock stops the wheel when you want it to stand still.",
      "Soft carpet track protects paws, with smooth edges and no gaps to trap paws.",
    ],
    opisDlugi: [
      "Indoor cats often have more energy than space. This wheel gives them a place to run whenever they want, so they stay active, healthy and happy.",
      "The wide, heavy base keeps the wheel stable, and the rollers turn smoothly and quietly. The inside of the wheel is 86 cm, big enough for most adult cats.",
    ],
    jakUzywac: [
      "Assemble the wheel as shown in the instructions and put it on a flat floor.",
      "Lock the wheel at first and let your cat explore it and sit inside.",
      "Unlock it and lure your cat with a feather wand or a laser toy, a few minutes a day.",
      "Reward your cat with a treat after each run. Most cats learn it in a few days to a few weeks.",
    ],
    szczegoly: [
      ["Size", "About 100 x 34 x 105 cm (inside of the wheel: 86 cm)"],
      ["Material", "Wood-look board, carpet running track, silent TPE rollers"],
      ["Safety", "Lock to stop the wheel, smooth edges"],
      ["Best for", "Indoor cats, active breeds, cats that need to lose weight"],
    ],
    faq: [
      ["Will my cat use it?", "Most cats do, but some need time. Start with the wheel locked, use a toy or treats, and keep sessions short."],
      ["Is it hard to assemble?", "No. It comes flat-packed with instructions and takes about 30 to 60 minutes."],
      ["Is it big enough for a large cat?", "The inside of the wheel is 86 cm, which suits most adult cats. For very big breeds like Maine Coons, check that your cat can stand inside without bending its back."],
    ],
  },
  {
    id: 29, nazwa: "Remote Control Chase Track", cena: 49.9,
    wideo: "wideo/29.mp4",
    opis: "A motor pulls a fluffy lure along a string around your room, like a little racetrack. Your cat chases and pounces while you relax on the sofa.",
    obrazek: "https://ae-pic-a1.aliexpress-media.com/kf/Sad83b6f96db44c65bd65424d0e5418f9n.jpg",
    zdjecia: ["https://ae-pic-a1.aliexpress-media.com/kf/Sad83b6f96db44c65bd65424d0e5418f9n.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S5ce1eefa492146799c1b41fa7075d298N.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sbba1abda626f4ac0b2757b8a380c8f84x.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/Sa6eccb0fd91c4b23a3d3c01d79b79dc1j.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S4d5f2f5bd59f4722ae83dda41dbe7d15t.jpg", "https://ae-pic-a1.aliexpress-media.com/kf/S18eb537460444c1084e7e6fff364f6f45.jpg"],
    zalety: [
      "Real hunting fun: the lure zips across the floor and your cat runs after it.",
      "Build your own track: a triangle, a square or a straight line, around chairs and table legs.",
      "3 speeds, from slow walking to fast running.",
      "Remote control: start, stop and change speed from your sofa.",
      "Bird chirping sounds make the hunt even more exciting.",
    ],
    opisDlugi: [
      "Indoor cats need to hunt and run, but most toys only move when you move them. This toy does the work for you: the motor pulls a feather or a fluffy lure along a string, and your cat can chase it around the room.",
      "Fix the main unit and the corner wheels to table legs with the straps, or stick them to the carpet with the velcro pads. Then pick a speed and let the hunt begin.",
    ],
    jakUzywac: [
      "Fix the main unit and the corner wheels with the straps (table and chair legs) or the velcro pads (carpet).",
      "Run the string around them. Do not pull it too tight: a loose string runs faster.",
      "Clip a lure onto the string.",
      "Turn it on and pick a speed with the remote. Play in short sessions and put it away after.",
    ],
    szczegoly: [
      ["Main unit", "About 23 x 19 x 11 cm, 0.9 kg"],
      ["In the box", "Main unit, corner wheels, string, remote control, lures"],
      ["Speeds", "3 (walking, jogging, running)"],
      ["Best for", "Indoor cats, active cats, cats that are bored or overweight"],
    ],
    faq: [
      ["Is the string safe?", "Play together with your cat and put the toy away after playing, so your cat does not chew the string when you are not there."],
      ["Does it work on carpet?", "Yes. Use the velcro pads on carpet, or the straps on table and chair legs."],
      ["How big can the track be?", "As big as your string allows. Try a small triangle first and make it bigger when your cat gets used to it."],
    ],
  },
];

// ============================================================
//  ZESTAWY (bundle) — kilka produktów taniej niż osobno.
//  - zestaw: numery id produktów w zestawie
//  Zdjęcia biorą się same z produktów w zestawie.
//  Panel zamówień pokaże każdy produkt z zestawu osobno, z linkiem do AliExpress.
//  Numery od 101, żeby nie myliły się ze zwykłymi produktami.
// ============================================================
const ZESTAWY = [
  {
    id: 101, nazwa: "Hunter Starter Kit", cena: 29.9, zestaw: [1, 7, 10],
    opis: "Everything a young hunter needs: 5 feather wands, a flopping lobster and 3 rope toys. Save compared to buying them one by one.",
    zalety: [
      "Three ways to play: hunting with you, wrestling alone, and biting and tossing.",
      "Great first set for a new kitten or a bored indoor cat.",
      "A perfect gift for cat lovers.",
    ],
    opisDlugi: [
      "Cats are born hunters. This kit gives your cat three different ways to hunt, so playtime never gets boring.",
      "Use the feather wands to play together, leave the flopping lobster out for solo wrestling, and toss the rope toys for chasing and chewing.",
    ],
    jakUzywac: [
      "Start with a feather wand: move it like a bird or a mouse, first slowly, then fast.",
      "Let your cat catch the prey at the end of the game, so it stays happy and calm.",
      "Leave the lobster and the rope toys out for play when you are busy.",
    ],
    faq: [
      ["Is it good for kittens?", "Yes. All the toys are light and soft, made for kittens and adult cats."],
      ["Can I buy the toys separately?", "Yes, every toy in the kit has its own page, but the kit costs less."],
    ],
  },
  {
    id: 102, nazwa: "Home Alone Chase Duo", cena: 31.9, zestaw: [4, 6],
    opis: "Two self-moving smart balls, one with a fluffy tail. Your cat has something to chase even when you are out.",
    zalety: [
      "Two different movements keep your cat curious for longer.",
      "Both are USB rechargeable, no batteries to buy.",
      "Ideal for cats that spend the day home alone.",
    ],
    opisDlugi: [
      "Many indoor cats spend hours alone while their people are at work. Two self-moving balls give them something to chase.",
      "One ball rolls and bounces on its own, the other spins with a fluffy tail. Two different movements keep your cat curious for longer.",
    ],
    jakUzywac: [
      "Charge both balls with the USB cable.",
      "Switch on one ball and let your cat discover it.",
      "Swap the balls every few days, so the game stays new.",
    ],
    faq: [
      ["Do they work on carpet?", "They work best on hard floors and low carpets."],
      ["Do I need batteries?", "No, both balls are USB rechargeable."],
    ],
  },
];
ZESTAWY.forEach((z) => {
  const czesci = z.zestaw.map((id) => PRODUKTY.find((p) => p.id === id));
  z.obrazek = czesci[0].obrazek;
  z.zdjecia = czesci.map((p) => p.obrazek);
  z.szczegoly = [["In the box", czesci.map((p) => p.nazwa).join(" + ")]];
  PRODUKTY.push(z);
});

// Dane sklepu
const SKLEP = {
  nazwa: "The Purr Family",
  email: "lukaszblesinskibusiness@gmail.com", // e-mail, na który przychodzą zamówienia
  waluta: "eur",
  kosztDostawy: 4.9,
  darmowaDostawaOd: 50.0,
  domena: "https://thepurrfamily.com", // adres sklepu (dla Google: sitemap, linki kanoniczne)
  opinieDniPoWysylce: 18, // po ilu dniach od wysłania numeru śledzenia klient dostaje prośbę o opinię
};

// (nie zmieniaj) — pozwala serwerowi płatności odczytać ceny
if (typeof module !== "undefined") module.exports = { PRODUKTY, SKLEP };
