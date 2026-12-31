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
  skeletalRegions,
  skeletalFacts
} from "../data/skeletonData.js";

import { getBoneDetails } from "../data/boneDetails.js";

export default function SkeletonExplorer() {
  const [expandedRegion, setExpandedRegion] = useState("axial");
  const [expandedGroup, setExpandedGroup] = useState("skull");
  const [search, setSearch] = useState("");
  const [selectedBone, setSelectedBone] = useState("Frontal bone");

  const details = getBoneDetails(selectedBone);

  const filteredRegions = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return skeletalRegions;

    return skeletalRegions.map(region => ({
      ...region,
      groups: region.groups
        .map(group => ({
          ...group,
          bones: group.bones.filter(bone =>
            bone.toLowerCase().includes(term)
          )
        }))
        .filter(group =>
          group.name.toLowerCase().includes(term) ||
          group.bones.length > 0
        )
    })).filter(region =>
      region.name.toLowerCase().includes(term) ||
      region.groups.length > 0
    );
  }, [search]);

  return (
    <section className="skeleton-explorer">

      <div className="skeleton-header">
        <div>
          <span className="badge">ANATOMY DATABASE</span>
          <h2>Skeletal Explorer</h2>
          <p>Explore human bones and their anatomical details.</p>
        </div>
        <Bone size={30} />
      </div>

      <div className="skeleton-statistics">
        <div className="skeleton-stat">
          <strong>{skeletalFacts.totalBones}</strong>
          <span>Adult bones</span>
        </div>

        <div className="skeleton-stat">
          <strong>{skeletalFacts.axialBones}</strong>
          <span>Axial</span>
        </div>

        <div className="skeleton-stat">
          <strong>{skeletalFacts.appendicularBones}</strong>
          <span>Appendicular</span>
        </div>
      </div>

      <div className="skeleton-search">
        <Search size={18} />
        <input
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Search bones or regions..."
          aria-label="Search bones or regions"
        />
      </div>

      <div className="skeleton-tree">

        {filteredRegions.map(region => (
          <div className="skeleton-region" key={region.id}>

            <button
              className="skeleton-region-button"
              onClick={() => {
                setExpandedRegion(
                  expandedRegion === region.id ? null : region.id
                );
              }}
            >
              {expandedRegion === region.id
                ? <ChevronDown size={17} />
                : <ChevronRight size={17} />
              }

              <span>{region.name}</span>
            </button>

            {expandedRegion === region.id && (
              <div className="skeleton-groups">

                {region.groups.map(group => (
                  <div key={group.id}>

                    <button
                      className="skeleton-group-button"
                      onClick={() => {
                        setExpandedGroup(
                          expandedGroup === group.id ? null : group.id
                        );
                      }}
                    >
                      {expandedGroup === group.id
                        ? <ChevronDown size={15} />
                        : <ChevronRight size={15} />
                      }

                      {group.name}
                    </button>

                    {expandedGroup === group.id && (
                      <div className="skeleton-bones">

                        {group.bones.map(bone => (
                          <button
                            key={bone}
                            className={`skeleton-bone ${
                              selectedBone === bone ? "selected" : ""
                            }`}
                            onClick={() => setSelectedBone(bone)}
                          >
                            <Bone size={14} />
                            {bone}
                          </button>
                        ))}

                      </div>
                    )}

                  </div>
                ))}

              </div>
            )}

          </div>
        ))}

        {filteredRegions.length === 0 && (
          <p>No matching anatomical structures found.</p>
        )}

      </div>

      {/* INDIVIDUAL BONE INFORMATION */}

      <div className="selected-bone-card">

        <div className="selected-bone-title">
          <Info size={19} />
          <h3>Bone Information</h3>
        </div>

        <h3>{selectedBone}</h3>

        <span className="badge">{details.category}</span>

        <div className="bone-detail-section">
          <h4><MapPin size={15} /> Location</h4>
          <p>{details.location}</p>
        </div>

        <div className="bone-detail-section">
          <h4><Info size={15} /> Description</h4>
          <p>{details.description}</p>
        </div>

        <div className="bone-detail-section">
          <h4><Activity size={15} /> Functions</h4>

          {details.functions.length > 0 ? (
            details.functions.map(item => (
              <p key={item}>• {item}</p>
            ))
          ) : (
            <p>Information not yet available.</p>
          )}
        </div>

        <div className="bone-detail-section">
          <h4><Link2 size={15} /> Articulations</h4>

          {details.articulations.length > 0 ? (
            details.articulations.map(item => (
              <p key={item}>• {item}</p>
            ))
          ) : (
            <p>Information not yet available.</p>
          )}
        </div>

        <div className="bone-detail-section">
          <h4><Stethoscope size={15} /> Clinical Importance</h4>
          <p>{details.clinicalImportance}</p>
        </div>

      </div>

      <div className="skeleton-facts">
        <h3>Important Anatomy Facts</h3>

        {skeletalFacts.importantNotes.map(fact => (
          <p key={fact}>• {fact}</p>
        ))}
      </div>

    </section>
  );
}
