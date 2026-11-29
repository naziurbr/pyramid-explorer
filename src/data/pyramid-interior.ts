import { InteriorChamber } from "@/types/history";

export const GREAT_PYRAMID_CHAMBERS: InteriorChamber[] = [
  {
    id: "subterranean-chamber",
    name: "Subterranean Chamber",
    arabicOrHistoricalName: "Rock-Cut Bedrock Pit (-30m below base)",
    elevationMeters: -30.0,
    dimensions: "14.0 m × 8.3 m × ~3.5 m (irregular unfinished floor)",
    primaryStone: "Excavated directly into native Mokattam limestone bedrock",
    position3D: [0, -2.1, -0.3],
    cameraPosition: [7.5, -1.2, 7.5],
    cameraTarget: [0, -2.1, -0.3],
    architecturalRole: "Lowest and earliest excavated space beneath the pyramid's center axis",
    description:
      "Reached via a 105.2-meter straight passage plunging at 26° 31' from the northern entrance through both built masonry and living bedrock. Its ceiling is dressed smooth, while the floor remains stepped, terraced, and visibly uncompleted, accompanied by a blind southern exploratory tunnel and deep vertical shaft.",
    engineeringHighlights: [
      "Maintains exact straightness over 105 meters with less than 7 millimeters of lateral deviation—allowing observers at the bottom to sight the circumpolar northern sky during construction.",
      "Stepped quarry benches in the floor preserve direct chisel marks showing how Old Kingdom miners extracted stone in grid trenches from top downward.",
      "Connected upward to the lower Grand Gallery via the narrow, near-vertical 'Well Shaft' used by workers or priests after sealing the Ascending Passage.",
    ],
    epistemicNote: {
      status: "Historical Interpretation",
      explanation:
        "Ludwig Borchardt proposed it was an abandoned initial burial chamber superseded as Khufu's reign progressed; other Egyptologists suggest it intentionally symbolized the primordial chthonic underworld of Sokar and Osiris.",
    },
    sources: ["petrie-pyramids-temples", "lehner-complete-pyramids", "digital-giza"],
  },
  {
    id: "descending-passage",
    name: "Descending Passage & North Chevron Entrance",
    arabicOrHistoricalName: "Original Northern Entrance (+17m above base)",
    elevationMeters: 17.0,
    dimensions: "1.05 m wide × 1.20 m high × 105.2 m long (slope 26° 31' 23\")",
    primaryStone: "Fine Tura limestone masonry courses transitioning into solid Giza bedrock",
    position3D: [0, 0.8, 3.8],
    cameraPosition: [6.8, 3.2, 9.5],
    cameraTarget: [0, 0.8, 3.8],
    architecturalRole: "Primary ceremonial entrance and structural gable system on the North Face",
    description:
      "Set on the 19th masonry course ~17 meters above the pyramid's base and offset 7.29 meters east of the north-south center axis. Monumental double-tiered limestone chevron blocks deflect millions of tons of overhead stone load away from the entrance corridor.",
    engineeringHighlights: [
      "Slope of ~26.5° corresponds to an ancient Egyptian 1:2 rise-to-run ratio, facilitating controlled lowering of heavy granite plug blocks.",
      "Strabo reported a hinged stone block once concealed the entrance in Classical antiquity, though modern visitors enter slightly lower via Caliph al-Ma'mun's 9th-century CE forced tunnel.",
      "In 2023, the ScanPyramids team confirmed a sealed 9-meter horizontal gabled corridor ('SP-NFC') directly behind the exterior north chevrons.",
    ],
    epistemicNote: {
      status: "Established Fact",
      explanation:
        "Both the Descending Passage geometry (surveyed by Petrie in 1883) and the 9m × 2m North Face Corridor (imaged via endoscopic camera and cosmic-ray muons in March 2023) are empirically verified.",
    },
    sources: ["petrie-pyramids-temples", "scanpyramids-nature", "lehner-complete-pyramids"],
  },
  {
    id: "ascending-passage",
    name: "Ascending Passage & Granite Plugs",
    arabicOrHistoricalName: "Upper Corridor Junction",
    elevationMeters: 22.0,
    dimensions: "1.05 m wide × 1.20 m high × 39.3 m long (slope 26° 02' 30\")",
    primaryStone: "Girdle stones of limestone sealed at the base by three Aswan granite plugs",
    position3D: [0, 1.35, 2.0],
    cameraPosition: [7.2, 2.8, 6.8],
    cameraTarget: [0, 1.35, 2.0],
    architecturalRole: "Secured upward conduit linking the entrance passage to the upper ritual apartments",
    description:
      "Branching upward out of the roof of the Descending Passage 28 meters inside the pyramid, the Ascending Passage climbs 39.3 meters through core masonry. Its lower mouth remains permanently blocked by three sliding plugs of hard Aswan pink granite totaling ~5 meters in length.",
    engineeringHighlights: [
      "Because the granite plugs are slightly wider than the mouth of the Descending Passage below, they could never have been inserted from outside—proving they were stored inside the Grand Gallery during construction and slid down to seal the tomb.",
      "Unique monolithic 'girdle stones' spaced at regular 10-cubit intervals encircle the entire passage cross-section for structural reinforcement.",
    ],
    epistemicNote: {
      status: "Established Fact",
      explanation:
        "Archaeological consensus confirms the three granite plugs were slid down from the Grand Gallery after Khufu's interment, forcing workers to exit via the narrow escape shaft.",
    },
    sources: ["lehner-complete-pyramids", "petrie-pyramids-temples"],
  },
  {
    id: "queens-chamber",
    name: "Queen's Chamber",
    arabicOrHistoricalName: "Middle Gabled Chamber (+21.2m above base)",
    elevationMeters: 21.2,
    dimensions: "5.75 m (E–W) × 5.23 m (N–S) × 6.23 m peak gabled height",
    primaryStone: "Finely dressed Tura white limestone with salt-encrusted masonry joints",
    position3D: [0, 1.45, 0.0],
    cameraPosition: [6.5, 2.5, 5.2],
    cameraTarget: [0, 1.45, 0.0],
    architecturalRole: "Central axis vaulted chamber housing a corbelled statue niche and twin sealed shafts",
    description:
      "Located precisely along the east-west axis of the pyramid via a horizontal passage from the base of the Grand Gallery. Despite its medieval Arabic misnomer ('Queen's Chamber,' inspired by its gabled roof resembling Islamic women's tombs), queens of Khufu were buried in their own exterior pyramids.",
    engineeringHighlights: [
      "East wall features a 4.67-meter-high corbelled niche likely designed to house a sacred Ka statue of Pharaoh Khufu.",
      "Two 20 × 20 cm 'air/model shafts' angle upward from the north and south walls at ~39°, originally hidden behind unbroken 13 cm wall stone until Waynman Dixon cut into them in 1872 and discovered a copper grappling hook, dolerite ball, and cedar rod.",
      "Robotic expeditions (Upuaut 1993, Pyramid Rover 2002, Djedi 2011) revealed limestone blocking stones fitted with two corroded copper pins and red ochre mason's marks deep inside the shafts.",
    ],
    epistemicNote: {
      status: "Historical Interpretation",
      explanation:
        "Most Egyptologists interpret the chamber as either a Serdab (Ka-statue sanctuary) or an intermediate burial apartment superseded when engineers constructed the larger granite King's Chamber higher up.",
    },
    sources: ["lehner-complete-pyramids", "digital-giza", "petrie-pyramids-temples"],
  },
  {
    id: "grand-gallery",
    name: "The Grand Gallery",
    arabicOrHistoricalName: "Corbelled Vaulted Ascent (+22m to +43m)",
    elevationMeters: 32.5,
    dimensions: "46.7 m long × 2.06 m base width × 8.60 m high (slope 26° 16' 40\")",
    primaryStone: "Polished Mokattam & Tura limestone in 7 overlapping corbel courses",
    position3D: [0, 2.35, 0.2],
    cameraPosition: [6.8, 4.2, 5.5],
    cameraTarget: [0, 2.35, 0.2],
    architecturalRole: "Monumental corbelled hall distributing superstructure pressure and storing sealing plugs",
    description:
      "Widely regarded as the supreme architectural masterpiece of the Old Kingdom. Continuing the 26.2° incline of the Ascending Passage, the ceiling suddenly soars to 8.6 meters as each of seven limestone wall courses steps inward by roughly 7.5 centimeters (one ancient Egyptian palm) on both sides.",
    engineeringHighlights: [
      "Flanked on both sides by raised masonry benches containing 27 pairs of precision-cut rectangular slots and corresponding wall insets—likely supporting wooden cross-beams that held the granite sealing plugs prior to release.",
      "Roofed with 40 ratcheted limestone slabs angled independently so each slab rests in a notch in the side wall, preventing cumulative downward shear force.",
      "Directly above the Grand Gallery's roof lies the 'ScanPyramids Big Void' (discovered in 2017 via cosmic-ray muon radiography), an inaccessible internal cavity at least 30 meters long.",
    ],
    epistemicNote: {
      status: "Established Fact",
      explanation:
        "Both the Grand Gallery's structural mechanics and the existence of the 30m+ Big Void above it (confirmed independently by three physics teams in Nature, Nov 2017) are established facts, though the Big Void's exact architectural purpose remains debated.",
    },
    sources: ["scanpyramids-nature", "lehner-complete-pyramids", "petrie-pyramids-temples"],
  },
  {
    id: "kings-chamber",
    name: "King's Chamber & Five Relieving Chambers",
    arabicOrHistoricalName: "Granite Burial Sanctuary (+43.0m above base)",
    elevationMeters: 43.0,
    dimensions: "10.47 m (20 cubits) × 5.23 m (10 cubits) × 5.84 m high",
    primaryStone: "Solid polished Aswan pink granite walls, floor, coffer, and 5 tiers of ceiling beams",
    position3D: [0, 3.25, -0.9],
    cameraPosition: [6.2, 4.8, 4.2],
    cameraTarget: [0, 3.25, -0.9],
    architecturalRole: "Primary royal burial sanctuary and load-relieving megalithic superstructure",
    description:
      "Entered past an Antechamber guarded originally by three sliding granite portcullis slabs, the King's Chamber is an austere, resonant 10 × 20 royal-cubit hall built entirely of polished pink granite shipped 800 kilometers from Aswan. Near its western wall sits Khufu's lidless rectangular granite sarcophagus.",
    engineeringHighlights: [
      "Spanned overhead by nine colossal granite ceiling beams weighing 45 to 70 metric tons each, stacked beneath five hidden 'Relieving Chambers' topped by huge limestone chevron gables to deflect millions of tons of core masonry.",
      "Unmortared quarrymen's ochre graffiti preserved inside the upper four relieving chambers (first entered in 1837) explicitly name Khufu ('Khnum-Khufu') and work gangs such as 'The Friends of Khufu'—providing direct epigraphic proof of authorship.",
      "Two narrow shafts extend from the north and south walls all the way to the pyramid's exterior, aligned toward northern circumpolar 'Imperishable Stars' and southern Orion/Sirius culminations.",
      "The granite sarcophagus is ~2.5 cm wider than the Ascending Passage entrance, proving it was placed inside the chamber before the roof was closed.",
    ],
    epistemicNote: {
      status: "Established Fact",
      explanation:
        "The red ochre crew inscriptions inside Campbell's, Lady Arbuthnot's, Nelson's, and Wellington's relieving chambers follow authentic Old Kingdom hieratic orthography and work-gang naming conventions verified across Giza and Wadi al-Jarf.",
    },
    sources: ["lehner-complete-pyramids", "petrie-pyramids-temples", "digital-giza"],
  },
];
