import { useMemo, useState } from "react";

import {
  ChevronDown,
  ChevronRight,
  Bone,
  Search,
  Info,
  MapPin,
  Activity,
  Link2,
  Stethoscope
} from "lucide-react";

import {
  bones,
  boneCounts,
  searchBones,
  getBonesByRegion
} from "../data/bones.js";

import { getBoneDetails } from "../data/boneDetails.js";

const regions = [
  {
    id: "Axial",
    name: "Axial Skeleton",
    description: "Central framework of the skeleton."
  },
  {
    id: "Appendicular",
    name: "Appendicular Skeleton",
    description: "Bones of the limbs and girdles."
  }
];

function createBoneGroups(regionBones) {
  const groups = {};

  regionBones.forEach(bone => {
    if (!groups[bone.group]) {
      groups[bone.group] = [];
    }

    groups[bone.group].push(bone);
  });

  return Object.entries(groups).map(([name, items]) => ({
    id: name,
    name,
    bones: items
  }));
}

export default function SkeletonExplorer() {
  const [search, setSearch] = useState("");

  const [expandedRegion, setExpandedRegion] = useState("Axial");

  const [expandedGroup, setExpandedGroup] = useState("Cranial bones");

  const [selectedBone, setSelectedBone] = useState("frontal");

  const selectedRecord =
    bones.find(bone => bone.id === selectedBone) || bones[0];

  const details = getBoneDetails(selectedRecord.name);

  const filteredBones = useMemo(() => {
    return searchBones(search);
  }, [search]);

  const filteredRegions = useMemo(() => {
    return regions.map(region => {
      const regionBones = filteredBones.filter(
        bone => bone.region === region.id
      );

      return {
        ...region,
        bones: regionBones,
        groups: createBoneGroups(regionBones)
      };
    }).filter(region => region.bones.length > 0);
  }, [filteredBones]);

  const isSearching = search.trim().length > 0;

  return (
    <section className="skeleton-explorer">

      <div className="skeleton-header">

        <div>
          <span className="badge">
            ANATOMY DATABASE
          </span>

          <h2>Skeletal Explorer</h2>

          <p>
            Explore all 206 individual bones of the adult human skeleton.
          </p>
        </div>

        <Bone size={30} />

      </div>

      {/* DATABASE STATISTICS */}

      <div className="skeleton-statistics">

        <div className="skeleton-stat">
          <strong>{boneCounts.total}</strong>
          <span>Adult bones</span>
        </div>

        <div className="skeleton-stat">
          <strong>{boneCounts.axial}</strong>
          <span>Axial</span>
        </div>

        <div className="skeleton-stat">
          <strong>{boneCounts.appendicular}</strong>
          <span>Appendicular</span>
        </div>

      </div>

      {/* SEARCH */}

      <div className="skeleton-search">

        <Search size={18} />

        <input
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Search all 206 bones..."
          aria-label="Search all individual bones"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}

      </div>

      <p className="skeleton-results-count">
        Showing {filteredBones.length} of {boneCounts.total} bones
      </p>

      {/* ANATOMICAL TREE */}

      <div className="skeleton-tree">

        {filteredRegions.map(region => {

          const regionExpanded =
            isSearching || expandedRegion === region.id;

          return (

            <div
              className="skeleton-region"
              key={region.id}
            >

              <button
                className="skeleton-region-button"
                onClick={() => {
                  setExpandedRegion(
                    expandedRegion === region.id
                      ? null
                      : region.id
                  );
                }}
              >

                {regionExpanded
                  ? <ChevronDown size={17} />
                  : <ChevronRight size={17} />
                }

                <span>{region.name}</span>

                <small>
                  {region.bones.length}
                </small>

              </button>

              {regionExpanded && (

                <div className="skeleton-groups">

                  {region.groups.map(group => {

                    const groupExpanded =
                      isSearching || expandedGroup === group.id;

                    return (

                      <div key={group.id}>

                        <button
                          className="skeleton-group-button"
                          onClick={() => {
                            setExpandedGroup(
                              expandedGroup === group.id
                                ? null
                                : group.id
                            );
                          }}
                        >

                          {groupExpanded
                            ? <ChevronDown size={15} />
                            : <ChevronRight size={15} />
                          }

                          <span>{group.name}</span>

                          <small>
                            {group.bones.length}
                          </small>

                        </button>

                        {groupExpanded && (

                          <div className="skeleton-bones">

                            {group.bones.map(bone => (

                              <button
                                key={bone.id}
                                className={`skeleton-bone ${
                                  selectedBone === bone.id
                                    ? "selected"
                                    : ""
                                }`}
                                onClick={() => {
                                  setSelectedBone(bone.id);
                                }}
                              >

                                <Bone size={14} />

                                <span>{bone.name}</span>

                              </button>

                            ))}

                          </div>

                        )}

                      </div>

                    );

                  })}

                </div>

              )}

            </div>

          );

        })}

        {filteredBones.length === 0 && (

          <p>
            No matching bones found.
          </p>

        )}

      </div>

      {/* SELECTED BONE INFORMATION */}

      <div className="selected-bone-card">

        <div className="selected-bone-title">

          <Info size={19} />

          <h3>Bone Information</h3>

        </div>

        <h3>{selectedRecord.name}</h3>

        <span className="badge">
          {selectedRecord.group}
        </span>

        <div className="bone-detail-section">

          <h4>
            <MapPin size={15} />
            Anatomical Classification
          </h4>

          <p>
            {selectedRecord.region} skeleton
          </p>

          <p>
            Side: {selectedRecord.side}
          </p>

          <p>
            Bone type: {selectedRecord.type}
          </p>

        </div>

        <div className="bone-detail-section">

          <h4>
            <Info size={15} />
            Location
          </h4>

          <p>
            {details.location}
          </p>

        </div>

        <div className="bone-detail-section">

          <h4>
            <Activity size={15} />
            Description
          </h4>

          <p>
            {details.description}
          </p>

        </div>

        <div className="bone-detail-section">

          <h4>
            <Activity size={15} />
            Functions
          </h4>

          {details.functions?.length > 0 ? (

            details.functions.map((item, index) => (

              <p key={index}>
                • {item}
              </p>

            ))

          ) : (

            <p>
              Detailed functional information is being developed.
            </p>

          )}

        </div>

        <div className="bone-detail-section">

          <h4>
            <Link2 size={15} />
            Articulations
          </h4>

          {details.articulations?.length > 0 ? (

            details.articulations.map((item, index) => (

              <p key={index}>
                • {item}
              </p>

            ))

          ) : (

            <p>
              Articulation information is not yet available.
            </p>

          )}

        </div>

        <div className="bone-detail-section">

          <h4>
            <Stethoscope size={15} />
            Clinical Importance
          </h4>

          <p>
            {details.clinicalImportance}
          </p>

        </div>

      </div>

      {/* ANATOMICAL FACTS */}

      <div className="skeleton-facts">

        <h3>Important Anatomy Facts</h3>

        <p>
          • The adult human skeleton normally contains 206 bones.
        </p>

        <p>
          • The axial skeleton contains 80 bones.
        </p>

        <p>
          • The appendicular skeleton contains 126 bones.
        </p>

        <p>
          • The femur is the longest bone in the human body.
        </p>

        <p>
          • The stapes is the smallest bone in the human body.
        </p>

      </div>

    </section>
  );
}
