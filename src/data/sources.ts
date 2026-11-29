import { SourceReference } from "@/types/history";

export const ACADEMIC_SOURCES: SourceReference[] = [
  {
    id: "digital-giza",
    institution: "Harvard University — The Giza Project",
    title: "Digital Giza: The Giza Project at Harvard University",
    authors: "Peter Der Manuelian et al.",
    year: "2024",
    url: "http://giza.fas.harvard.edu",
    notes:
      "Primary archival database aggregating the Harvard University–Boston Museum of Fine Arts Expedition records (George Reisner), mastaba plans, inscriptions, and photogrammetric documentation.",
  },
  {
    id: "lehner-complete-pyramids",
    institution: "Ancient Egypt Research Associates (AERA)",
    title: "The Complete Pyramids & Giza Plateau Mapping Project",
    authors: "Mark Lehner",
    year: "1997–2023",
    url: "https://www.aeraweb.org",
    notes:
      "Definitive archaeological survey of the Giza plateau topography, Heit el-Ghurab workers' settlement, bakeries, royal administrative sealing house, and quarry volumes.",
  },
  {
    id: "tallet-wadi-al-jarf",
    institution: "IFAO / Sorbonne Université",
    title: "Les Papyrus de la Mer Rouge I: Le « Journal de Merer » (Papyrus Jarf A et B)",
    authors: "Pierre Tallet",
    year: "2017",
    url: "https://www.ifao.egnet.net",
    notes:
      "First-hand Fourth Dynasty administrative logbook from Year 26/27 of Pharaoh Khufu documenting Inspector Merer's 40-man boat crew hauling fine Tura limestone to Ro-She Khufu at Giza.",
  },
  {
    id: "unesco-memphis",
    institution: "UNESCO World Heritage Convention",
    title: "Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur (Ref. 86)",
    authors: "ICOMOS / Ministry of Tourism and Antiquities of Egypt",
    year: "1979 / 2023",
    url: "https://whc.unesco.org/en/list/86",
    notes:
      "Official World Heritage architectural conservation parameters and monumental boundaries from Abu Rawash through Giza, Saqqara, and Dahshur.",
  },
  {
    id: "scanpyramids-nature",
    institution: "ScanPyramids Mission (Cairo University / HIP Institute / Nagoya University)",
    title: "Discovery of a big void in Khufu's Pyramid by observation of cosmic-ray muons & Precise characterization of a corridor-shaped structure",
    authors: "Kunihiro Morishima, Mehdi Tayoubi, Sébastien Procureur et al.",
    year: "2017 & 2023",
    url: "https://www.nature.com/articles/nature24647",
    notes:
      "Peer-reviewed Nature publications confirming the 30-meter Big Void above the Grand Gallery (2017) and the 9-meter North Face Corridor behind the entrance chevrons (2023).",
  },
  {
    id: "petrie-pyramids-temples",
    institution: "University College London / Petrie Museum",
    title: "The Pyramids and Temples of Gizeh",
    authors: "W. M. Flinders Petrie",
    year: "1883",
    url: "https://www.ucl.ac.uk/culture/petrie-museum",
    notes:
      "Foundational trigonometric survey establishing accurate base lengths, cardinal alignments within 3–4 arcminutes of true north, and interior chamber metrology.",
  },
  {
    id: "fall-wet-sand",
    institution: "University of Amsterdam — Physical Review Letters",
    title: "Sliding Friction on Wet and Dry Sand",
    authors: "Daniel Bonn, Antoine Fall et al.",
    year: "2014",
    url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.112.175502",
    notes:
      "Experimental physics study proving that optimal sand moisture (~2–5% water by volume) forms capillary bridges that halve sliding sledge friction, matching the Djehutihotep tomb scene.",
  },
  {
    id: "gem-cairo",
    institution: "Ministry of Tourism and Antiquities, Arab Republic of Egypt",
    title: "Grand Egyptian Museum & Egyptian Museum Tahrir Curatorial Records",
    authors: "Supreme Council of Antiquities",
    year: "2024",
    url: "https://egymonuments.gov.eg",
    notes:
      "Curatorial conservation metadata for Khufu's ivory statuette, Khufu's 43.4-meter cedar solar boat, Khafre's gneiss enthroned statue, and Menkaure's greywacke triads.",
  },
];

