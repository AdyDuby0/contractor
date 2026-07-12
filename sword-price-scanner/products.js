/*
 * SEED PRODUCT DATABASE — Sword Price Scanner
 * ------------------------------------------------------------------
 * Transcribed from the handwritten inventory sheet (Adobe_Scan_11.7.2026).
 *
 * IMPORTANT: The prices/stock below were read from HANDWRITING and are a
 * best-effort starting point. Every item is marked `verified: false`.
 * The seller should tap through items in the app and confirm each price
 * (the "Confirm" toggle flips it to verified). Edits are saved on the
 * phone and can be exported/backed up from the app.
 *
 * Fields per product:
 *   code      - the code printed / written on the tag (what you look up)
 *   name      - product / character name where known ("" if unknown)
 *   category  - group heading from the sheet
 *   eur       - price in EUR   (null = not read / blank on sheet)
 *   huf       - price in Hungarian Forint (null = blank).  On the sheet the
 *               "OUT" column held these, written in thousands (20 -> 20000).
 *   stock     - "BALANCE" column (units in stock; null = blank)
 *   verified  - false until the seller confirms the price in the app
 *
 * Cross-check used while transcribing: EUR:HUF ran about 1 : 360-400
 * (e.g. 55->20000, 65->23000, 75->27000, 85->30000, 95->38000, 110->44000).
 */
