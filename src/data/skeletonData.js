export const skeletalRegions = [
  {
    id: "axial",
    name: "Axial Skeleton",
    description: "The central framework of the human skeleton.",
    groups: [
      {
        id: "skull",
        name: "Skull",
        bones: [
          "Frontal bone",
          "Parietal bones",
          "Temporal bones",
          "Occipital bone",
          "Sphenoid bone",
          "Ethmoid bone",
          "Maxillae",
          "Mandible",
          "Zygomatic bones",
          "Nasal bones",
          "Lacrimal bones",
          "Palatine bones",
          "Vomer",
          "Inferior nasal conchae"
        ]
      },
      {
        id: "vertebral-column",
        name: "Vertebral Column",
        bones: [
          "C1 - Atlas",
          "C2 - Axis",
          "C3-C7 Cervical vertebrae",
          "T1-T12 Thoracic vertebrae",
          "L1-L5 Lumbar vertebrae",
          "Sacrum",
          "Coccyx"
        ]
      },
      {
        id: "thoracic-cage",
        name: "Thoracic Cage",
        bones: [
          "Manubrium",
          "Body of sternum",
          "Xiphoid process",
          "First to twelfth pairs of ribs"
        ]
      }
    ]
  },

  {
    id: "appendicular",
    name: "Appendicular Skeleton",
    description: "Bones of the limbs and their supporting girdles.",
    groups: [
      {
        id: "pectoral-girdle",
        name: "Pectoral Girdle",
        bones: [
          "Left clavicle",
          "Right clavicle",
          "Left scapula",
          "Right scapula"
        ]
      },
      {
        id: "upper-limbs",
        name: "Upper Limbs",
        bones: [
          "Humerus",
          "Radius",
          "Ulna",
          "Scaphoid",
          "Lunate",
          "Triquetrum",
          "Pisiform",
          "Trapezium",
          "Trapezoid",
          "Capitate",
          "Hamate",
          "Metacarpals I-V",
          "Proximal phalanges",
          "Middle phalanges",
          "Distal phalanges"
        ]
      },
      {
        id: "pelvic-girdle",
        name: "Pelvic Girdle",
        bones: [
          "Left hip bone",
          "Right hip bone",
          "Ilium",
          "Ischium",
          "Pubis"
        ]
      },
      {
        id: "lower-limbs",
        name: "Lower Limbs",
        bones: [
          "Femur",
          "Patella",
          "Tibia",
          "Fibula",
          "Talus",
          "Calcaneus",
          "Navicular",
          "Cuboid",
          "Medial cuneiform",
          "Intermediate cuneiform",
          "Lateral cuneiform",
          "Metatarsals I-V",
          "Proximal phalanges",
          "Middle phalanges",
          "Distal phalanges"
        ]
      }
    ]
  }
];

export const skeletalFacts = {
  totalBones: 206,
  axialBones: 80,
  appendicularBones: 126,

  functions: [
    "Support and shape",
    "Protection of internal organs",
    "Movement with muscles",
    "Mineral storage",
    "Blood cell production"
  ],

  importantNotes: [
    "The adult human skeleton typically contains 206 bones.",
    "The axial skeleton contains 80 bones.",
    "The appendicular skeleton contains 126 bones.",
    "The patella is the largest sesamoid bone.",
    "The femur is the longest and strongest bone in the body."
  ]
};