export const IMAGE_ATTRIBUTIONS = [
  {
    file: "/images/giza-hero-sunset.jpg",
    title: "Giza Necropolis Golden Dusk Reconstruction",
    type: "Digital Archival Visualization",
    description:
      "Bespoke architectural daylighting plate depicting the three Fourth Dynasty royal pyramids andMenkaure's subsidiary queens' pyramids from the southwest plateau.",
  },
  {
    file: "/images/grand-gallery-interior.jpg",
    title: "The Grand Gallery Corbelled Vault",
    type: "Architectural Visualization",
    description:
      "Seven-stepped corbelled Tura limestone gallery rising 8.6 meters along a 26.2° incline inside Khufu's Great Pyramid.",
  },
  {
    file: "/images/pyramid-construction-quarry.jpg",
    title: "Hauling Tura Limestone at Ro-She Khufu Harbor",
    type: "Historical Archaeological Illustration",
    description:
      "Reconstruction informed by Pierre Tallet's Wadi al-Jarf papyri and Mark Lehner's Giza harbor basin excavations, illustrating wooden sledge transport over moistened causeways.",
  },
  {
    file: "/images/sphinx-dawn-editorial.jpg",
    title: "The Great Sphinx and Khafre's Pyramid at Dawn",
    type: "Editorial Visualization",
    description:
      "Monolithic limestone guardian carved directly into the Mokattam Formation bedrock enclosure beside Khafre's Valley Temple.",
  },
  {
    file: "/images/khafre-diorite-statue.jpg",
    title: "Enthroned Statue of Khafre with Horus Falcon",
    type: "Curatorial Sculpture Study",
    description:
      "Visual study referencing JE 10062 (Egyptian Museum, Cairo), carved from Nubian anorthosite gneiss from Gebel el-Asr.",
  },
  {
    file: "/images/merer-papyrus-artifact.jpg",
    title: "Hieratic Administrative Logbook Study (Papyrus Jarf)",
    type: "Archival Study Visualization",
    description:
      "Visual study illustrating the tabular red-and-black ink accounting structure of Fourth Dynasty riverine stone transport logs.",
  },
  {
    file: "/images/khufu-solar-barque.jpg",
    title: "The 43.4-Meter Cedar Solar Vessel of Khufu",
    type: "Curatorial Study Visualization",
    description:
      "Visual study of the disassembled 1,224-piece Lebanon cedar funerary ship excavated by Kamal el-Mallakh in 1954 and conserved by Hag Ahmed Youssef.",
  },
  {
    file: "/images/scanpyramids-muon-chamber.jpg",
    title: "North Face Relieving Chevrons of Khufu",
    type: "Architectural Night Study",
    description:
      "Night illumination of the monumental gabled limestone blocks shielding the original entrance and the newly mapped 9-meter ScanPyramids corridor.",
  },
  {
    file: "/images/step-pyramid-saqqara.jpg",
    title: "Step Pyramid Complex of Netjerikhet Djoser at Saqqara",
    type: "Architectural Study",
    description:
      "Six-tiered limestone mastaba superstructure engineered by Chancellor Imhotep (Third Dynasty, c. 2670 BCE), inaugurating monumental stone architecture.",
  },
  {
    file: "/images/imhotep-architect-portrait.jpg",
    title: "Chancellor Imhotep Seated Scribe-Architect Study",
    type: "Curatorial Portrait Study",
    description:
      "Limestone sculptural portrait study depicting Old Kingdom architect Imhotep holding an unrolled temple plan papyrus.",
  },
  {
    file: "/images/sneferu-red-crown-portrait.jpg",
    title: "Pharaoh Sneferu Limestone Royal Relief & Bust Study",
    type: "Curatorial Portrait Study",
    description:
      "Old Kingdom limestone royal portrait study of Fourth Dynasty founder Sneferu.",
  },
  {
    file: "/images/khufu-ivory-portrait.jpg",
    title: "7.5 cm Abydos Ivory Statuette of Khufu Study",
    type: "Curatorial Macro Study",
    description:
      "Macro museum study referencing JE 36143 (Egyptian Museum, Cairo), discovered by Flinders Petrie at Abydos in 1903.",
  },
  {
    file: "/images/hemiunu-vizier-portrait.jpg",
    title: "Vizier Hemiunu Realism Statue Study (Mastaba G 4000)",
    type: "Curatorial Portrait Study",
    description:
      "Painted limestone portrait study referencing the seated statue of Master Architect Hemiunu in Hildesheim.",
  },
  {
    file: "/images/ankhhaf-bust-portrait.jpg",
    title: "Vizier Ankhhaf Painted Limestone Bust Study (Mastaba G 7510)",
    type: "Curatorial Portrait Study",
    description:
      "Plaster-coated limestone portrait study referencing MFA Boston 27.442, depicting Khufu's half-brother and harbor overseer.",
  },
  {
    file: "/images/inspector-merer-portrait.jpg",
    title: "Inspector Merer at Ro-She Khufu Harbor",
    type: "Historical Documentary Reconstruction",
    description:
      "Portrait reconstruction of Fourth Dynasty boat-crew commander Merer recording Tura limestone shipments on papyrus.",
  },
  {
    file: "/images/petrie-surveyor-portrait.jpg",
    title: "W. M. Flinders Petrie Giza Triangulation Survey (1881)",
    type: "Archival Expedition Study",
    description:
      "Victorian archival portrait study of Flinders Petrie beside his brass surveying theodolite at Giza.",
  },
  {
    file: "/images/builder-tools-relics.jpg",
    title: "Old Kingdom Builder Tool Relics",
    type: "Conservation Studio Plate",
    description:
      "Arsenical copper chisel, black dolerite pounder sphere, and wooden A-frame plumb level.",
  },
  {
    file: "/images/kings-chamber-granite.jpg",
    title: "King's Chamber Aswan Granite Sanctuary",
    type: "Architectural Interior Study",
    description:
      "Polished pink Aswan granite walls, 70-ton ceiling beams, and royal sarcophagus coffer.",
  },
];
