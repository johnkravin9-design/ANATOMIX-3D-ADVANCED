// ANATOMIX 3D ADVANCED
// Complete adult human skeletal database
// Standard adult skeleton: 206 bones
// Axial: 80 | Appendicular: 126

const bonesList = [];

function addBone(id, name, region, group, side = "Midline", type = "Irregular", note = "") {
  bonesList.push({
    id,
    name,
    region,
    group,
    side,
    type,
    note
  });
}

function addPaired(id, name, region, group, type = "Irregular", note = "") {
  addBone(`${id}-L`, `Left ${name}`, region, group, "Left", type, note);
  addBone(`${id}-R`, `Right ${name}`, region, group, "Right", type, note);
}

// ==========================================
// AXIAL SKELETON — 80 BONES
// ==========================================

// ------------------------------------------
// 1. CRANIAL BONES — 8
// ------------------------------------------

addBone("frontal", "Frontal bone", "Axial", "Cranial bones", "Midline", "Flat");

addPaired("parietal", "Parietal bone", "Axial", "Cranial bones", "Flat");

addPaired("temporal", "Temporal bone", "Axial", "Cranial bones", "Irregular");

addBone("occipital", "Occipital bone", "Axial", "Cranial bones", "Midline", "Flat");

addBone("sphenoid", "Sphenoid bone", "Axial", "Cranial bones", "Midline", "Irregular");

addBone("ethmoid", "Ethmoid bone", "Axial", "Cranial bones", "Midline", "Irregular");

// ------------------------------------------
// 2. FACIAL BONES — 14
// ------------------------------------------

addBone("mandible", "Mandible", "Axial", "Facial bones", "Midline", "Irregular");

addPaired("maxilla", "Maxilla", "Axial", "Facial bones");

addPaired("zygomatic", "Zygomatic bone", "Axial", "Facial bones");

addPaired("nasal", "Nasal bone", "Axial", "Facial bones");

addPaired("lacrimal", "Lacrimal bone", "Axial", "Facial bones");

addPaired("palatine", "Palatine bone", "Axial", "Facial bones");

addPaired("inferior-nasal-concha", "Inferior nasal concha", "Axial", "Facial bones");

addBone("vomer", "Vomer", "Axial", "Facial bones", "Midline", "Flat");

// ------------------------------------------
// 3. AUDITORY OSSICLES — 6
// ------------------------------------------

addPaired("malleus", "Malleus", "Axial", "Auditory ossicles", "Irregular");

addPaired("incus", "Incus", "Axial", "Auditory ossicles", "Irregular");

addPaired("stapes", "Stapes", "Axial", "Auditory ossicles", "Irregular");

// ------------------------------------------
// 4. HYOID — 1
// ------------------------------------------

addBone("hyoid", "Hyoid bone", "Axial", "Hyoid", "Midline", "Irregular");

// ------------------------------------------
// 5. VERTEBRAL COLUMN — 26
// ------------------------------------------

// Seven cervical vertebrae

for (let i = 1; i <= 7; i++) {
  const names = {
    1: "Atlas (C1)",
    2: "Axis (C2)"
  };

  addBone(
    `cervical-${i}`,
    names[i] || `Cervical vertebra C${i}`,
    "Axial",
    "Vertebral column",
    "Midline",
    "Irregular"
  );
}

// Twelve thoracic vertebrae

for (let i = 1; i <= 12; i++) {
  addBone(
    `thoracic-${i}`,
    `Thoracic vertebra T${i}`,
    "Axial",
    "Vertebral column",
    "Midline",
    "Irregular"
  );
}

// Five lumbar vertebrae

for (let i = 1; i <= 5; i++) {
  addBone(
    `lumbar-${i}`,
    `Lumbar vertebra L${i}`,
    "Axial",
    "Vertebral column",
    "Midline",
    "Irregular"
  );
}

addBone("sacrum", "Sacrum", "Axial", "Vertebral column", "Midline", "Irregular");

addBone("coccyx", "Coccyx", "Axial", "Vertebral column", "Midline", "Irregular");

// ------------------------------------------
// 6. THORACIC CAGE — 25
// ------------------------------------------

// Twelve pairs of ribs = 24 bones

