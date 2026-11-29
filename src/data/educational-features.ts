import {
  ArtifactItem,
  EgyptSite,
  HieroglyphSign,
  MysteryTopic,
  QuizQuestion,
} from "@/types/history";

export const MYSTERIES_AND_DISCOVERIES: MysteryTopic[] = [
  {
    id: "scanpyramids-voids",
    title: "The ScanPyramids 'Big Void' (2017) & North Face Corridor (2023)",
    yearOrEra: "2015–Present (Cosmic-Ray Muon Radiography)",
    epistemicStatus: "Established Fact",
    verdictSummary:
      "Empirically confirmed by three independent particle-physics teams in Nature. Two previously unknown internal cavities exist inside Khufu's Great Pyramid—including a 9-meter gabled corridor visually photographed via endoscope in 2023.",
    scientificAnalysis:
      "When secondary cosmic rays collide with Earth's upper atmosphere, they shower harmless subatomic particles called muons that penetrate solid rock but attenuate according to material density. Placing nuclear emulsion films (Nagoya University), scintillator hodoscopes (KEK), and gaseous micromegas detectors (CEA France) inside Khufu's Queen's Chamber and Descending Passage revealed two stark density anomalies: a 9m × 2m horizontal corridor directly behind the North Face chevrons (visually entered with a 6mm fiber-optic borescope in March 2023), and a massive cavity at least 30 meters long directly above the Grand Gallery.",
    evidencePoints: [
      "Statistical significance exceeded 5-sigma across three independent detector technologies (Nature, Nov 2017 & March 2023).",
      "2023 endoscopic camera footage confirmed the North Face Corridor has a clean gabled limestone ceiling, uninscribed dressed walls, and zero modern disturbance.",
      "Active debate centers on function: structural weight-relieving space over the Grand Gallery versus an unentered ceremonial corridor.",
    ],
    image: "/images/scanpyramids-muon-chamber.jpg",
    imageAlt: "Illuminated North Face chevron blocks of the Great Pyramid of Khufu",
    sources: ["scanpyramids-nature", "lehner-complete-pyramids"],
  },
  {
    id: "diary-of-merer",
    title: "The Wadi al-Jarf Papyri: Inspector Merer's Logbook",
    yearOrEra: "Discovered 2013 (Written c. 2566 BCE, Year 26/27 of Khufu)",
    epistemicStatus: "Established Fact",
    verdictSummary:
      "The single greatest textual discovery of 21st-century Egyptology: authentic eyewitness papyrus spreadsheets recording the exact river logistics used to finish Khufu's Great Pyramid.",
    scientificAnalysis:
      "Excavating sealed limestone boat-storage galleries along the Red Sea coast at Wadi al-Jarf, Pierre Tallet (Sorbonne) and Gregory Marouard uncovered hundreds of Fourth Dynasty papyrus fragments—the oldest inscribed papyri ever found. Papyrus Jarf A and B preserve daily two-column schedules kept by an official named Merer leading a 40-man boat phyle ('Ta-Wer'). Merer logs hauling fine white limestone blocks from north/south Tura quarries across the inundated Nile into 'Ro-She Khufu' (the harbor basin of Giza) overseen personally by Khufu's half-brother, Vizier Ankhhaf.",
    evidencePoints: [
      "Directly names 'Akhet-Khufu' (Great Pyramid) and Vizier Ankhhaf ('Overseer of Ro-She Khufu'), matching Ankhhaf's mastaba G 7510 in Giza's Eastern Cemetery.",
      "Demonstrates sophisticated state accounting, standardized 10-day work weeks, and reliance on seasonal Nile flood canals.",
    ],
    image: "/images/merer-papyrus-artifact.jpg",
    imageAlt: "Hieratic papyrus administrative logbook study inspired by the Diary of Merer",
    sources: ["tallet-wadi-al-jarf", "digital-giza"],
  },
  {
    id: "ahramat-nile-branch",
    title: "The Lost 'Ahramat' Branch of the Nile",
    yearOrEra: "Mapped 2022–2024 (Radar Satellite & Sediment Cores)",
    epistemicStatus: "Established Fact",
    verdictSummary:
      "Geophysical radar, deep soil coring, and fossil pollen studies confirm that an extinct 64-kilometer western distributary of the Nile once flowed directly past the foot of 31 Egyptian pyramids, including Giza.",
    scientificAnalysis:
      "Modern visitors see the Nile 8 kilometers east of the Giza pyramids across dense urban Cairo, raising long-standing puzzles about how 70-ton Aswan granite beams reached the desert plateau. Studies led by Eman Ghoneim (2024) and Hader Sheisha (2022) combined Sentinel-1 radar imagery, electromagnetic tomography, and 4,500-year-old pollen cores from Khufu's harbor basin—confirming a deep, navigable waterway ('The Ahramat Branch') fed perpendicular causeway docks right below the Valley Temples before aridification shifted the Nile eastward.",
    evidencePoints: [
      "Explains why 31 Old and Middle Kingdom pyramids cluster along a narrow desert strip between Lisht and Abu Rawash.",
      "Corroborates Merer's logbooks describing sailing stone barges directly into Giza's artificial basins.",
    ],
    image: "/images/pyramid-construction-quarry.jpg",
    imageAlt: "Nile harbor stone unloading beside the Giza causeway",
    sources: ["tallet-wadi-al-jarf", "lehner-complete-pyramids"],
  },
  {
    id: "narrow-shafts-astronomy",
    title: "The Four Narrow 'Star / Model Shafts' & Copper-Handled Doors",
    yearOrEra: "1872, 1964, & 1993–2011 Robotic Expeditions",
    epistemicStatus: "Historical Interpretation",
    verdictSummary:
      "Clearly non-structural for human passage (only ~20 × 20 cm wide), these precision shafts couldn't serve simple air ventilation because the Queen's Chamber pair was sealed at both ends—pointing instead to stellar soul ascension rites.",
    scientificAnalysis:
      "Only the Great Pyramid possesses four narrow diagonal shafts cutting through its core masonry. In 1964, astronomer Virginia Trimble and Egyptologist Alexander Badawy demonstrated that around 2560 BCE, the King's Chamber north shaft pointed toward Thuban (Alpha Draconis, the Old Kingdom pole star among the 'Imperishable Stars') while the south shaft targeted Orion's Belt (associated with Osiris in the Pyramid Texts). Between 1993 and 2011, micro-robots (Upuaut-2, Pyramid Rover, Djedi) crawled 65 meters up the sealed Queen's Chamber shafts, photographing Tura limestone portcullis slabs fitted with two copper pins and red-ochre hieratic builder marks on the hidden chamber floor behind them.",
    evidencePoints: [
      "Queen's Chamber shafts did not pierce the inner chamber wall until Waynman Dixon chiseled open a 13 cm crust in 1872, refuting practical 'air duct' claims.",
      "Red ochre markings filmed by the Djedi snake-camera in 2011 appear to be quarry measurement numerals rather than mystical codes.",
    ],
    image: "/images/grand-gallery-interior.jpg",
    imageAlt: "Precision dressed limestone courses inside the Great Pyramid",
    sources: ["lehner-complete-pyramids", "digital-giza", "petrie-pyramids-temples"],
  },
  {
    id: "sphinx-erosion-debate",
    title: "The Sphinx Water-Erosion Hypothesis vs. Fourth Dynasty Stratigraphy",
    yearOrEra: "1990s Geological Debate vs. Archaeological Context",
    epistemicStatus: "Debated Theory",
    verdictSummary:
      "While geologist Robert Schoch proposed in 1991 that vertical fissures in the Sphinx enclosure reflected prehistoric rainfall (7000–5000 BCE), mainstream archaeologists and geologists explain the weathering through salt exfoliation, flash runoff, and direct Fourth Dynasty quarry stratigraphy.",
    scientificAnalysis:
      "The western and southern walls of the Sphinx enclosure ditch exhibit rounded, undulating vertical weathering profiles cutting through Alternating Member II limestone beds. Proponents of an older Sphinx argue such profiles require heavy pre-dynastic precipitation. However, geoarchaeologists (James Harrell, Colin Reader, Mark Lehner, Thomas Gauri) demonstrate two decisive counter-facts: (1) massive multi-ton limestone blocks quarried directly out of the Sphinx ditch were used to build Khafre's adjacent Sphinx Temple and Valley Temple—meaning excavating the Sphinx and building Fourth Dynasty temples was one single simultaneous quarry operation; (2) porous Mokattam Member II marl absorbs morning dew that crystallizes halite/gypsum salts, rapidly flaking stone in centuries rather than millennia.",
    evidencePoints: [
      "Zero pottery, flint tools, settlements, or monuments anywhere in Egypt corroborate a megalithic stone-carving civilization in 7000 BCE.",
      "Geological matching of fossils and bedding planes proves Sphinx Temple core blocks came directly out of the Sphinx's own quarry trench in c. 2550 BCE.",
    ],
    image: "/images/sphinx-dawn-editorial.jpg",
    imageAlt: "Weathered Mokattam limestone strata along the body of the Great Sphinx",
    sources: ["lehner-complete-pyramids", "digital-giza", "unesco-memphis"],
  },
  {
    id: "myths-slaves-and-aliens",
    title: "Debunking Myths: Enslaved Laborers & Non-Human Builders",
    yearOrEra: "450 BCE Folklore & Modern Pseudohistory",
    epistemicStatus: "Myth & Legend",
    verdictSummary:
      "Archaeology provides an unbroken, step-by-step physical record of human Egyptian experimentation, tool marks, builder graffiti, workers' cemeteries, and administrative receipts.",
    scientificAnalysis:
      "Two popular myths distort public understanding of Giza. First, the notion of whip-driven enslaved masses stems from Herodotus's Greek travelogue written 2,100 years after Khufu and amplified by Hollywood epics; excavations of Heit el-Ghurab prove builders ate prime cattle beef, lived in organized galleries, and received honorable burials beside the royal pyramids. Second, claims that ancient Egyptians lacked the technology to build Giza ignore the clear 120-year evolutionary trail of trial and error—from Djoser's stepped mastaba to Meidum's casing collapse and Sneferu's mid-construction angle correction on the Bent Pyramid—alongside copper-saw kerfs, quarrymen's ochre gang names, and Merer's daily stone-hauling spreadsheets.",
    evidencePoints: [
      "Builders' skeletons show high protein diets and sophisticated medical treatment—including healed cranial surgery and splinted fractures.",
      "Every engineering technique at Giza evolved measurably across Third and early Fourth Dynasty sites in Egypt.",
    ],
    image: "/images/khufu-solar-barque.jpg",
    imageAlt: "Old Kingdom Egyptian master carpentry and engineering in Khufu's Solar Vessel",
    sources: ["lehner-complete-pyramids", "tallet-wadi-al-jarf", "digital-giza"],
  },
];

