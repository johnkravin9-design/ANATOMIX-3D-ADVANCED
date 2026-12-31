import { describe, it, expect } from "vitest";

import {
  bones,
  boneCounts,
  getBoneById,
  getBonesByRegion,
  getBonesByGroup,
  searchBones,
  validateBoneDatabase
} from "./bones.js";

describe("ANATOMIX 3D skeletal database", () => {
  it("contains exactly 206 individual bones", () => {
    expect(bones).toHaveLength(206);
    expect(boneCounts.total).toBe(206);
  });

  it("contains 80 axial bones", () => {
    expect(boneCounts.axial).toBe(80);
    expect(getBonesByRegion("Axial")).toHaveLength(80);
  });

  it("contains 126 appendicular bones", () => {
    expect(boneCounts.appendicular).toBe(126);
    expect(getBonesByRegion("Appendicular")).toHaveLength(126);
  });

  it("has unique IDs for every bone", () => {
    const ids = bones.map(bone => bone.id);

    expect(new Set(ids).size).toBe(206);
  });

  it("has complete records for every bone", () => {
    bones.forEach(bone => {
      expect(bone.id).toBeTruthy();
      expect(bone.name).toBeTruthy();
      expect(bone.region).toBeTruthy();
      expect(bone.group).toBeTruthy();
      expect(bone.side).toBeTruthy();
      expect(bone.type).toBeTruthy();
    });
  });

  it("contains the correct number of cranial bones", () => {
    expect(getBonesByGroup("Cranial bones")).toHaveLength(8);
  });

  it("contains the correct number of facial bones", () => {
    expect(getBonesByGroup("Facial bones")).toHaveLength(14);
  });

  it("contains six auditory ossicles", () => {
    expect(getBonesByGroup("Auditory ossicles")).toHaveLength(6);
  });

  it("contains 26 vertebral column bones", () => {
    expect(getBonesByGroup("Vertebral column")).toHaveLength(26);
  });

  it("contains 25 thoracic cage bones", () => {
    expect(getBonesByGroup("Thoracic cage")).toHaveLength(25);
  });

  it("contains four pectoral girdle bones", () => {
    expect(getBonesByGroup("Pectoral girdle")).toHaveLength(4);
  });

  it("contains two pelvic girdle bones", () => {
    expect(getBonesByGroup("Pelvic girdle")).toHaveLength(2);
  });

  it("can find a bone using its ID", () => {
    expect(getBoneById("femur-L").name).toBe("Left femur");
    expect(getBoneById("femur-R").name).toBe("Right femur");
  });

  it("returns null for an unknown bone ID", () => {
    expect(getBoneById("unknown-bone")).toBeNull();
  });

  it("can search for bones by name", () => {
    const results = searchBones("femur");

    expect(results).toHaveLength(2);
  });

  it("can search for bones by anatomical group", () => {
    const results = searchBones("Carpals");

    expect(results).toHaveLength(16);
  });

  it("passes the database validation function", () => {
    const result = validateBoneDatabase();

    expect(result.valid).toBe(true);
    expect(result.total).toBe(206);
    expect(result.axial).toBe(80);
    expect(result.appendicular).toBe(126);
    expect(result.uniqueIds).toBe(206);
    expect(result.errors).toHaveLength(0);
  });
});