for (let i = 1; i <= 12; i++) {
  addBone(
    `rib-${i}-L`,
    `Left rib ${i}`,
    "Axial",
    "Thoracic cage",
    "Left",
    "Flat",
    i <= 7
      ? "True rib"
      : i <= 10
        ? "False rib"
        : "Floating rib"
  );

  addBone(
    `rib-${i}-R`,
    `Right rib ${i}`,
    "Axial",
    "Thoracic cage",
    "Right",
    "Flat",
    i <= 7
      ? "True rib"
      : i <= 10
        ? "False rib"
        : "Floating rib"
  );
}

addBone("sternum", "Sternum", "Axial", "Thoracic cage", "Midline", "Flat");

// ==========================================
// APPENDICULAR SKELETON — 126 BONES
// ==========================================

// ------------------------------------------
// 7. PECTORAL GIRDLE — 4
// ------------------------------------------

addPaired("clavicle", "Clavicle", "Appendicular", "Pectoral girdle", "Long");

addPaired("scapula", "Scapula", "Appendicular", "Pectoral girdle", "Flat");

// ------------------------------------------
// 8. UPPER LIMBS — 60
// Each upper limb has 30 bones.
// ------------------------------------------

const carpalBones = [
  ["scaphoid", "Scaphoid"],
  ["lunate", "Lunate"],
  ["triquetrum", "Triquetrum"],
  ["pisiform", "Pisiform"],
  ["trapezium", "Trapezium"],
  ["trapezoid", "Trapezoid"],
  ["capitate", "Capitate"],
  ["hamate", "Hamate"]
];

const handDigits = [
  { finger: "Thumb", number: 1, phalanges: ["Proximal", "Distal"] },
  { finger: "Index finger", number: 2, phalanges: ["Proximal", "Middle", "Distal"] },
  { finger: "Middle finger", number: 3, phalanges: ["Proximal", "Middle", "Distal"] },
  { finger: "Ring finger", number: 4, phalanges: ["Proximal", "Middle", "Distal"] },
  { finger: "Little finger", number: 5, phalanges: ["Proximal", "Middle", "Distal"] }
];

for (const side of ["Left", "Right"]) {
  const suffix = side === "Left" ? "L" : "R";

  // Arm bones: 3

  addBone(
    `humerus-${suffix}`,
    `${side} humerus`,
    "Appendicular",
    "Upper limbs",
    side,
    "Long"
  );

  addBone(
    `radius-${suffix}`,
    `${side} radius`,
    "Appendicular",
    "Upper limbs",
    side,
    "Long"
  );

  addBone(
    `ulna-${suffix}`,
    `${side} ulna`,
    "Appendicular",
    "Upper limbs",
    side,
    "Long"
  );

  // Eight carpal bones

  for (const [id, name] of carpalBones) {
    addBone(
      `${id}-${suffix}`,
      `${side} ${name}`,
      "Appendicular",
      "Carpals",
      side,
      "Short"
    );
  }

  // Five metacarpals

  for (let i = 1; i <= 5; i++) {
    addBone(
      `metacarpal-${i}-${suffix}`,
      `${side} metacarpal ${i}`,
      "Appendicular",
      "Metacarpals",
      side,
      "Long"
    );
  }

  // Fourteen phalanges

  for (const digit of handDigits) {
    for (const phalanx of digit.phalanges) {
      addBone(
        `hand-${digit.number}-${phalanx.toLowerCase()}-${suffix}`,
        `${side} ${digit.finger} ${phalanx.toLowerCase()} phalanx`,
        "Appendicular",
        "Hand phalanges",
        side,
        "Long"
      );
    }
  }
}

// ------------------------------------------
// 9. PELVIC GIRDLE — 2
// ------------------------------------------

// Each adult hip bone is one bone formed by fusion
// of the ilium, ischium and pubis.

addPaired(
  "hip-bone",
  "Hip bone (os coxae)",
  "Appendicular",
  "Pelvic girdle",
  "Irregular",
  "Formed by fusion of the ilium, ischium and pubis."
);

// ------------------------------------------
// 10. LOWER LIMBS — 60
// Each lower limb has 30 bones.
// ------------------------------------------

const tarsalBones = [
  ["talus", "Talus"],
  ["calcaneus", "Calcaneus"],
  ["navicular", "Navicular"],
  ["cuboid", "Cuboid"],
  ["medial-cuneiform", "Medial cuneiform"],
  ["intermediate-cuneiform", "Intermediate cuneiform"],
  ["lateral-cuneiform", "Lateral cuneiform"]
];