export const HIEROGLYPH_SIGNS: HieroglyphSign[] = [
  {
    id: "akhet",
    glyph: "𓈌",
    gardinerCode: "N27",
    transliteration: "ꜣḫt (Akhet)",
    phoneticValue: "akhet",
    meaning: "The Solar Horizon",
    symbolDescription:
      "Sun disk rising or setting between twin desert mountain peaks. Root of 'Akhet-Khufu' ('The Horizon of Khufu'), naming the Great Pyramid as the luminous threshold where the deceased king merges with Ra.",
    category: "Architectural Term",
  },
  {
    id: "mer",
    glyph: "𓉴",
    gardinerCode: "O24",
    transliteration: "mr (Mer)",
    phoneticValue: "mer",
    meaning: "Pyramid",
    symbolDescription:
      "Stepped/sloped stone triangle resting on a leveled foundation baseline. The actual indigenous Egyptian word for a pyramid ('Mer'); our English word 'pyramid' comes much later from Greek 'pyramis' (wheat cake).",
    category: "Architectural Term",
  },
  {
    id: "ankh",
    glyph: "𓋹",
    gardinerCode: "S34",
    transliteration: "ꜥnḫ (Ankh)",
    phoneticValue: "ankh",
    meaning: "Eternal Life / Living",
    symbolDescription:
      "Looped sandal-strap or sacred knot held by deities to the nostrils of the king to impart the breath of undying life; appears in 'Shesep-ankh' ('Living Image,' root of 'Sphinx').",
    category: "Royal & Sacred Ideogram",
  },
  {
    id: "djed",
    glyph: "𓊽",
    gardinerCode: "R11",
    transliteration: "ḏd (Djed)",
    phoneticValue: "djed",
    meaning: "Enduring Stability",
    symbolDescription:
      "Stylized reed column later associated with the spine of Osiris, signifying permanent structural and cosmic endurance ('Given stability like Ra forever').",
    category: "Royal & Sacred Ideogram",
  },
  {
    id: "ra",
    glyph: "𓇳",
    gardinerCode: "N5",
    transliteration: "rꜥ (Ra)",
    phoneticValue: "ra / re",
    meaning: "The Sun God Ra / Day",
    symbolDescription:
      "Centered solar disk. Placed first inside royal cartouches out of honorific transposition even when pronounced at the end of names like Khaf-Ra and Men-kau-Ra.",
    category: "Royal & Sacred Ideogram",
  },
  {
    id: "nefer",
    glyph: "𓄤",
    gardinerCode: "F35",
    transliteration: "nfr (Nefer)",
    phoneticValue: "nefer",
    meaning: "Perfection, Beauty, Harmony",
    symbolDescription:
      "Heart and windpipe (trachea), forming the core of Pharaoh Sneferu's name ('He Who Makes Harmonious/Perfect').",
    category: "Royal & Sacred Ideogram",
  },
  {
    id: "ka",
    glyph: "𓂓",
    gardinerCode: "D28",
    transliteration: "kꜣ (Ka)",
    phoneticValue: "ka",
    meaning: "Vital Soul / Spiritual Double",
    symbolDescription:
      "Two upraised human arms embracing and transmitting vital ancestral life-force; tripled as 'Kau' inside Pharaoh Menkaure's cartouche.",
    category: "Royal & Sacred Ideogram",
  },
  {
    id: "nsw-bity",
    glyph: "𓆥",
    gardinerCode: "M23-L2",
    transliteration: "nsw-bjtj (Nesu-Bity)",
    phoneticValue: "nesu-bity",
    meaning: "King of Upper and Lower Egypt",
    symbolDescription:
      "Sedge plant of Upper Egypt paired with the honeybee of the Lower Nile Delta—preceding the throne cartouche of Old Kingdom monarchs.",
    category: "Royal & Sacred Ideogram",
  },
  {
    id: "kh",
    glyph: "𓐍",
    gardinerCode: "Aa1",
    transliteration: "ḫ (Kh)",
    phoneticValue: "kh",
    meaning: "Uniliteral 'Kh' (Sieve / Placenta)",
    symbolDescription:
      "Woven basket sieve representing the guttural 'kh' consonant opening Pharaoh Khufu's royal cartouche.",
    category: "Uniliteral Phonogram",
  },
  {
    id: "w-chick",
    glyph: "𓅱",
    gardinerCode: "G43",
    transliteration: "w (W / U)",
    phoneticValue: "w / u",
    meaning: "Uniliteral 'W/U' (Quail Chick)",
    symbolDescription:
      "Young quail chick representing the vowel-glide 'u/w' appearing twice in Khufu (Kh-w-f-w) and at the end of Sneferu.",
    category: "Uniliteral Phonogram",
  },
  {
    id: "f-viper",
    glyph: "𓆑",
    gardinerCode: "I9",
    transliteration: "f (F)",
    phoneticValue: "f",
    meaning: "Uniliteral 'F' & Pronoun 'His/He'",
    symbolDescription:
      "Horned desert viper (Cerastes cerastes); spells both the 'f' sound and the masculine suffix 'he/his' in Khufu ('He protects me') and Khafre ('He appears like Ra').",
    category: "Uniliteral Phonogram",
  },
  {
    id: "mn-board",
    glyph: "𓏠",
    gardinerCode: "Y5",
    transliteration: "mn (Men)",
    phoneticValue: "men",
    meaning: "Established / Firm (Senet Gameboard)",
    symbolDescription:
      "Senet gaming board set with pieces, expressing unshakable permanence in Memphis ('Men-nefer') and Pharaoh Menkaure ('Eternal are the Souls of Ra').",
    category: "Architectural Term",
  },
];

