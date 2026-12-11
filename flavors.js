// Monster Energy flavor catalog (unofficial fan database).
// Checked in December 2026 against the official monsterenergy.com sites (US, Japan, UK, Germany,
// France, Italy, Spain, Portugal, Netherlands, Poland, Czech Republic, Hungary, Sweden), the Wikipedia
// articles "Monster Energy" (English) and "モンスターエナジー" (Japanese), and the monster-energy.fandom.com wiki.
// Fields: n — name, l — line, y — release year, c — can color, a — accent color,
// r — where it is sold, s — 1 listed on an official site now / 0 discontinued or no longer listed,
// lim — limited / seasonal / signature edition, q — 1 if the year or details are not confirmed by sources,
// t — short tag, d — description. To add a flavor, add a line.
window.FLAVORS = [
  // ── CLASSIC / ORIGINAL ───────────────────────────────────────────
  {n:"Original Green «OG»", l:"Original", y:2002, c:"#141614", a:"#7bd400", r:"Worldwide", s:1, t:"The legend", d:"The black can with the green logo — the very first Monster, where it all started."},
  {n:"Zero Sugar", l:"Original", y:2023, c:"#141614", a:"#5fe08a", r:"US, Europe, Japan", s:1, t:"Zero sugar", d:"The Original taste with no sugar. It first had a dark blue logo; now the can looks almost like the Original. In Japan it was called Absolutely Zero until 2021."},
  {n:"Lo-Carb", l:"Original", y:2004, c:"#16171c", a:"#2f6bff", r:"US", s:1, q:1, t:"Low carb", d:"Black can with a blue logo: the classic taste with minimal carbs."},
  {n:"Super-Premium Import", l:"Original", y:2009, c:"#1d2228", a:"#c8a24a", r:"US", s:1, t:"Euro style", d:"A European-style recipe in a tall resealable can."},
  {n:"Electric Blue", l:"Original", y:2025, c:"#0f3fd1", a:"#7fe3ff", r:"US", s:1, t:"Blue raspberry", d:"Full-sugar blue raspberry, new in fall 2025."},
  {n:"Orange Dreamsicle", l:"Original", y:2025, c:"#ff8a1f", a:"#fff3e6", r:"US", s:1, t:"Orange cream", d:"A full-sugar take on the orange cream ice pop, launched alongside Electric Blue."},
  {n:"Strawberry Shot", l:"Original", y:2026, c:"#141614", a:"#ff3d6a", r:"US", s:1, t:"Strawberry", d:"Classic Monster with a shot of strawberry. Launched in January 2026."},
  {n:"Zero Sugar Strawberry Shot", l:"Original", y:2026, c:"#141614", a:"#ff8fb0", r:"US", s:1, t:"Strawberry, zero sugar", d:"The same Strawberry Shot, without sugar."},
  {n:"Vanilla Shot", l:"Original", y:2026, c:"#141614", a:"#f3dfb5", r:"US", s:1, t:"Vanilla", d:"Classic Monster with vanilla — new for 2026."},
  {n:"Zero Sugar Vanilla Shot", l:"Original", y:2026, c:"#141614", a:"#fff3d6", r:"US", s:1, t:"Vanilla, zero sugar", d:"Vanilla Shot without sugar."},
  {n:"Absolutely Zero", l:"Original", y:2011, c:"#1b1b1f", a:"#cfd6dd", r:"US, Europe", s:0, t:"Zero sugar", d:"An early zero-sugar, zero-calorie Monster, later replaced by Ultra and Zero Sugar."},
  {n:"Assault", l:"Original", y:2007, c:"#4a5a32", a:"#d8232a", r:"US, Europe", s:1, lim:1, t:"Cola", d:"Cola flavor in a camo can with a red logo. It started out as a limited edition."},
  {n:"Mule", l:"Original", y:2016, c:"#1a1714", a:"#b87a3d", r:"Europe, US", s:1, t:"Ginger beer", d:"Zero-sugar ginger beer in a matte black and bronze can, inspired by the Moscow Mule cocktail."},
  {n:"Cuba Libre", l:"Original", y:2018, c:"#2a1a10", a:"#9ccf4a", r:"Japan (exclusive)", s:0, lim:1, t:"Cola-lime", d:"A 2018 Japan exclusive inspired by the Cuba Libre cocktail. Discontinued when Super Cola was relaunched. According to the fan wiki, a similar flavor was sold in Europe as Cuba-Lima."},
  {n:"Super Cola", l:"Original", y:2021, c:"#2a1212", a:"#e23b3b", r:"Japan (exclusive)", s:0, lim:1, t:"Cola", d:"A cola-flavored Japan exclusive. Launched in 2021 in a 500 ml bottle can and relaunched in a 355 ml can in 2022. Discontinued in February 2025."},
  {n:"Unleaded", l:"Original", y:2015, c:"#1e2a1e", a:"#9ccf4a", r:"US", s:0, q:1, t:"Caffeine free", d:"The Original taste with no caffeine at all."},
  {n:"M3 Super Premium", l:"Original", y:2014, c:"#121212", a:"#9eff00", r:"Japan", s:1, t:"Concentrate", d:"A 150 ml glass bottle with the 355 ml can formula in concentrated form. Sold in Japan since 2014; vending machines carry a 160 ml can version."},

  // ── NITRO ────────────────────────────────────────────────────────
  {n:"Nitro Super Dry", l:"Nitro", y:2021, c:"#111111", a:"#a6ff2e", r:"US, Europe", s:1, t:"Citrus", d:"Nitrous oxide instead of carbon dioxide: a smooth texture and a dry, champagne-like taste."},
  {n:"Nitro Cosmic Peach", l:"Nitro", y:2021, c:"#2a1438", a:"#ff9e6b", r:"Europe, US", s:1, t:"Peach", d:"Peach with a nitro foam — juicy and velvety."},
  {n:"Nitro Blue Flash", l:"Nitro", y:2024, c:"#0d1f4a", a:"#3ab8ff", r:"Poland", s:1, q:1, t:"Berry-blueberry", d:"Nitro with nitrous oxide and a berry taste, 160 mg of caffeine. Currently listed on the Polish Monster site."},

  // ── RESERVE ──────────────────────────────────────────────────────
  {n:"Reserve White Pineapple", l:"Reserve", y:2021, c:"#141414", a:"#f2c81f", r:"US, Europe", s:1, lim:1, t:"White pineapple", d:"Black can with a yellow logo and a gold band — white pineapple."},
  {n:"Reserve Watermelon", l:"Reserve", y:2021, c:"#141414", a:"#ff3d4a", r:"US, UK, Japan (2023–2024)", s:1, lim:1, t:"Watermelon", d:"Black can with a red logo and a watermelon taste. Sold in Japan from April 2023 to February 2024."},
  {n:"Reserve Kiwi Strawberry", l:"Reserve", y:2022, c:"#141414", a:"#7cc23a", r:"US", s:0, lim:1, q:1, t:"Kiwi-strawberry", d:"Kiwi and strawberry from the premium Reserve series."},
  {n:"Reserve Orange Dreamsicle", l:"Reserve", y:2023, c:"#141414", a:"#ff8a1f", r:"US, Europe", s:1, lim:1, t:"Orange cream", d:"Black can with an orange logo — an orange cream ice pop."},
  {n:"Reserve Peaches n' Crème", l:"Reserve", y:2025, c:"#141414", a:"#ffb08a", r:"US", s:1, lim:1, t:"Peaches and cream", d:"Peaches and cream — the newest flavor in the Reserve series."},

  // ── ULTRA (ZERO SUGAR) ───────────────────────────────────────────
  {n:"Ultra White («White Monster»)", l:"Ultra", y:2012, c:"#f2f4f5", a:"#9ab0bd", r:"Worldwide", s:1, t:"Citrus", d:"Textured white can with a silver logo. The most popular Ultra — everyone just calls it \"White Monster\"."},
  {n:"Ultra Blue", l:"Ultra", y:2014, c:"#3aa0e8", a:"#d8f0ff", r:"US, Europe", s:1, t:"Blue raspberry", d:"Blue raspberry with light citrus and berry notes, zero sugar."},
  {n:"Ultra Red", l:"Ultra", y:2014, c:"#c81d2b", a:"#ffb3ba", r:"US, Europe", s:1, t:"Mixed berry", d:"Red can and a zero-sugar mixed berry taste."},
  {n:"Ultra Violet", l:"Ultra", y:2011, c:"#7a2fd6", a:"#d7b6ff", r:"US, Europe, Japan", s:1, t:"Grape", d:"Known as \"The Purple Monster\": zero-sugar grape in a violet can."},
  {n:"Ultra Sunrise", l:"Ultra", y:2015, c:"#ff7a1a", a:"#ffd28a", r:"US, Europe", s:1, t:"Orange", d:"Zero-sugar orange Ultra."},
  {n:"Ultra Citron", l:"Ultra", y:2015, c:"#e7e21a", a:"#fffbb0", r:"US, Europe", s:0, t:"Citrus", d:"Yellow citrus Ultra. Discontinued around 2019."},
  {n:"Ultra Black", l:"Ultra", y:2017, c:"#121214", a:"#9a1c3a", r:"US, Europe", s:1, t:"Black cherry", d:"Textured black can and a zero-sugar black cherry taste."},
  {n:"Ultra Paradise", l:"Ultra", y:2019, c:"#7ed321", a:"#eaffc8", r:"Worldwide", s:1, t:"Kiwi-apple", d:"Kiwi and green apple in a lime-green can."},
  {n:"Ultra Fiesta Mango", l:"Ultra", y:2020, c:"#2a8fe0", a:"#ffb31a", r:"US, Europe", s:1, t:"Mango", d:"Zero-sugar mango in a textured blue can."},
  {n:"Ultra Watermelon", l:"Ultra", y:2020, c:"#ff2f45", a:"#8ef08a", r:"US, Europe", s:1, t:"Watermelon", d:"Bright red can and zero-sugar watermelon."},
  {n:"Ultra Rosá", l:"Ultra", y:2020, c:"#ff3d9a", a:"#ffd1e2", r:"US, Europe", s:1, t:"Pink lemonade", d:"Zero-sugar pink lemonade in a hot pink can."},
  {n:"Ultra Gold / Golden Pineapple", l:"Ultra", y:2021, c:"#d6a72a", a:"#fff0b8", r:"Germany, Spain, Netherlands, Czech Republic, Portugal, Italy, Hungary", s:1, t:"Pineapple", d:"Gold can and zero-sugar pineapple. Called Ultra Gold in most of Europe and Ultra Golden Pineapple in Italy and Hungary. No longer listed on the US site."},
  {n:"Ultra Peachy Keen", l:"Ultra", y:2023, c:"#ffae8a", a:"#fff0e6", r:"US, Europe, Japan", s:1, lim:1, t:"Peach", d:"Zero-sugar peach. Also released as a limited edition."},
  {n:"Ultra Strawberry Dreams", l:"Ultra", y:2023, c:"#ff8fb5", a:"#c7a4ff", r:"US, Europe", s:1, t:"Strawberry", d:"Zero-sugar strawberry in a soft pink can."},
  {n:"Ultra Vice Guava", l:"Ultra", y:2024, c:"#1fb5b0", a:"#ff6fb5", r:"US, Europe, Japan", s:1, t:"Guava", d:"Guava in a teal can with a pink-and-white logo, like Miami at night."},
  {n:"Ultra Fantasy Ruby Red", l:"Ultra", y:2024, c:"#d1135a", a:"#7fd4ff", r:"US, Europe, Japan", s:1, t:"Pink grapefruit", d:"Zero-sugar pink grapefruit in a magenta can."},
  {n:"Ultra Blue Hawaiian", l:"Ultra", y:2025, c:"#1593d8", a:"#ffe46b", r:"US", s:1, t:"Blue Hawaiian cocktail", d:"The tropical Blue Hawaiian cocktail, zero sugar."},
  {n:"Ultra Wild Passion", l:"Ultra", y:2025, c:"#a98be8", a:"#ffd23f", r:"US", s:1, t:"Passion fruit", d:"Zero-sugar passion fruit in a light purple can. Launched in November 2025."},
  {n:"Ultra Punk Punch", l:"Ultra", y:2026, c:"#c4137a", a:"#7a2fd6", r:"US", s:1, t:"Fruit punch", d:"Fruit punch with a hint of cherry, zero sugar. Magenta and purple can. Launched in March 2026."},
  {n:"Ultra Red White & Blue Razz", l:"Ultra", y:2026, c:"#1f3fbf", a:"#ff2f45", r:"US", s:1, lim:1, t:"Rocket pop", d:"Tastes like an American rocket pop. Seasonal release from May 2026."},

  // ── JUICE MONSTER ────────────────────────────────────────────────
  {n:"Khaos", l:"Juice", y:2007, c:"#3d2208", a:"#ff8a1f", r:"US, Europe, Japan", s:0, q:1, t:"Multi-fruit", d:"The first juice Monster. The Japanese version: tangerine, pineapple, grape, apple and peach, 30% juice. Sold in Japan from the brand's launch until April 2024."},
  {n:"M-80", l:"Juice", y:2008, c:"#3a2a10", a:"#ffb52e", r:"US", s:0, q:1, t:"Citrus", d:"An early juice energy drink with citrus."},
  {n:"Ripper", l:"Juice", y:2010, c:"#ffd21f", a:"#ff5a1f", r:"Spain, Portugal, Japan", s:1, t:"Tropical", d:"Yellow can and tropical fruit. Currently sold in Spain and Portugal; launched in Japan in July 2025."},
  {n:"Mixxd Punch", l:"Juice", y:2010, c:"#5a1f8a", a:"#ff3d6a", r:"UK, Germany, France, Spain, Czech Republic", s:1, t:"Cherry", d:"Cherry punch in a textured purple can. Currently sold only in Europe."},
  {n:"Pipeline Punch", l:"Juice", y:2015, c:"#ff6fae", a:"#ffd23f", r:"Worldwide", s:1, t:"Passion fruit-orange-guava", d:"Pink can: passion fruit, orange and guava — a Hawaiian punch."},
  {n:"Mango Loco", l:"Juice", y:2015, c:"#1f8fc8", a:"#ff9a1f", r:"Worldwide", s:1, t:"Mango", d:"Blue can with an orange logo and Mexican Day of the Dead artwork."},
  {n:"Pacific Punch", l:"Juice", y:2015, c:"#ff6a2e", a:"#ff2f6b", r:"US, Europe", s:1, t:"Cherry punch", d:"Fruit punch with cherry."},
  {n:"Khaotic", l:"Juice", y:2016, c:"#ffd21f", a:"#3ab8ff", r:"UK, Germany, France, Spain, Portugal, Czech Republic", s:1, t:"Orange", d:"Yellow can with a light blue logo and a graffiti butterfly. The successor to Khaos, sold only in Europe."},
  {n:"Papillon", l:"Juice", y:2017, c:"#3d7bff", a:"#ffd8f0", r:"Europe, Japan", s:0, q:1, t:"Peach", d:"A peach juice energy drink. Launched in Japan in June 2024; currently not listed on any official site."},
  {n:"Monarch", l:"Juice", y:2019, c:"#ffb3c8", a:"#ffd21f", r:"Europe (almost every country)", s:1, t:"Peach-nectarine", d:"Pastel pink can with a yellow logo and a monarch butterfly. A European flavor."},
  {n:"Aussie Style Lemonade", l:"Juice", y:2022, c:"#1f6fd8", a:"#ffe21f", r:"Europe, US, Japan (2023–2025)", s:1, t:"Lemonade", d:"Blue can with a yellow logo and sea creatures. The taste is citrus lemonade. Sold in Japan from 2023 to February 2025."},
  {n:"Rio Punch", l:"Juice", y:2023, c:"#1fa84a", a:"#ffd21f", r:"US, Europe", s:1, t:"Papaya-vanilla", d:"Papaya, vanilla ice cream and a hint of blackcurrant. Green can with a yellow diamond, like the Brazilian flag."},
  {n:"Bad Apple", l:"Juice", y:2023, c:"#d81f2a", a:"#1a1a1a", r:"US, Europe, Japan", s:1, t:"Red apple", d:"Red apple, with a punk Eve holding an apple on the can."},
  {n:"Viking Berry", l:"Juice", y:2024, c:"#c8203a", a:"#8fd4ff", r:"US, Europe", s:1, t:"Nordic berries", d:"Blackberry, blackcurrant and a hint of lingonberry. Red and light blue can in a Norse style."},
  {n:"Voodoo Grape", l:"Juice", y:2026, c:"#ffd21f", a:"#6a2fb0", r:"US", s:1, t:"Grape", d:"A blend of grapes: Concord, Niagara and red. Yellow and purple can in a Louisiana voodoo style."},
  {n:"Strawberry Lemonade", l:"Juice", y:2026, c:"#ff4f6a", a:"#fff07a", r:"US", s:1, lim:1, t:"Strawberry lemonade", d:"A summer strawberry lemonade for America's 250th anniversary. Launched in May 2026."},

  // ── DUB / PUNCH ──────────────────────────────────────────────────
  {n:"Dub Baller's Blend", l:"Dub", y:2008, c:"#46121e", a:"#ff3d5a", r:"US", s:0, q:1, t:"Fruit punch", d:"Fruit punch in a tall resealable can from the DUB Edition series."},
  {n:"Dub Mad Dog", l:"Dub", y:2008, c:"#3a0f3a", a:"#b46cff", r:"US", s:0, t:"Grape", d:"A grape flavor from the DUB Edition series. Discontinued long ago."},

  // ── MAXX / EXTRA STRENGTH ────────────────────────────────────────
  {n:"MAXX Super Dry", l:"MAXX", y:2016, c:"#202426", a:"#bfc6cc", r:"Europe", s:0, t:"Dry", d:"A stronger formula in a tall can with an almost unsweetened taste."},
  {n:"MAXX Eclipse", l:"MAXX", y:2016, c:"#14141c", a:"#7d6cff", r:"Europe", s:0, q:1, t:"Dark berries", d:"A dark flavor in the MAXX format."},
  {n:"MAXX Solaris", l:"MAXX", y:2017, c:"#3d2a06", a:"#ffc21f", r:"Europe", s:0, q:1, t:"Citrus", d:"Sunny citrus in the MAXX format."},
  {n:"MAXX Zero Sugar", l:"MAXX", y:2018, c:"#1a1d20", a:"#e8e8e8", r:"Europe", s:0, q:1, t:"Zero sugar", d:"MAXX without sugar."},
  {n:"MAXX Zero Sugar Rad Red", l:"MAXX", y:2018, c:"#2a0d10", a:"#ff2f3a", r:"Europe", s:0, q:1, t:"Zero sugar", d:"A red zero-sugar MAXX."},
  {n:"Extra Strength Super Dry", l:"Extra Strength", y:2010, c:"#1d2024", a:"#c8ced4", r:"US", s:0, q:1, t:"Nitrous", d:"An early experiment with nitrous oxide from the Extra Strength Nitrous Technology line."},
  {n:"Extra Strength Anti-Gravity", l:"Extra Strength", y:2010, c:"#161c2a", a:"#5ab8ff", r:"US", s:0, q:1, t:"Nitrous", d:"A citrus flavor from the nitrous Extra Strength line."},
  {n:"Extra Strength Killer-B", l:"Extra Strength", y:2010, c:"#2a2208", a:"#ffc21f", r:"US", s:0, q:1, t:"Honey", d:"Honey notes and nitrous technology."},
  {n:"Extra Strength Black Ice", l:"Extra Strength", y:2010, c:"#0e1014", a:"#8fd4ff", r:"US", s:0, q:1, t:"Icy", d:"An icy flavor from the Extra Strength line."},

  // ── REHAB ────────────────────────────────────────────────────────
  {n:"Rehab Tea + Lemonade", l:"Rehab", y:2011, c:"#f2d24a", a:"#5a3a12", r:"US, Europe, Japan", s:1, t:"Tea-lemonade", d:"Non-carbonated tea and lemonade with electrolytes. The Japanese version since 2022 adds coconut water and mangosteen juice."},
  {n:"Rehab Green Tea", l:"Rehab", y:2012, c:"#6cb74a", a:"#e8ffd0", r:"US", s:1, t:"Green tea", d:"Smooth non-carbonated green tea with energy."},
  {n:"Rehab Rojo Tea", l:"Rehab", y:2013, c:"#c73a3a", a:"#ffd0c0", r:"US", s:0, q:1, t:"Red tea", d:"Red tea with berry notes."},
  {n:"Rehab Protean", l:"Rehab", y:2013, c:"#3a6fb0", a:"#e0f0ff", r:"US", s:0, q:1, t:"With protein", d:"A Rehab variant with added protein."},
  {n:"Rehab Peach Tea", l:"Rehab", y:2014, c:"#ffa45c", a:"#fff0d8", r:"US, Europe", s:1, t:"Peach tea", d:"Peach iced tea — one of the most loved Rehabs."},
  {n:"Rehab Raspberry Tea", l:"Rehab", y:2014, c:"#d23a6c", a:"#ffd0e0", r:"US", s:0, q:1, t:"Raspberry tea", d:"Raspberry tea with electrolytes."},
  {n:"Rehab Orangeade", l:"Rehab", y:2015, c:"#ff8f2e", a:"#fff0c0", r:"US", s:0, q:1, t:"Orange", d:"Tea with orangeade."},
  {n:"Rehab Wild Berry Tea", l:"Rehab", y:2017, c:"#6c3fb0", a:"#e5d6ff", r:"US, Germany, France, Spain, Portugal, Poland", s:1, q:1, t:"Wild berries", d:"Non-carbonated tea with wild berries."},
  {n:"Rehab Watermelon", l:"Rehab", y:2019, c:"#ff5a6e", a:"#9cf09a", r:"US", s:0, q:1, t:"Watermelon", d:"Non-carbonated watermelon Rehab."},
  {n:"Rehab Strawberry Lemonade", l:"Rehab", y:2021, c:"#ff4f6a", a:"#fff07a", r:"US", s:0, q:1, t:"Strawberry-lemon", d:"Strawberry lemonade with electrolytes."},

  // ── JAVA / COFFEE ────────────────────────────────────────────────
  {n:"Java Mean Bean", l:"Java", y:2007, c:"#4a2f1f", a:"#d9b48a", r:"US, Europe", s:1, t:"Coffee and cream", d:"Coffee with cream and vanilla — the first Java Monster."},
  {n:"Java Loca Moca", l:"Java", y:2007, c:"#3a2418", a:"#c08a5a", r:"US", s:1, t:"Mocha", d:"Coffee with chocolate."},
  {n:"Java Lo-Ball", l:"Java", y:2009, c:"#5a3a26", a:"#f0d8b8", r:"US", s:0, q:1, t:"Light", d:"A lighter coffee Monster from the first wave of Java."},
  {n:"Java Nut-Up", l:"Java", y:2009, c:"#6b4428", a:"#e8c08a", r:"US", s:0, q:1, t:"Nutty", d:"Coffee with nutty notes."},
  {n:"Java Big Black", l:"Java", y:2009, c:"#0f0b08", a:"#a98b6a", r:"US", s:0, q:1, t:"Black coffee", d:"Strong dark coffee."},
  {n:"Java Chai Hai", l:"Java", y:2009, c:"#8a5a2a", a:"#ffe0b0", r:"US", s:0, q:1, t:"Masala chai", d:"Spiced masala chai with energy."},
  {n:"Java Russian", l:"Java", y:2010, c:"#3a1a1a", a:"#e8c89a", r:"US", s:0, q:1, t:"Creamy", d:"Coffee in the style of a creamy White Russian cocktail."},
  {n:"Java Toffee", l:"Java", y:2010, c:"#9a5a1f", a:"#ffe0a0", r:"US", s:0, q:1, t:"Toffee", d:"Coffee with toffee."},
  {n:"Java Vanilla Light", l:"Java", y:2010, c:"#ede2cc", a:"#8a6a44", r:"US", s:0, q:1, t:"Vanilla", d:"A light vanilla coffee."},
  {n:"Java Kona Blend", l:"Java", y:2013, c:"#5a3520", a:"#f0c890", r:"US", s:0, q:1, t:"Hawaiian coffee", d:"Smooth coffee with notes of Hawaiian Kona."},
  {n:"Java Cappuccino", l:"Java", y:2013, c:"#7a5a3a", a:"#fff0d8", r:"US", s:0, q:1, t:"Cappuccino", d:"A cappuccino-style coffee Monster."},
  {n:"Java Irish Crème", l:"Java", y:2013, c:"#1f4a2a", a:"#e8d0a0", r:"US", s:1, t:"Irish cream", d:"Coffee with an Irish cream flavor."},
  {n:"Java Salted Caramel", l:"Java", y:2017, c:"#a8692a", a:"#ffe0b0", r:"US, Europe", s:1, t:"Salted caramel", d:"Coffee with cream and salted caramel."},
  {n:"Java Café Latte", l:"Java", y:2018, c:"#d8c3a0", a:"#5a3a20", r:"US", s:1, t:"Latte", d:"A smooth latte with energy."},
  {n:"Java Farmer's Oats", l:"Java", y:2021, c:"#c9a46a", a:"#4a2f1f", r:"US", s:0, q:1, t:"Oat milk", d:"Coffee made with oat milk."},
  {n:"Java 300 French Vanilla", l:"Java", y:2020, c:"#2a1a14", a:"#f3dfb5", r:"US", s:0, q:1, t:"300 mg caffeine", d:"A triple dose of caffeine and French vanilla."},
  {n:"Java 300 Mocha", l:"Java", y:2020, c:"#1e130e", a:"#b07a4a", r:"US", s:0, q:1, t:"300 mg caffeine", d:"Mocha with 300 mg of caffeine."},
  {n:"Killer Brew Mean Bean", l:"Java", y:2024, c:"#1a110c", a:"#d9b48a", r:"US", s:1, q:1, t:"Extra strong", d:"A stronger version of Mean Bean from the Killer Brew series."},
  {n:"Killer Brew Loca Moca", l:"Java", y:2024, c:"#140d09", a:"#c08a5a", r:"US", s:1, q:1, t:"Extra strong", d:"A stronger version of Loca Moca from the Killer Brew series."},
  {n:"Java Dubai Chocolate", l:"Java", y:2026, c:"#3b2216", a:"#7fbf4a", r:"US", s:1, t:"Dubai chocolate", d:"Coffee with the trending pistachio \"Dubai chocolate\" flavor."},
  {n:"Espresso + Cream", l:"Java", y:2018, c:"#2e1d14", a:"#f0d8b8", r:"US", s:0, q:1, t:"Triple espresso", d:"A mini can: triple espresso with cream."},
  {n:"Espresso Vanilla", l:"Java", y:2018, c:"#3a281c", a:"#fff0c8", r:"US", s:0, q:1, t:"Vanilla", d:"Espresso with vanilla in a small can."},
  {n:"Espresso Salted Caramel", l:"Java", y:2019, c:"#7a4a1f", a:"#ffd9a0", r:"US", s:0, q:1, t:"Caramel", d:"Espresso with salted caramel."},

  // ── HYDRO ────────────────────────────────────────────────────────
  {n:"Hydro Mean Green", l:"Hydro", y:2017, c:"#5fd34a", a:"#e8ffe0", r:"US", s:0, q:1, t:"Citrus", d:"Non-carbonated energy water with citrus."},
  {n:"Hydro Blue Ice", l:"Hydro", y:2017, c:"#3aa6ff", a:"#e0f4ff", r:"US", s:0, t:"Blue raspberry", d:"Icy non-carbonated blue raspberry."},
  {n:"Hydro Tropical Thunder", l:"Hydro", y:2017, c:"#ff8a3d", a:"#fff0d0", r:"US", s:0, t:"Tropical", d:"Non-carbonated tropical fruit."},
  {n:"Hydro Manic Melon", l:"Hydro", y:2018, c:"#ff6a8a", a:"#c8ffb0", r:"US", s:0, t:"Melon-watermelon", d:"Non-carbonated melon and watermelon."},
  {n:"Hydro Purple Passion", l:"Hydro", y:2019, c:"#8a3ad6", a:"#f0e0ff", r:"US", s:0, t:"Passion fruit", d:"Non-carbonated purple passion fruit."},

  // ── DRAGON TEA / MUSCLE ──────────────────────────────────────────
  {n:"Dragon Tea Green", l:"Dragon Tea", y:2016, c:"#2f7a3a", a:"#ffd86b", r:"US", s:0, q:1, t:"Green tea", d:"Green tea with energy."},
  {n:"Dragon Tea White", l:"Dragon Tea", y:2016, c:"#e8e4d8", a:"#7a5a2a", r:"US", s:0, q:1, t:"White tea", d:"A delicate white tea."},
  {n:"Muscle Vanilla", l:"Muscle", y:2014, c:"#f0e6cc", a:"#1a1a1a", r:"US", s:0, q:1, t:"Protein", d:"A caffeinated vanilla protein shake."},
  {n:"Muscle Chocolate", l:"Muscle", y:2014, c:"#4a2e1e", a:"#e8c89a", r:"US", s:0, q:1, t:"Protein", d:"A chocolate protein shake."},
  {n:"Muscle Strawberry", l:"Muscle", y:2015, c:"#ff7a9a", a:"#ffffff", r:"US", s:0, q:1, t:"Protein", d:"A strawberry protein Monster."},
  {n:"Muscle Coffee", l:"Muscle", y:2015, c:"#3a2418", a:"#c8a07a", r:"US", s:0, q:1, t:"Protein", d:"A coffee protein shake."},

  // ── SIGNATURE EDITIONS & COLLABS ─────────────────────────────────
  {n:"VR46 «The Doctor»", l:"Collabs", y:2011, c:"#ffe21a", a:"#1a1a1a", r:"Germany, Italy, Poland, Czech Republic, Hungary, UK, Japan (2018–2024)", s:1, lim:1, t:"Orange", d:"Valentino Rossi's yellow can with \"The Doctor\" branding, orange and lemon flavor. Japan got a limited \"Monster Rossi\" in 2018 and sold The Doctor from 2021 to 2024."},
  {n:"VR46 Zero Sugar", l:"Collabs", y:2024, c:"#1a1a1a", a:"#ffe21a", r:"Germany, France, Netherlands, Czech Republic, Poland, Hungary, UK", s:1, lim:1, q:1, t:"Zero sugar", d:"A zero-sugar version of Valentino Rossi's can. Sold only in Europe."},
  {n:"LH44 Lewis Hamilton", l:"Collabs", y:2022, c:"#d8201f", a:"#ffd21f", r:"Europe, US", s:0, lim:1, t:"LH44", d:"Red can with a yellow and black pattern — a collab with Lewis Hamilton."},
  {n:"Full Throttle Zero Sugar", l:"Collabs", y:2025, c:"#1f4fd8", a:"#ffd21f", r:"UK, Italy, Spain, Portugal, Poland, Netherlands, Sweden, Hungary", s:1, q:1, t:"Zero sugar", d:"Blue can with white text and a yellow logo. This flavor was also previously sold as \"Lewis Hamilton\". Sold only in Europe."},
  {n:"Lando Norris Zero Sugar", l:"Collabs", y:2025, c:"#111111", a:"#d4ff1f", r:"Europe, US", s:1, lim:1, t:"Melon-yuzu", d:"Melon and yuzu, black can with a neon yellow pattern. Launched in the US in February 2026."},

  // ── REGIONAL: EUROPE ─────────────────────────────────────────────
  {n:"Top Speed Zero Sugar", l:"Collabs", y:2025, c:"#e9e9ec", a:"#ff8a5a", r:"Germany, France, Czech Republic", s:1, lim:1, q:1, t:"Peach-nectarine", d:"A zero-sugar European flavor: peach and nectarine, 160 mg of caffeine. Listed on the site next to the racers' signature cans."},

  // ── REGIONAL: JAPAN ──────────────────────────────────────────────
  {n:"Monster Coffee (Japan)", l:"Java", y:2014, c:"#5a3a26", a:"#f0d8b8", r:"Japan (exclusive)", s:0, t:"Café au lait", d:"A Japanese coffee Monster in a 250 g can, based on café au lait. Launched in October 2014, discontinued long ago."},
  {n:"Super Fuel Blue Streak", l:"Super Fuel", y:2021, c:"#1f6fd8", a:"#bfe8ff", r:"Japan, US", s:0, lim:1, t:"Blue Hawaii", d:"The first sports-drink Monster in Japan: non-carbonated, 550 ml bottle, 148 mg of caffeine. The taste is a Blue Hawaii cocktail."},
  {n:"Super Fuel Red Dawg", l:"Super Fuel", y:2021, c:"#c8203a", a:"#ffd0d6", r:"Japan, US", s:0, lim:1, t:"Mixed berry", d:"A non-carbonated sports Monster with mixed berries in a 550 ml bottle. Limited release from August 2021."},
  {n:"Super Fuel Killer Kiwi", l:"Super Fuel", y:2022, c:"#5fbf2a", a:"#2a1a0a", r:"Japan", s:0, lim:1, t:"Kiwi", d:"A non-carbonated kiwi sports Monster. Launched in Japan in June 2022."},
];
