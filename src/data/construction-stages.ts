import { ConstructionStage } from "@/types/history";

export const CONSTRUCTION_STAGES: ConstructionStage[] = [
  {
    stageNumber: 1,
    id: "site-preparation",
    title: "Bedrock Leveling & Astronomical Orientation",
    subtitle: "Carving a 5.3-hectare horizon true to the stars within 3 arcminutes",
    egyptianTerm: "Pedj Shes ('Stretching the Cord' Foundation Rite)",
    establishedEvidence:
      "Surveyors cleared loose desert sand down to solid Eocene Mokattam limestone, leaving a central rock outcrop inside the pyramid core to save masonry volume. Around the 921-meter perimeter, engineers cut a rock-cut socket pavement leveled to within 2.1 centimeters across 230 meters—likely using interconnected water-filled inspection trenches and A-frame plumb levels.",
    debatedHypotheses:
      "How surveyors achieved an alignment within 3/60ths of a single degree of true north remains actively studied: Kate Spence (2000) proposed sighting the simultaneous vertical alignment of two circumpolar stars (Kochab and Mizar), whereas Glen Dash demonstrated equal precision using the solar gnomon shadow-curve method on the autumn equinox.",
    keyMetrics: [
      { label: "Base Level Precision", value: "± 2.1 cm over 230.3 m" },
      { label: "Cardinal Deviation", value: "0° 03' 06\" from True North" },
      { label: "Royal Cubit Standard", value: "52.36 cm (7 palms / 28 digits)" },
    ],
    archaeologicalProof:
      "Post-holes and rock-cut survey baseline trenches preserved in the bedrock pavement around all four sides of Khufu's and Khafre's pyramids (documented by Mark Lehner and Glen Dash).",
    diagramType: "orientation",
    image: "/images/giza-hero-sunset.jpg",
    sources: ["lehner-complete-pyramids", "petrie-pyramids-temples"],
  },
  {
    stageNumber: 2,
    id: "quarrying",
    title: "Quarrying Limestone & Aswan Granite",
    subtitle: "Extracting 2.3 million blocks from three distinct geological zones",
    egyptianTerm: "Ikaw ('Quarrymen') & Khetyw ('Stonecutters')",
    establishedEvidence:
      "Roughly 85–90% of the Great Pyramid's stone came from giant open-pit horseshoe quarries just 300 meters south of the pyramid on the Giza Plateau itself. Fine, fossil-free white casing limestone was mined in subterranean gallery quarries at Tura (13 km across the Nile), while 8,000 tons of pink granite for interior chambers came from Aswan (800 km upstream).",
    debatedHypotheses:
      "While soft Giza and Tura limestone was cut rapidly using arsenical copper chisels and wooden mallets along grid trenches, hard Aswan granite could not be carved with copper chisels alone. Experimental archaeology by Denys Stocks confirmed builders pounded trenches with hand-held balls of hard black dolerite and sawed blocks using toothless copper blades fed with wet quartz sand abrasive.",
    keyMetrics: [
      { label: "Local Giza Core Stone", value: "~2.0 million blocks (avg. 2.5 t)" },
      { label: "Tura Fine White Casing", value: "~115,000 blocks" },
      { label: "Aswan Pink Granite", value: "~8,000 metric tons (up to 70 t/beam)" },
    ],
    archaeologicalProof:
      "Uncut square grid bosses, quarrymen's ochre boundary lines, dolerite pounder spheres, and copper-stain saw kerfs surviving in the Central Field quarries at Giza and the Unfinished Obelisk quarry at Aswan.",
    diagramType: "quarry",
    image: "/images/step-pyramid-saqqara.jpg",
    sources: ["lehner-complete-pyramids", "digital-giza"],
  },
  {
    stageNumber: 3,
    id: "stone-transportation",
    title: "Nile Canals, Harbors & Wet-Sand Sledges",
    subtitle: "First-hand logistics revealed by Inspector Merer's 4,500-year-old logbooks",
    egyptianTerm: "Ro-She Khufu ('Entrance to the Basin of Khufu')",
    establishedEvidence:
      "In 2013, Pierre Tallet discovered Papyrus Jarf A & B at Wadi al-Jarf—the actual daily journal of Inspector Merer during Khufu's 26th regnal year. Merer's 40-man crew sailed wooden barges from Tura along the Nile floodwaters into artificial canals feeding a massive harbor basin right at the foot of the Giza Plateau, delivering two to three round-trip shipments every ten-day Egyptian week.",
    debatedHypotheses:
      "Once unloaded at the Giza docks, blocks were lashed onto heavy timber sledges—not wheeled carts. For decades engineers debated overland friction until Middle Kingdom tomb paintings (Djehutihotep) and 2014 University of Amsterdam physics trials proved pouring measured water onto desert sand creates capillary bridges that reduce pulling force by 50%.",
    keyMetrics: [
      { label: "Tura-to-Giza Barge Transit", value: "2–3 days loaded upstream" },
      { label: "Wet Sand Friction Drop", value: "~50% less pulling force" },
      { label: "Ancient Nile Channel", value: "Ahramat Branch (mapped 2022–2024)" },
    ],
    archaeologicalProof:
      "Papyrus Jarf A/B (Egyptian Museum Cairo), paleo-environmental core drillings confirming the extinct Ahramat Nile branch beside Giza, and timber sledge runners excavated at Lisht and Dahshur.",
    diagramType: "transport",
    image: "/images/pyramid-construction-quarry.jpg",
    sources: ["tallet-wadi-al-jarf", "fall-wet-sand", "lehner-complete-pyramids"],
  },
  {
    stageNumber: 4,
    id: "workforce-organization",
    title: "The Builders' City & Phyle Workforce",
    subtitle: "Skilled state artisans, rotating crews, bakeries, and orthopedic medical care",
    egyptianTerm: "Heit el-Ghurab ('Wall of the Crow' Workers' Town)",
    establishedEvidence:
      "Contrary to Classical Greek legend, the pyramids were NOT built by enslaved captives. Excavations by Mark Lehner and Zahi Hawass south of the Sphinx uncovered Heit el-Ghurab—a planned royal settlement housing ~20,000 to 25,000 total personnel (with ~4,000–5,000 permanent quarry/mason specialists and seasonal rotating crews).",
    debatedHypotheses:
      "Workers were organized like naval crews into competitive 'Phyles' (such as 'Friends of Khufu' and 'Drunkards of Menkaure'), subdivided into 10- to 20-man divisions. Historians debate exact conscription terms, though cattle bones, fish remains, and giant bread-mold bakeries prove builders received rich daily rations of prime beef, emmer bread, and beer.",
    keyMetrics: [
      { label: "Estimated Active Workforce", value: "20,000 – 25,000 workers" },
      { label: "Daily Meat Provisioning", value: "~1,800 kg beef/mutton daily" },
      { label: "Construction Duration", value: "~20 to 27 years" },
    ],
    archaeologicalProof:
      "Gallery barracks, industrial conical bread molds, Vizieral clay sealings at Heit el-Ghurab, and skeletal remains in the Workers' Cemetery showing healed bone fractures set with splints.",
    diagramType: "workforce",
    image: "/images/merer-papyrus-artifact.jpg",
    sources: ["lehner-complete-pyramids", "tallet-wadi-al-jarf"],
  },
  {
    stageNumber: 5,
    id: "stone-placement",
    title: "Ramp Geometry & Megalithic Elevation",
    subtitle: "Raising millions of tons of limestone and 70-ton granite beams",
    egyptianTerm: "Semektet ('Construction Ramp / Causeway')",
    establishedEvidence:
      "Nearly two-thirds of a pyramid's total stone mass sits below one-third of its height. Archaeologists have excavated actual Old Kingdom construction ramps made of limestone rubble, tafla clay, and gypsum mortar at Giza quarries, Meidum, and Sinki, alongside a steep rock-cut haulage ramp fitted with dual staircases and post-holes at Hatnub (discovered 2018).",
    debatedHypotheses:
      "Ramp configuration for the upper pyramid remains one of Egyptology's liveliest engineering debates: (1) Mark Lehner favors a wide quarry-to-base straight ramp transitioning into a wrap-around spiral ramp hugging the stepped core; (2) Dieter Arnold proposes an interior/recessed stepped ramp; (3) Jean-Pierre Houdin hypothesizes an internal corkscrew tunnel ramp—an intriguing engineering proposal that remains unproven archaeologically.",
    keyMetrics: [
      { label: "Mass Below 50m Height", value: "~68% of total pyramid volume" },
      { label: "Typical Ramp Gradient", value: "7% to 12% (Hatnub up to ~20%)" },
      { label: "Average Block Rate", value: "~250–340 blocks/day in peak season" },
    ],
    archaeologicalProof:
      "Rubble-and-gypsum haulage roadbeds in the Giza southern quarry, Hatnub alabaster quarry rope-post ramp (IFAO/Liverpool 2018), and levering sockets cut into core blocks.",
    diagramType: "ramps",
    image: "/images/grand-gallery-interior.jpg",
    sources: ["lehner-complete-pyramids", "scanpyramids-nature"],
  },
  {
    stageNumber: 6,
    id: "exterior-finishing",
    title: "Pyramidion Capstone & Top-Down Casing Polish",
    subtitle: "Dressing 21 acres of gleaming white Tura limestone from summit to base",
    egyptianTerm: "Benbenet ('Sacred Pyramidion Capstone')",
    establishedEvidence:
      "Casing blocks arrived with angled fronts left rough with protruding protective bosses—still clearly visible today on the lower granite courses of Menkaure's pyramid. Once the summit capstone (pyramidion) was seated, masons dismantled temporary scaffolding/ramps from the top downward, chiseling and grinding each Tura face smooth with sandstone rubbers and gypsum mortar.",
    debatedHypotheses:
      "Middle Kingdom pyramidia (such as Amenemhat III's basalt capstone in Cairo) were carved with solar eyes and inscriptions, and Fifth Dynasty texts mention electrum (gold-silver alloy) plating on solar obelisk tips; whether Khufu's lost fourth-dynasty pyramidion was gilded electrum or polished hard stone remains historically uncertain.",
    keyMetrics: [
      { label: "Casing Joint Tolerance", value: "0.5 mm (1/50th of an inch)" },
      { label: "Polished Surface Area", value: "~8.6 hectares (21.5 acres)" },
      { label: "Historical Loss", value: "Stripped after 1303 CE Cairo earthquake" },
    ],
    archaeologicalProof:
      "Surviving in-situ Tura casing stones along the northern base of Khufu's pyramid (measured by Petrie with 0.5mm mortar joints) and intact upper casing cap on Khafre's summit.",
    diagramType: "casing",
    image: "/images/scanpyramids-muon-chamber.jpg",
    sources: ["petrie-pyramids-temples", "lehner-complete-pyramids", "unesco-memphis"],
  },
];