export const EGYPT_PYRAMID_NETWORK: EgyptSite[] = [
  {
    id: "giza",
    name: "Giza Plateau (Akhet-Khufu)",
    ancientName: "Rostau / Akhet-Khufu",
    region: "Lower Egypt / Memphite Necropolis",
    coordinatesLabel: "29°58'45\"N, 31°08'03\"E",
    mapX: 47,
    mapY: 22,
    roleInPyramidAge: "Supreme Fourth Dynasty Royal Necropolis & Harbor Complex",
    description:
      "Elevated Eocene Mokattam limestone promontory overlooking the Nile Delta apex, housing the pyramids of Khufu, Khafre, and Menkaure, the Great Sphinx, royal boat pits, and the Heit el-Ghurab builders' city.",
    distanceFromGizaKm: 0,
    keyFinds: ["Great Pyramid & ScanPyramids Voids", "Khufu 43.4m Cedar Ship", "Khafre Diorite Statue", "Heit el-Ghurab Bakeries"],
  },
  {
    id: "tura",
    name: "Tura & Maasara Limestone Quarries",
    ancientName: "Ro-Au ('The Narrow Opening / Fine Quarry')",
    region: "Lower Egypt / Memphite Necropolis",
    coordinatesLabel: "29°56'N, 31°17'E (East Bank)",
    mapX: 55,
    mapY: 25,
    roleInPyramidAge: "Subterranean Source of Fine White Casing Limestone",
    description:
      "Located just 13–15 km southeast across the Nile from Giza. Deep underground cave galleries yielded fine-grained, fossil-free white limestone shipped to Giza in 2–3 day round trips logged in Inspector Merer's papyri.",
    distanceFromGizaKm: 15,
    keyFinds: ["Subterranean pillar-and-stall galleries", "Destination in Merer's Papyrus Jarf A/B"],
  },
  {
    id: "saqqara",
    name: "Saqqara & Memphis",
    ancientName: "Ineb-Hedj ('White Walls') / Saqqara",
    region: "Lower Egypt / Memphite Necropolis",
    coordinatesLabel: "29°52'17\"N, 31°12'59\"E",
    mapX: 48,
    mapY: 28,
    roleInPyramidAge: "Royal Administrative Capital & Birthplace of Stone Architecture",
    description:
      "Memphis served as Egypt's Old Kingdom administrative hub while the overlooking Saqqara plateau housed Imhotep's Step Pyramid for Djoser and the Fifth Dynasty Pyramid of Unas bearing the earliest Pyramid Texts.",
    distanceFromGizaKm: 19,
    keyFinds: ["Step Pyramid of Djoser", "Pyramid Texts of Unas", "Serapeum & Elite Tombs"],
  },
  {
    id: "dahshur",
    name: "Dahshur & Meidum",
    ancientName: "Kha-Sneferu ('Sneferu Appears')",
    region: "Lower Egypt / Memphite Necropolis",
    coordinatesLabel: "29°48'23\"N, 31°12'29\"E",
    mapX: 46,
    mapY: 34,
    roleInPyramidAge: "Sneferu's Structural Engineering Proving Grounds",
    description:
      "Where Khufu's father Sneferu transitioned from stepped masonry at Meidum through the angle-corrected Bent Pyramid to the world's first smooth-sided colossal pyramid—the Red Pyramid.",
    distanceFromGizaKm: 26,
    keyFinds: ["Bent Pyramid (intact casing)", "Red Pyramid corbelled vaults", "Middle Kingdom Cedar Boats"],
  },
  {
    id: "wadi-al-jarf",
    name: "Wadi al-Jarf Red Sea Port",
    ancientName: "Royal Harbor of Khufu on the Sea of Turquoise",
    region: "Eastern Desert & Red Sea",
    coordinatesLabel: "28°53'N, 32°33'E (Gulf of Suez)",
    mapX: 74,
    mapY: 44,
    roleInPyramidAge: "Oldest Known Artificial Seaport & Copper/Turquoise Conduit",
    description:
      "Built under Sneferu and Khufu with an L-shaped submerged stone mole and 30 rock-cut ship galleries to launch expeditions across the Gulf of Suez to Sinai copper mines needed for stonecutters' chisels.",
    distanceFromGizaKm: 180,
    keyFinds: ["Diary of Merer (Papyrus Jarf A–F)", "Stone ship anchors", "Khufu storage jar sealings"],
  },
  {
    id: "hatnub",
    name: "Hatnub Alabaster Quarries",
    ancientName: "Hatnub ('Mansion of Gold / Travertine')",
    region: "Middle & Upper Egypt",
    coordinatesLabel: "27°33'N, 31°00'E",
    mapX: 52,
    mapY: 57,
    roleInPyramidAge: "Calcite Alabaster Quarry & Khufu Steep Ramp Site",
    description:
      "Eastern Desert quarry supplying translucent banded travertine ('Egyptian alabaster') for royal temple floors and vessels; in 2018 archaeologists uncovered a Khufu-dated steep haulage ramp flanked by post-holes and stairs.",
    distanceFromGizaKm: 275,
    keyFinds: ["Khufu-inscribed rock-cut ramp with rope post-holes", "Old Kingdom quarry inscriptions"],
  },
  {
    id: "aswan",
    name: "Aswan Pink Granite Quarries",
    ancientName: "Swenet / Abu (Elephantine)",
    region: "First Cataract",
    coordinatesLabel: "24°04'38\"N, 32°53'40\"E",
    mapX: 60,
    mapY: 88,
    roleInPyramidAge: "Southern Megalithic Source of 70-Ton King's Chamber Beams",
    description:
      "Located 800+ km upstream at the Nile's First Cataract. Master quarrymen pounded out 45-to-70-ton monolithic rose granite beams with dolerite spheres and floated them northward during the annual summer inundation.",
    distanceFromGizaKm: 860,
    keyFinds: ["King's Chamber granite source", "Dolerite pounder beds", "Unfinished Obelisk trenching"],
  },
];