const footDigits = [
  { toe: "Great toe", number: 1, phalanges: ["Proximal", "Distal"] },
  { toe: "Second toe", number: 2, phalanges: ["Proximal", "Middle", "Distal"] },
  { toe: "Third toe", number: 3, phalanges: ["Proximal", "Middle", "Distal"] },
  { toe: "Fourth toe", number: 4, phalanges: ["Proximal", "Middle", "Distal"] },
  { toe: "Little toe", number: 5, phalanges: ["Proximal", "Middle", "Distal"] }
];

for (const side of ["Left", "Right"]) {
  const suffix = side === "Left" ? "L" : "R";

  // Four major lower-limb bones

  addBone(
    `femur-${suffix}`,
    `${side} femur`,
    "Appendicular",
    "Lower limbs",
    side,
    "Long"
  );

  addBone(
    `patella-${suffix}`,
    `${side} patella`,
    "Appendicular",
    "Lower limbs",
    side,
    "Sesamoid"
  );

  addBone(
    `tibia-${suffix}`,
    `${side} tibia`,
    "Appendicular",
    "Lower limbs",
    side,
    "Long"
  );

  addBone(
    `fibula-${suffix}`,
    `${side} fibula`,
    "Appendicular",
    "Lower limbs",
    side,
    "Long"
  );

  // Seven tarsal bones

  for (const [id, name] of tarsalBones) {
    addBone(
      `${id}-${suffix}`,
      `${side} ${name}`,
      "Appendicular",
      "Tarsals",
      side,
      "Short"
    );
  }

  // Five metatarsals

  for (let i = 1; i <= 5; i++) {
    addBone(
      `metatarsal-${i}-${suffix}`,
      `${side} metatarsal ${i}`,
      "Appendicular",
      "Metatarsals",
      side,
      "Long"
    );
  }

  // Fourteen toe phalanges

  for (const digit of footDigits) {
    for (const phalanx of digit.phalanges) {
      addBone(
        `foot-${digit.number}-${phalanx.toLowerCase()}-${suffix}`,
        `${side} ${digit.toe} ${phalanx.toLowerCase()} phalanx`,
        "Appendicular",
        "Foot phalanges",
        side,
        "Long"
      );
    }
  }
}

// ==========================================
// DATABASE EXPORTS
// ==========================================

export const bones = bonesList;

export const boneCounts = {
  total: bones.length,

  axial: bones.filter(bone => bone.region === "Axial").length,

  appendicular: bones.filter(
    bone => bone.region === "Appendicular"
  ).length
};

export function getBoneById(id) {
  return bones.find(bone => bone.id === id) || null;
}

export function getBonesByRegion(region) {
  return bones.filter(bone => bone.region === region);
}

export function getBonesByGroup(group) {
  return bones.filter(bone => bone.group === group);
}

export function searchBones(query) {
  const term = query.trim().toLowerCase();

  if (!term) return bones;

  return bones.filter(bone =>
    bone.name.toLowerCase().includes(term) ||
    bone.group.toLowerCase().includes(term) ||
    bone.region.toLowerCase().includes(term) ||
    bone.id.toLowerCase().includes(term)
  );
}

// ==========================================
// DATABASE VALIDATION
// ==========================================

export function validateBoneDatabase() {
  const ids = bones.map(bone => bone.id);
  const uniqueIds = new Set(ids);

  const errors = [];

  if (bones.length !== 206) {
    errors.push(`Expected 206 bones, found ${bones.length}.`);
  }

  if (boneCounts.axial !== 80) {
    errors.push(`Expected 80 axial bones, found ${boneCounts.axial}.`);
  }

  if (boneCounts.appendicular !== 126) {
    errors.push(
      `Expected 126 appendicular bones, found ${boneCounts.appendicular}.`
    );
  }

  if (uniqueIds.size !== bones.length) {
    errors.push("Duplicate bone IDs detected.");
  }

  for (const bone of bones) {
    if (!bone.id || !bone.name || !bone.region || !bone.group) {
      errors.push(`Incomplete record: ${bone.id || "Unknown bone"}.`);
    }
  }

  return {
    valid: errors.length === 0,
    total: bones.length,
    axial: boneCounts.axial,
    appendicular: boneCounts.appendicular,
    uniqueIds: uniqueIds.size,
    errors
  };
}