window.SEED_PRODUCTS = [
  // ---------------- One Piece ----------------
  { code: "661BK",   name: "Roronoa Zoro (One Piece)", category: "One Piece", eur: 55, huf: 20000, stock: 2,  verified: false },
  { code: "661WT",   name: "Roronoa Zoro (One Piece)", category: "One Piece", eur: 55, huf: 20000, stock: null, verified: false },
  { code: "661V",    name: "Roronoa Zoro Enma (One Piece)", category: "One Piece", eur: 55, huf: 20000, stock: 5, verified: false },
  { code: "664-2",   name: "One Piece",                category: "One Piece", eur: 55, huf: null,  stock: 2,  verified: false },
  { code: "9418",    name: "One Piece (511)",          category: "One Piece", eur: 55, huf: null,  stock: 6,  verified: false },
  { code: "9416",    name: "One Piece (512)",          category: "One Piece", eur: 55, huf: null,  stock: 6,  verified: false },
  { code: "9413",    name: "Sendai Kitetsu, Roronoa Zoro (One Piece, 513)", category: "One Piece", eur: 55, huf: null, stock: 7, verified: false },
  { code: "9461",    name: "One Piece",                category: "One Piece", eur: 55, huf: null,  stock: 2,  verified: false },
  { code: "690",     name: "One Piece",                category: "One Piece", eur: 55, huf: null,  stock: 3,  verified: false },
  { code: "521R",    name: "One Piece",                category: "One Piece", eur: 55, huf: null,  stock: 3,  verified: false },
  { code: "521RD(L)",name: "One Piece",                category: "One Piece", eur: 75, huf: 20000, stock: 5,  verified: false },
  { code: "521RD(XL)",name:"One Piece",                category: "One Piece", eur: 75, huf: 27000, stock: 1,  verified: false },
  { code: "9477",    name: "One Piece",                category: "One Piece", eur: 75, huf: 27000, stock: 2,  verified: false },
  { code: "710",     name: "One Piece",                category: "One Piece", eur: null, huf: null, stock: 1,  verified: false },
  { code: "711",     name: "One Piece",                category: "One Piece", eur: null, huf: null, stock: 1,  verified: false },

  // ---------------- Elden Ring ----------------
  { code: "9362",    name: "Elden Ring",  category: "Elden Ring", eur: 65, huf: 23000, stock: 3, verified: false },
  { code: "9373",    name: "Elden Ring",  category: "Elden Ring", eur: 65, huf: 23000, stock: 3, verified: false },
  { code: "9374",    name: "Elden Ring",  category: "Elden Ring", eur: 65, huf: 23000, stock: 3, verified: false },
  { code: "9374A",   name: "Elden Ring",  category: "Elden Ring", eur: 65, huf: 23000, stock: 3, verified: false },
  { code: "25900",   name: "Elden Ring",  category: "Elden Ring", eur: 65, huf: null,  stock: 1, verified: false },

  // ---------------- Solo ----------------
  { code: "25956",   name: "", category: "Solo", eur: 75, huf: 27000, stock: 1, verified: false },
  { code: "249111-1",name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "93104",   name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "2410BS",  name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "7088",    name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "25974",   name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "25975",   name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "25964S",  name: "", category: "Solo", eur: 75, huf: null,  stock: 1, verified: false },
  { code: "25954",   name: "", category: "Solo", eur: 75, huf: 27000, stock: 1, verified: false },

  // ---------------- Kirito ----------------
  { code: "554",     name: "Kirito", category: "Kirito", eur: 75, huf: 27000, stock: 3, verified: false },
  { code: "561-2",   name: "Kirito", category: "Kirito", eur: 75, huf: 27000, stock: 3, verified: false },
  { code: "561-4",   name: "Kirito", category: "Kirito", eur: 85, huf: 30000, stock: 2, verified: false },
  { code: "570",     name: "Kirito", category: "Kirito", eur: 85, huf: 30000, stock: 2, verified: false },

  // ---------------- Small ----------------
  { code: "644",     name: "", category: "Small", eur: 55, huf: 20000, stock: 10, verified: false },
  { code: "670",     name: "", category: "Small", eur: 45, huf: 16000, stock: 2,  verified: false },
  { code: "678",     name: "", category: "Small", eur: 45, huf: 16000, stock: 3,  verified: false },
  { code: "HK27033", name: "", category: "Small", eur: 35, huf: 14000, stock: 5,  verified: false },
  { code: "HK26027", name: "", category: "Small", eur: 35, huf: 14000, stock: 4,  verified: false },
  { code: "HK27035", name: "", category: "Small", eur: 35, huf: 14000, stock: 4,  verified: false },
  { code: "HK7701",  name: "", category: "Small", eur: 25, huf: 10000, stock: 6,  verified: false },
  { code: "H2028",   name: "", category: "Small", eur: 45, huf: 16000, stock: 3,  verified: false },
  { code: "FL14242", name: "", category: "Small", eur: 25, huf: 10000, stock: 5,  verified: false },
  { code: "228127",  name: "", category: "Small", eur: 45, huf: 16000, stock: 2,  verified: false },
  { code: "228133",  name: "", category: "Small", eur: 65, huf: 23000, stock: 2,  verified: false },
  { code: "22235",   name: "", category: "Small", eur: 30, huf: 12000, stock: 2,  verified: false },
  { code: "22205",   name: "", category: "Small", eur: 30, huf: 12000, stock: 2,  verified: false },
  { code: "18227",   name: "", category: "Small", eur: null, huf: null, stock: 2, verified: false },
  { code: "22248-1", name: "", category: "Small", eur: 30, huf: 14000, stock: 2,  verified: false },
  { code: "HK7755",  name: "", category: "Small", eur: 95, huf: 38000, stock: 2,  verified: false },
  { code: "HK7728",  name: "", category: "Small", eur: 25, huf: 10000, stock: 4,  verified: false },
  { code: "FL17955", name: "", category: "Small", eur: 45, huf: 20000, stock: 3,  verified: false },
  { code: "9394A",   name: "", category: "Small", eur: null, huf: null, stock: 1, verified: false },
  { code: "9398",    name: "", category: "Small", eur: null, huf: null, stock: 1, verified: false },
  { code: "697",     name: "", category: "Small", eur: 65, huf: 23000, stock: 3,  verified: false },
  { code: "W7005",   name: "", category: "Small", eur: 75, huf: 27000, stock: 1,  verified: false },
  { code: "625-2",   name: "", category: "Small", eur: null, huf: null, stock: 1, verified: false },
  { code: "26196",   name: "", category: "Small", eur: 85, huf: 34000, stock: 3,  verified: false },
  { code: "ZS9532",  name: "", category: "Small", eur: 75, huf: 27000, stock: 3,  verified: false },
  { code: "158",     name: "", category: "Small", eur: null, huf: null, stock: null, verified: false },
  { code: "735",     name: "", category: "Small", eur: null, huf: null, stock: null, verified: false },
  { code: "94125",   name: "", category: "Small", eur: 75, huf: 27000, stock: 3,  verified: false },
  { code: "94111B",  name: "", category: "Small", eur: 75, huf: 27000, stock: 3,  verified: false },

  // ---------------- Ichigo (Bleach) ----------------
  { code: "514",     name: "Ichigo (Bleach)", category: "Ichigo", eur: 55, huf: 20000, stock: 6, verified: false },
  { code: "514W",    name: "Ichigo (Bleach)", category: "Ichigo", eur: 55, huf: 20000, stock: 3, verified: false },
  { code: "515(L)",  name: "Ichigo (Bleach)", category: "Ichigo", eur: 75, huf: 27000, stock: 4, verified: false },
  { code: "542",     name: "Ichigo (Bleach)", category: "Ichigo", eur: 55, huf: 20000, stock: 5, verified: false },
  { code: "543(L)",  name: "Ichigo (Bleach)", category: "Ichigo", eur: 75, huf: 20000, stock: 4, verified: false },
  { code: "9482",    name: "Ichigo (Bleach)", category: "Ichigo", eur: 55, huf: 20000, stock: 3, verified: false },
  { code: "565",     name: "Ichigo (Bleach)", category: "Ichigo", eur: 75, huf: 27000, stock: 2, verified: false },
  { code: "566",     name: "Ichigo (Bleach)", category: "Ichigo", eur: 45, huf: 16000, stock: 2, verified: false },

  // ---------------- Sasuke ----------------
  { code: "502BK",   name: "Sasuke", category: "Sasuke", eur: 50, huf: 17000, stock: 5, verified: false },
  { code: "502WT",   name: "Sasuke", category: "Sasuke", eur: 50, huf: 17000, stock: 5, verified: false },

  // ---------------- Bleach ----------------
  { code: "2030BK",  name: "Bleach", category: "Bleach", eur: null, huf: null, stock: 1, verified: false },
  { code: "9444",    name: "Bleach", category: "Bleach", eur: 55, huf: 20000, stock: 5, verified: false },
  { code: "520",     name: "Bleach", category: "Bleach", eur: 55, huf: 20000, stock: 2, verified: false },
  { code: "508",     name: "Bleach", category: "Bleach", eur: 55, huf: 20000, stock: 6, verified: false },
  { code: "559",     name: "Bleach", category: "Bleach", eur: 55, huf: 20000, stock: 3, verified: false },
  { code: "573",     name: "Bleach", category: "Bleach", eur: null, huf: null, stock: 1, verified: false },
  { code: "507",     name: "Bleach", category: "Bleach", eur: 50, huf: 17000, stock: 2, verified: false },
  { code: "507T(L)", name: "Bleach", category: "Bleach", eur: 75, huf: 27000, stock: 3, verified: false },
  { code: "537-2",   name: "Bleach", category: "Bleach", eur: 55, huf: 20000, stock: 3, verified: false },

  // ---------------- DMC (Devil May Cry) ----------------
  { code: "532B",    name: "Devil May Cry", category: "DMC", eur: 55, huf: 20000, stock: 4, verified: false },
  { code: "687B",    name: "Devil May Cry", category: "DMC", eur: null, huf: null, stock: 1, verified: false },

  // ---------------- Movie ----------------
  { code: "320",     name: "", category: "Movie", eur: 55, huf: null, stock: 3, verified: false },
  { code: "319",     name: "", category: "Movie", eur: 55, huf: null, stock: 3, verified: false },
  { code: "9452",    name: "", category: "Movie", eur: null, huf: null, stock: 1, verified: false },
  { code: "612",     name: "", category: "Movie", eur: 100, huf: 36000, stock: 2, verified: false },

  // ---------------- God of War ----------------
  { code: "6096",    name: "God of War", category: "God of War", eur: 180, huf: 64000, stock: 4, verified: false },

  // ---------------- Demon Slayer ----------------
  { code: "650",     name: "Demon Slayer", category: "Demon Slayer", eur: 55, huf: 20000, stock: 3, verified: false },
  { code: "653",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 3, verified: false },
  { code: "654",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 3, verified: false },
  { code: "655",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 1, verified: false },
  { code: "656",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 1, verified: false },
  { code: "657",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 3, verified: false },
  { code: "658",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 5, verified: false },
  { code: "659",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 3, verified: false },
  { code: "662",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 3, verified: false },
  { code: "666",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 3, verified: false },
  { code: "680",     name: "Demon Slayer", category: "Demon Slayer", eur: null, huf: null, stock: 2, verified: false },
  { code: "672",     name: "Demon Slayer", category: "Demon Slayer", eur: 55, huf: 20000, stock: 1, verified: false },

  // ---------------- Not Manga ----------------
  { code: "211",     name: "", category: "Not Manga", eur: 55, huf: 20000, stock: 3, verified: false },
  { code: "696BK",   name: "", category: "Not Manga", eur: 55, huf: 20000, stock: 6, verified: false },
  { code: "696RD",   name: "", category: "Not Manga", eur: 55, huf: 20000, stock: 6, verified: false },
  { code: "625",     name: "", category: "Not Manga", eur: 55, huf: 20000, stock: 2, verified: false },
  { code: "730BK",   name: "", category: "Not Manga", eur: 65, huf: 23000, stock: 3, verified: false },

  // ---------------- Set ----------------
  { code: "736BK",   name: "Set", category: "Set", eur: 65, huf: 23000, stock: 2, verified: false },
  { code: "736WT",   name: "Set", category: "Set", eur: 65, huf: 23000, stock: 2, verified: false },
  { code: "ZS9640A", name: "Set", category: "Set", eur: 95, huf: 38000, stock: 2, verified: false },
  { code: "ZF-S07",  name: "Set", category: "Set", eur: null, huf: null, stock: 1, verified: false },

  // ---------------- Power Ring ----------------
  { code: "151BK",   name: "Power Ring", category: "Power Ring", eur: 85, huf: 34000, stock: 2, verified: false },
  { code: "153BK",   name: "Power Ring", category: "Power Ring", eur: 85, huf: 34000, stock: 2, verified: false },
  { code: "154BK",   name: "Power Ring", category: "Power Ring", eur: 85, huf: 34000, stock: 2, verified: false },
  { code: "156BK(S)",name: "Power Ring", category: "Power Ring", eur: 45, huf: 16000, stock: 2, verified: false },
  { code: "156BK(B)",name: "Power Ring", category: "Power Ring", eur: 85, huf: 34000, stock: 2, verified: false },
  { code: "7766(XXL)",name:"Power Ring", category: "Power Ring", eur: 110, huf: 44000, stock: 5, verified: false },
  { code: "5838",    name: "Power Ring", category: "Power Ring", eur: null, huf: null, stock: null, verified: false },
  { code: "SH198(B)",name: "Power Ring", category: "Power Ring", eur: null, huf: null, stock: 1, verified: false },
  { code: "25965",   name: "Power Ring", category: "Power Ring", eur: null, huf: null, stock: 1, verified: false },
  { code: "707",     name: "Power Ring", category: "Power Ring", eur: null, huf: null, stock: 1, verified: false },

  // ---------------- Lord of the Rings ----------------
  { code: "W5810(640-2)", name: "Lord of the Rings", category: "Lord of the Rings", eur: 110, huf: 44000, stock: 3, verified: false },
  { code: "HK034(151)",   name: "Lord of the Rings", category: "Lord of the Rings", eur: 110, huf: 44000, stock: 3, verified: false },
  { code: "FL16937",      name: "Lord of the Rings", category: "Lord of the Rings", eur: 85,  huf: 30000, stock: 3, verified: false },
  { code: "640",          name: "Lord of the Rings", category: "Lord of the Rings", eur: 110, huf: 44000, stock: 3, verified: false },
  { code: "SH699BK",      name: "Lord of the Rings", category: "Lord of the Rings", eur: 180, huf: 72000, stock: 3, verified: false },
  { code: "H5810",        name: "Lord of the Rings", category: "Lord of the Rings", eur: 160, huf: 64000, stock: 3, verified: false },
  { code: "5911",         name: "Lord of the Rings", category: "Lord of the Rings", eur: 45,  huf: 16000, stock: 4, verified: false },
  { code: "5911B",        name: "Lord of the Rings", category: "Lord of the Rings", eur: 55,  huf: 20000, stock: 4, verified: false },
  { code: "4039",         name: "Lord of the Rings", category: "Lord of the Rings", eur: 35,  huf: 14000, stock: 5, verified: false },
  { code: "4075",         name: "Lord of the Rings", category: "Lord of the Rings", eur: 45,  huf: 16000, stock: 5, verified: false },
  { code: "035AU",        name: "Lord of the Rings", category: "Lord of the Rings", eur: 95,  huf: 40000, stock: 2, verified: false },
  { code: "FL162104",     name: "Lord of the Rings", category: "Lord of the Rings", eur: null, huf: null, stock: 1, verified: false },
  { code: "25111",        name: "Lord of the Rings", category: "Lord of the Rings", eur: null, huf: null, stock: null, verified: false },
  { code: "25992",        name: "Lord of the Rings", category: "Lord of the Rings", eur: null, huf: null, stock: null, verified: false },
  { code: "723",          name: "Lord of the Rings", category: "Lord of the Rings", eur: null, huf: null, stock: null, verified: false },
  { code: "722",          name: "Lord of the Rings", category: "Lord of the Rings", eur: null, huf: null, stock: null, verified: false },
  { code: "23913",        name: "Lord of the Rings", category: "Lord of the Rings", eur: 85,  huf: 34000, stock: 2, verified: false },

  // ---------------- Witcher ----------------
  { code: "637",     name: "The Witcher", category: "Witcher", eur: 110, huf: 44000, stock: 3, verified: false },
  { code: "638",     name: "The Witcher", category: "Witcher", eur: 95,  huf: 38000, stock: 3, verified: false },
  { code: "643",     name: "The Witcher", category: "Witcher", eur: 110, huf: 44000, stock: 3, verified: false },
  { code: "685RD",   name: "The Witcher", category: "Witcher", eur: 110, huf: 44000, stock: 2, verified: false },
  { code: "9320D",   name: "The Witcher", category: "Witcher", eur: 95,  huf: 40000, stock: 2, verified: false },
  { code: "668-3",   name: "The Witcher", category: "Witcher", eur: null, huf: null, stock: null, verified: false },

  // ---------------- Zelda ----------------
  { code: "557",     name: "Zelda", category: "Zelda", eur: 55, huf: 20000, stock: 3, verified: false },
  { code: "557BK",   name: "Zelda", category: "Zelda", eur: 55, huf: 20000, stock: 2, verified: false },
  { code: "585",     name: "Zelda", category: "Zelda", eur: null, huf: null, stock: 1, verified: false },
  { code: "585BK",   name: "Zelda", category: "Zelda", eur: 110, huf: 44000, stock: 3, verified: false },
  { code: "SH695BL", name: "Zelda", category: "Zelda", eur: null, huf: null, stock: null, verified: false },

  // ---------------- Ghost of Yotei ----------------
  { code: "745",     name: "Ghost of Yotei", category: "Ghost of Yotei", eur: 65, huf: 26000, stock: 3, verified: false },
  { code: "747",     name: "Ghost of Yotei", category: "Ghost of Yotei", eur: 65, huf: 21000, stock: 3, verified: false },
  { code: "709",     name: "Ghost of Yotei", category: "Ghost of Yotei", eur: 65, huf: 21000, stock: 3, verified: false },

  // ---------------- Seven Deadly Sins ----------------
  { code: "644-2",   name: "Meliodas Magic (Seven Deadly Sins)", category: "Seven Deadly Sins", eur: null, huf: null, stock: null, verified: false },

  // ---------------- Mini swords ----------------
  { code: "MINI",    name: "Mini sword", category: "Mini", eur: 25, huf: 10000, stock: null, verified: false },

  // ---------------- Wooden swords ----------------
  { code: "BOKKEN",  name: "Wooden sword (bokken)",     category: "Wooden", eur: 35, huf: 14000, stock: null, verified: false },
  { code: "BOKKEN-L",name: "Large wooden sword (odachi)",category: "Wooden", eur: 50, huf: 18000, stock: null, verified: false },
];