export const ARTIFACT_GALLERY: ArtifactItem[] = [
  {
    id: "merer-logbook",
    name: "Papyrus Jarf A & B ('The Diary of Merer')",
    date: "c. 2566 BCE (Year 26/27 of Khufu)",
    provenance: "Galleries G1/G2, Wadi al-Jarf, Red Sea Coast (Excavated 2013)",
    currentMuseum: "Egyptian Museum / Grand Egyptian Museum, Cairo",
    material: "Cyperus papyrus inscribed in carbon-black and red-ochre hieratic ink",
    dimensions: "Multiple reconstructed rolls up to ~70 cm surviving segments",
    description:
      "First-hand administrative journal recording daily stone-transport voyages between Tura quarries and Giza ('Akhet-Khufu') by Inspector Merer and his 40-man naval phyle.",
    significance:
      "Eliminates centuries of speculation by documenting exact transit times, canal routes, workforce titles, and Vizier Ankhhaf's direct oversight during the Great Pyramid's final years.",
    image: "/images/merer-papyrus-artifact.jpg",
    imageAlt: "Old Kingdom hieratic administrative papyrus study",
  },
  {
    id: "khufu-solar-ship",
    name: "The Royal Cedar Solar Vessel of Khufu",
    date: "c. 2566 BCE (Fourth Dynasty)",
    provenance: "Southern Boat Pit #1 of the Great Pyramid, Giza (Discovered May 1954)",
    currentMuseum: "Grand Egyptian Museum (Khufu Boats Museum), Giza",
    material: "Lebanon cedar hull planking, acacia pegs, and halfa-grass rope lashings",
    dimensions: "43.4 meters long × 5.9 meters beam; 1,224 individual timber components",
    description:
      "Hermetically sealed beneath 41 limestone slabs inscribed by Khufu's successor Djedefre, this sleek curved vessel was painstakingly reassembled over 13 years by master restorer Hag Ahmed Youssef using ancient shipwright marks.",
    significance:
      "Proves Fourth Dynasty Egyptian shipwrights mastered large-scale frameless shell-first river/sea engineering capable of ferrying heavy cargo and royal processions.",
    image: "/images/khufu-solar-barque.jpg",
    imageAlt: "Reconstructed 43.4-meter cedar Solar Vessel of Khufu",
  },
  {
    id: "khafre-enthroned",
    name: "Enthroned Statue of Pharaoh Khafre with Horus",
    date: "c. 2550 BCE (Fourth Dynasty)",
    provenance: "Statue Pit in Khafre's Valley Temple, Giza (Excavated by Auguste Mariette, 1860)",
    currentMuseum: "Egyptian Museum, Tahrir Square, Cairo (JE 10062)",
    material: "Anorthosite gneiss ('Chephren diorite') from Gebel el-Asr, Nubia",
    dimensions: "168 cm high × 57 cm wide × 96 cm deep",
    description:
      "Carved from luminous dark veined gneiss that glows bluish in sunlight, Khafre sits in serene divine majesty while the falcon god Horus perches behind his head—invisible from the front—enfolding the king's crown within divine wings.",
    significance:
      "Encapsulates the entire political theology of the Pyramid Age: the living monarch and the sky god Horus merged into one indivisible embodiment of cosmic order (Ma'at).",
    image: "/images/khafre-diorite-statue.jpg",
    imageAlt: "Enthroned gneiss diorite statue of Pharaoh Khafre with Horus falcon",
  },
  {
    id: "grand-gallery-masonry",
    name: "Ratcheted Corbel Masonry of the Grand Gallery",
    date: "c. 2575 BCE (Fourth Dynasty)",
    provenance: "Interior Core of the Great Pyramid of Khufu, Giza",
    currentMuseum: "In-situ Architectural Monument, Giza Plateau",
    material: "Finely dressed Tura and Mokattam limestone",
    dimensions: "46.7 m length × 8.60 m corbelled height × 2.06 m base width",
    description:
      "Seven stepped limestone courses narrow inward toward a ratcheted stone ceiling while 27 pairs of precision slots line the side ramps.",
    significance:
      "Demonstrates sophisticated load distribution and mechanical staging used to store and release the three Aswan granite plugs that sealed the Ascending Passage.",
    image: "/images/grand-gallery-interior.jpg",
    imageAlt: "Seven-stepped corbelled limestone vault of the Grand Gallery",
  },
];

