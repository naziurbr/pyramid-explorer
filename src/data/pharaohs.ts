import { PharaohProfile } from "@/types/history";

export const PHARAOH_PROFILES: PharaohProfile[] = [
  {
    id: "djoser",
    name: "Netjerikhet Djoser",
    horusName: "Horus Netjerikhet ('Divine of Body')",
    greekName: "Tosorthros",
    dynasty: "Third Dynasty (Founder of Monumental Stone Architecture)",
    reignDates: "c. 2670–2650 BCE",
    majorMonuments: [
      "Step Pyramid Complex at Saqqara",
      "Heb-Sed Colonnade Court",
      "Wadi Maghara Sinai Inscriptions",
    ],
    royalTitle: "King of Upper and Lower Egypt, Patron of Imhotep",
    biography:
      "Ruling from the walled white capital of Ineb-Hedj (Memphis), Netjerikhet—known in New Kingdom memory as Djoser—consolidated expeditions into the Sinai copper and turquoise mines while entrusting his brilliant chancellor, high priest of Ra, and master sculptor Imhotep with reimagining the royal tomb in eternal limestone.",
    architecturalLegacy:
      "Djoser's Saqqara enclosure replaced perishable mudbrick, bundled reeds, and timber columns with carved limestone replicas, raising a six-stepped 62.5-meter stone mountain above a labyrinth of subterranean blue-faience tiled galleries.",
    historiographyNote:
      "An inscription carved directly on the base of a royal statue of Djoser at Saqqara (JE 49889) preserves Imhotep's name and titles alongside the king's—an extraordinary honor virtually unheard of for a non-royal official.",
    epistemicStatus: "Established Fact",
    image: "/images/imhotep-architect-portrait.jpg",
    imageAlt: "Limestone sculptural portrait of Djoser's royal architect Imhotep holding an unrolled temple plan",
    cartoucheGlyphs: ["𓍹", "𓊹", "𓄡", "𓏏", "𓍺"],
    sources: ["unesco-memphis", "lehner-complete-pyramids"],
  },
  {
    id: "sneferu",
    name: "Sneferu",
    horusName: "Horus Nebmaat ('Lord of Ma'at / Cosmic Order')",
    greekName: "Soris",
    dynasty: "Fourth Dynasty (Founder)",
    reignDates: "c. 2613–2589 BCE",
    majorMonuments: [
      "Meidum Pyramid",
      "Bent Pyramid (Dahshur)",
      "Red Pyramid (Dahshur)",
      "Seila Step Pyramid",
    ],
    royalTitle: "Beneficent King, Lord of Cosmic Harmony, Creator of the True Pyramid",
    biography:
      "Remembered across two millennia of Egyptian literature (such as Papyrus Westcar) as an approachable, benevolent monarch who addressed courtiers as 'my brothers,' Sneferu organized unprecedented maritime expeditions of 40 ships to Byblos in Lebanon for cedar timber while transforming royal masonry on an industrial scale.",
    architecturalLegacy:
      "Across three giant pyramids at Meidum and Dahshur, Sneferu's engineers quarried ~3.6 million cubic meters of stone—more than the Great Pyramid itself—solving foundation settlement, corbel vaulting, and smooth 43° geometry.",
    historiographyNote:
      "Palermo Stone annals confirm massive cattle counts, shipbuilding, and quarry campaigns under Sneferu, directly training the administrative generation—including his son Khufu and grandson Hemiunu—that built Giza.",
    epistemicStatus: "Established Fact",
    image: "/images/sneferu-red-crown-portrait.jpg",
    imageAlt: "Limestone royal relief and bust portrait of Pharaoh Sneferu wearing royal regalia",
    cartoucheGlyphs: ["𓍹", "𓋴", "𓄤", "𓂋", "𓅱", "𓍺"],
    sources: ["lehner-complete-pyramids", "unesco-memphis"],
  },
  {
    id: "khufu",
    name: "Khnum-Khufu",
    horusName: "Horus Medjedu ('He Who Strikes')",
    greekName: "Cheops",
    dynasty: "Fourth Dynasty (2nd Ruler)",
    reignDates: "c. 2589–2566 BCE (~26–27 years)",
    majorMonuments: [
      "Great Pyramid of Giza (Akhet-Khufu)",
      "Five Royal Solar Boat Pits",
      "Wadi al-Jarf Red Sea Port",
    ],
    royalTitle: "Son of Ra, Protected by Khnum, Sovereign of Akhet-Khufu",
    biography:
      "Son of Sneferu and Queen Hetepheres I, Khufu centralized Egypt's civil bureaucracy under royal princes—appointing his nephew Hemiunu as Vizier of Works and half-brother Ankhhaf over harbor and finishing administration. Paradoxically, while commissioning humanity's largest stone pyramid, his sole surviving three-dimensional portrait is a tiny 7.5-centimeter ivory statuette found at Abydos.",
    architecturalLegacy:
      "Akhet-Khufu pushed megalithic interior architecture to an unrepeated extreme, elevating the 10 × 20 cubit granite King's Chamber 43 meters inside the masonry core and linking it via the 46.7-meter corbelled Grand Gallery.",
    historiographyNote:
      "Late Period folklore relayed by Herodotus 2,100 years later portrayed Cheops as an impious tyrant, yet Fourth Dynasty evidence—from Merer's logbooks to well-fed bakeries at Heit el-Ghurab—reveals a remarkably organized, pious state economy.",
    epistemicStatus: "Established Fact",
    image: "/images/khufu-ivory-portrait.jpg",
    imageAlt: "The 7.5 cm carved elephant ivory statuette of Pharaoh Khufu seated on his inscribed throne",
    cartoucheGlyphs: ["𓍹", "𓐍", "𓅱", "𓆑", "𓅱", "𓍺"],
    sources: ["digital-giza", "tallet-wadi-al-jarf", "gem-cairo"],
  },
  {
    id: "khafre",
    name: "Khafre",
    horusName: "Horus Userib ('Strong of Heart')",
    greekName: "Chephren",
    dynasty: "Fourth Dynasty (4th Ruler)",
    reignDates: "c. 2558–2532 BCE (~26 years)",
    majorMonuments: [
      "Pyramid of Khafre (Wer-Khafre)",
      "The Great Sphinx of Giza",
      "Khafre Valley & Mortuary Temples",
    ],
    royalTitle: "Appearings of Ra, Living Image of Horus on the Horizon",
    biography:
      "Following the brief reign of his elder brother Djedefre (who built at Abu Rawash and introduced the title 'Son of Ra'), Khafre returned royal construction to Giza. He fused solar theology into stone architecture, aligning his causeway, megalithic granite Valley Temple, and the rock-cut Great Sphinx into a unified ritual landscape.",
    architecturalLegacy:
      "By founding Wer-Khafre on a higher bedrock shelf and steepening its seked slope to 53° 07', Khafre created a monument whose summit visually rivaled his father's Great Pyramid while elevating monolithic temple statuary.",
    historiographyNote:
      "The enthroned gneiss statue of Khafre unearthed in his Valley Temple—where the falcon god Horus wraps protective wings seamlessly behind the king's nemes crown—remains a supreme masterpiece of world sculpture.",
    epistemicStatus: "Established Fact",
    image: "/images/khafre-diorite-statue.jpg",
    imageAlt: "Enthroned diorite gneiss statue of Pharaoh Khafre with Horus falcon",
    cartoucheGlyphs: ["𓍹", "𓇳", "𓈍", "𓆑", "𓍺"],
    sources: ["digital-giza", "lehner-complete-pyramids", "gem-cairo"],
  },
  {
    id: "menkaure",
    name: "Menkaure",
    horusName: "Horus Kakhet ('Bull of the Divine Corporation')",
    greekName: "Mykerinos",
    dynasty: "Fourth Dynasty (5th Ruler)",
    reignDates: "c. 2532–2503 BCE",
    majorMonuments: [
      "Pyramid of Menkaure (Netjer-er-Menkaure)",
      "Three Subsidiary Queens' Pyramids",
      "Menkaure Valley Temple Triads",
    ],
    royalTitle: "Eternal Like the Souls (Kau) of Ra",
    biography:
      "Son of Khafre and Queen Khamerernebty I, Menkaure governed during a mature shift in Fourth Dynasty priorities: rather than exhausting quarry labor on another 5-million-ton limestone mountain, his workshops invested extraordinary artistry into hard-stone granite casing and sensual sculptural naturalism.",
    architecturalLegacy:
      "Completed the southwest anchor of the Giza diagonal, casing sixteen courses of his pyramid in Aswan pink granite and outfitting his burial apartment with a palace-façade basalt sarcophagus (tragically lost at sea off Spain aboard the Beatrice in 1838).",
    historiographyNote:
      "Unlike his father and grandfather, Menkaure was praised even in Herodotus's Greek accounts as a pious, just ruler; modern excavations of his Valley Temple by George Reisner uncovered astonishingly preserved greywacke dyad and triad statues.",
    epistemicStatus: "Established Fact",
    image: "/images/sphinx-dawn-editorial.jpg",
    imageAlt: "Giza Plateau limestone sanctuaries of the Fourth Dynasty",
    cartoucheGlyphs: ["𓍹", "𓇳", "𓏠", "𓂓", "𓍺"],
    sources: ["digital-giza", "lehner-complete-pyramids", "gem-cairo"],
  },
];
