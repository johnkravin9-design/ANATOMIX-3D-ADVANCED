export const boneDetails = {
  "Frontal bone": {
    category: "Cranial bone",
    location: "Anterior part of the skull.",
    description:
      "The frontal bone forms the forehead, the roof of the orbits and part of the anterior cranial floor.",
    functions: [
      "Protects the frontal lobes of the brain.",
      "Forms the forehead.",
      "Contributes to the eye sockets."
    ],
    articulations: [
      "Parietal bones",
      "Sphenoid bone",
      "Ethmoid bone",
      "Nasal bones",
      "Maxillae",
      "Zygomatic bones",
      "Lacrimal bones"
    ],
    clinicalImportance:
      "Frontal bone fractures may involve the frontal sinus or the orbit."
  },

  "Parietal bones": {
    category: "Cranial bones",
    location: "Upper lateral and superior portions of the skull.",
    description:
      "Two bones that form much of the roof and sides of the cranial cavity.",
    functions: [
      "Protect the brain.",
      "Form the superior and lateral skull walls."
    ],
    articulations: [
      "Frontal bone",
      "Occipital bone",
      "Temporal bones",
      "Sphenoid bone",
      "Opposite parietal bone"
    ],
    clinicalImportance:
      "Parietal fractures can be associated with intracranial injury."
  },

  "Temporal bones": {
    category: "Cranial bones",
    location: "Lateral sides and base of the skull.",
    description:
      "Paired bones that contain structures associated with hearing and balance.",
    functions: [
      "Protect structures of the inner and middle ear.",
      "Contribute to the cranial base.",
      "Participate in the temporomandibular joint."
    ],
    articulations: [
      "Parietal bones",
      "Occipital bone",
      "Sphenoid bone",
      "Zygomatic bones",
      "Mandible"
    ],
    clinicalImportance:
      "Temporal bone fractures may damage the facial nerve or hearing structures."
  },

  "Occipital bone": {
    category: "Cranial bone",
    location: "Posterior and inferior part of the skull.",
    description:
      "The bone forming the back and base of the cranium.",
    functions: [
      "Protects the posterior brain.",
      "Surrounds the foramen magnum.",
      "Supports articulation with the atlas."
    ],
    articulations: [
      "Parietal bones",
      "Temporal bones",
      "Sphenoid bone",
      "Atlas (C1)"
    ],
    clinicalImportance:
      "The foramen magnum allows passage of the spinal cord and associated structures."
  },

  "Mandible": {
    category: "Facial bone",
    location: "Lower part of the face.",
    description:
      "The mandible is the lower jaw and the largest and strongest facial bone.",
    functions: [
      "Supports the lower teeth.",
      "Participates in chewing.",
      "Assists speech.",
      "Forms the temporomandibular joint."
    ],
    articulations: [
      "Right temporal bone",
      "Left temporal bone"
    ],
    clinicalImportance:
      "Mandibular fractures may affect the bite, chewing and sensation in the lower lip."
  },

  "Maxillae": {
    category: "Facial bones",
    location: "Upper jaw and central facial region.",
    description:
      "Paired bones that form the upper jaw and contribute to the hard palate, nasal cavity and orbital floor.",
    functions: [
      "Support the upper teeth.",
      "Contribute to the hard palate.",
      "Form part of the orbit and nasal cavity."
    ],
    articulations: [
      "Frontal bones",
      "Ethmoid bone",
      "Nasal bones",
      "Zygomatic bones",
      "Palatine bones",
      "Lacrimal bones",
      "Inferior nasal conchae",
      "Vomer",
      "Opposite maxilla"
    ],
    clinicalImportance:
      "Maxillary fractures can affect facial shape, dental alignment and the orbit."
  },

  "Humerus": {
    category: "Long bone",
    location: "Upper arm, between the shoulder and elbow.",
    description:
      "The humerus is the long bone of the upper arm.",
    functions: [
      "Supports upper-limb movement.",
      "Provides attachment for muscles.",
      "Participates in shoulder and elbow joints."
    ],
    articulations: [
      "Scapula",
      "Radius",
      "Ulna"
    ],
    clinicalImportance:
      "Humeral fractures may damage the radial nerve, particularly near the shaft."
  },

  "Femur": {
    category: "Long bone",
    location: "Thigh, between the hip and knee.",
    description:
      "The femur is the longest and strongest bone in the human body.",
    functions: [
      "Supports body weight.",
      "Participates in walking and running.",
      "Provides attachment for powerful muscles.",
      "Forms the hip and knee joints."
    ],
    articulations: [
      "Hip bone",
      "Patella",
      "Tibia"
    ],
    clinicalImportance:
      "Femoral neck fractures are important in older adults because they can compromise blood supply to the femoral head."
  },

  "Patella": {
    category: "Sesamoid bone",
    location: "Anterior aspect of the knee joint.",
    description:
      "The patella is a triangular sesamoid bone embedded in the quadriceps tendon.",
    functions: [
      "Protects the anterior knee.",
      "Improves the mechanical advantage of the quadriceps.",
      "Assists knee extension."
    ],
    articulations: [
      "Femur"
    ],
    clinicalImportance:
      "Patellar fractures can interfere with the knee extension mechanism."
  }
};

export function getBoneDetails(boneName) {
  return boneDetails[boneName] || {
    category: "Skeletal structure",
    location: "Anatomical location information is being developed.",
    description: "Detailed anatomical information is not yet available.",
    functions: [],
    articulations: [],
    clinicalImportance: "Clinical information is being developed."
  };
}