export const EDUCATIONAL_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "Which 2013 archaeological discovery provided eyewitness daily records of fine white limestone being shipped by boat to build Khufu's Great Pyramid?",
    options: [
      "The Dream Stele of Thutmose IV between the Sphinx's paws",
      "The Wadi al-Jarf Papyri ('Diary of Inspector Merer')",
      "The Rosetta Stone from Rashid",
      "Herodotus's Histories Book II",
    ],
    correctIndex: 1,
    explanation:
      "Unearthed by Pierre Tallet and Gregory Marouard at the Red Sea port of Wadi al-Jarf in 2013, Papyrus Jarf A & B log Inspector Merer's 40-man crew hauling Tura limestone blocks via Nile canals to Akhet-Khufu under Vizier Ankhhaf.",
    sourceCitation: "Pierre Tallet, Les Papyrus de la Mer Rouge I (IFAO, 2017)",
  },
  {
    id: "q2",
    question:
      "What does archaeological evidence from the Heit el-Ghurab ('Wall of the Crow') settlement reveal about the people who built the Giza pyramids?",
    options: [
      "They were foreign enslaved captives fed minimal rations of barley gruel",
      "They numbered over 250,000 workers working year-round without shelter",
      "They were an organized Egyptian workforce of ~20,000–25,000 skilled specialists and rotating phyle crews fed prime beef, bread, and given medical care",
      "They lived inside the subterranean chambers of the pyramids",
    ],
    correctIndex: 2,
    explanation:
      "Excavations led by Mark Lehner (AERA) uncovered gallery barracks, industrial bakeries, prime cattle bones, administrative clay sealings, and cemeteries showing healed fractures set with splints—refuting Herodotus's much later slave myth.",
    sourceCitation: "Mark Lehner, Ancient Egypt Research Associates (AERA) Giza Mapping Project",
  },
  {
    id: "q3",
    question:
      "Why does the Pyramid of Khafre often appear slightly taller than Khufu's Great Pyramid when viewed on the Giza Plateau today?",
    options: [
      "Khafre's pyramid originally had a larger base and greater stone volume",
      "Khafre built on a bedrock shelf ~10 meters higher in elevation and used a steeper 53° slope",
      "Khufu's upper half collapsed during the New Kingdom",
      "Khafre added a 20-meter granite obelisk onto its summit",
    ],
    correctIndex: 1,
    explanation:
      "Although Khufu's Great Pyramid was originally 3.1 meters taller in structure (146.6m vs. 143.5m), Khafre founded Wer-Khafre on higher natural Mokattam bedrock and built at 53° 07' rather than 51° 50'.",
    sourceCitation: "Digital Giza (Harvard University) & W. M. Flinders Petrie (1883)",
  },
  {
    id: "q4",
    question:
      "How did the international ScanPyramids team detect the 30-meter 'Big Void' (2017) and the 9-meter North Face Corridor (2023) without drilling through masonry?",
    options: [
      "Deep-earth seismic dynamite charges",
      "Cosmic-ray muon radiography paired with infrared thermography and micro-endoscopy",
      "Satellite X-ray beams from low Earth orbit",
      "Subterranean sonar waves from the Nile River",
    ],
    correctIndex: 1,
    explanation:
      "Passive detectors placed inside existing passages measured cosmic-ray muons passing naturally through the pyramid; fewer muons are absorbed when passing through hollow cavities than solid limestone.",
    sourceCitation: "Morishima et al., Nature 552 (2017) & Procureur et al., Nature Communications (2023)",
  },
  {
    id: "q5",
    question:
      "Why could the three granite plugs at the bottom of the Ascending Passage only have been slid downward from inside the Grand Gallery?",
    options: [
      "The plugs are physically wider by ~2.5 cm than the constricted lower mouth of the Ascending Passage",
      "Granite becomes magnetic when heated",
      "Caliph al-Ma'mun cemented them in place in 820 CE",
      "They were carved in-situ out of native Giza granite bedrock",
    ],
    correctIndex: 0,
    explanation:
      "Giza's bedrock is limestone (the granite came 800 km from Aswan), and Petrie's measurements proved the plugs exceed the width of the lower passage mouth—meaning builders stored them inside the Grand Gallery and released them downward to seal the King's Chamber.",
    sourceCitation: "W. M. Flinders Petrie, The Pyramids and Temples of Gizeh (1883)",
  },
  {
    id: "q6",
    question:
      "According to 2014 experimental physics research confirming Middle Kingdom tomb depictions, how did Egyptian hauling crews dramatically reduce wooden sledge friction over sand?",
    options: [
      "Freezing the causeway overnight in winter",
      "Pouring a calibrated amount of water onto the sand ahead of the sledge runners (~50% less force)",
      "Laying solid copper rails all the way from Aswan",
      "Rolling every 70-ton block on hollow papyrus reeds",
    ],
    correctIndex: 1,
    explanation:
      "Adding ~2–5% water by volume binds sand grains via capillary bridges, preventing a sand berm from piling up in front of the sledge and cutting required pulling force in half—matching the water-pourer depicted in Djehutihotep's tomb.",
    sourceCitation: "Fall et al., Physical Review Letters 112, 175502 (2014)",
  },
];
