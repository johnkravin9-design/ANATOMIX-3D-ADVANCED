import { useMemo, useState } from "react";
import {
  Activity,
  Brain,
  Bone,
  BookOpen,
  ChevronRight,
  CircleHelp,
  Heart,
  Layers,
  Menu,
  Search,
  Shield,
  Stethoscope,
  X
} from "lucide-react";

const systems = [
  {
    id: "skeletal",
    name: "Skeletal System",
    icon: Bone,
    description: "The framework of the human body, consisting of bones, cartilage and joints.",
    function: "Support, protection, movement, mineral storage and blood cell production.",
    organs: ["Skull", "Vertebral column", "Ribs", "Sternum", "Pelvis", "Upper limbs", "Lower limbs"]
  },
  {
    id: "muscular",
    name: "Muscular System",
    icon: Activity,
    description: "A system of skeletal, smooth and cardiac muscles.",
    function: "Movement, posture, joint stability and heat production.",
    organs: ["Skeletal muscles", "Smooth muscles", "Cardiac muscle"]
  },
  {
    id: "nervous",
    name: "Nervous System",
    icon: Brain,
    description: "The body's communication and control network.",
    function: "Sensory processing, coordination and regulation of body activities.",
    organs: ["Brain", "Spinal cord", "Peripheral nerves"]
  },
  {
    id: "cardiovascular",
    name: "Cardiovascular System",
    icon: Heart,
    description: "The heart and blood vessels responsible for circulation.",
    function: "Transport oxygen, nutrients, hormones and metabolic waste.",
    organs: ["Heart", "Arteries", "Veins", "Capillaries"]
  },
  {
    id: "respiratory",
    name: "Respiratory System",
    icon: Activity,
    description: "The organs responsible for breathing and gas exchange.",
    function: "Oxygen intake and carbon dioxide removal.",
    organs: ["Nose", "Pharynx", "Larynx", "Trachea", "Lungs"]
  },
  {
    id: "digestive",
    name: "Digestive System",
    icon: Stethoscope,
    description: "The organs that process food and absorb nutrients.",
    function: "Digestion, absorption and elimination.",
    organs: ["Mouth", "Oesophagus", "Stomach", "Small intestine", "Large intestine", "Liver"]
  },
  {
    id: "urinary",
    name: "Urinary System",
    icon: Activity,
    description: "The system responsible for urine production and elimination.",
    function: "Waste removal and fluid and electrolyte balance.",
    organs: ["Kidneys", "Ureters", "Urinary bladder", "Urethra"]
  },
  {
    id: "endocrine",
    name: "Endocrine System",
    icon: Brain,
    description: "Hormone-producing glands throughout the body.",
    function: "Regulation of growth, metabolism, reproduction and homeostasis.",
    organs: ["Pituitary", "Thyroid", "Adrenal glands", "Pancreas"]
  }
];

export default function App() {
  const [selectedSystem, setSelectedSystem] = useState("skeletal");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const current = systems.find(system => system.id === selectedSystem);

  const filteredSystems = useMemo(() => {
    return systems.filter(system =>
      system.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            ANATOMIX
            <small>3D ADVANCED</small>
          </div>
        </div>

        <button
          className="control-button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      <main className="dashboard">
        <section className="page-heading">
          <span className="badge">ANATOMY LEARNING PLATFORM</span>
          <h1>Explore Human Anatomy</h1>
          <p>
            Discover the structures, functions and relationships of the
            human body through an interactive learning workspace.
          </p>
        </section>

        <div className="workspace">
          <aside
            className="panel"
            style={{ display: sidebarOpen ? "block" : undefined }}
          >
            <h2>Anatomical Systems</h2>

            <input
              className="search-input"
              placeholder="Search systems..."
              value={search}
              onChange={event => setSearch(event.target.value)}
              aria-label="Search anatomical systems"
            />

            <div className="system-list" style={{ marginTop: 15 }}>
              {filteredSystems.map(system => {
                const Icon = system.icon;

                return (
                  <button
                    key={system.id}
                    className={`system-button ${
                      selectedSystem === system.id ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedSystem(system.id);
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon size={19} />
                    <span>{system.name}</span>
                    <ChevronRight size={15} />
                  </button>
                );
              })}

              {filteredSystems.length === 0 && (
                <p style={{ color: "var(--muted)" }}>
                  No matching systems found.
                </p>
              )}
            </div>
          </aside>

          <section className="viewer">
            <div className="viewer-placeholder">
              <div className="symbol">🦴</div>

              <span className="badge">3D VIEWER FOUNDATION</span>

              <h2>{current.name}</h2>

              <p>
                The interactive 3D anatomical model viewer will be
                integrated here with selectable structures, rotation,
                zoom and anatomical layers.
              </p>

              <div className="viewer-controls">
                <button className="control-button">
                  <Layers size={16} /> Layers
                </button>

                <button className="control-button">
                  <Search size={16} /> Inspect
                </button>

                <button className="control-button">
                  <CircleHelp size={16} /> Help
                </button>
              </div>
            </div>
          </section>

          <aside className="panel details-panel">
            <h2>Structure Information</h2>

            <span className="badge">Selected System</span>

            <div className="info-card">
              <h3>{current.name}</h3>
              <p>{current.description}</p>
            </div>

            <div className="info-card">
              <h3>Primary Functions</h3>
              <p>{current.function}</p>
            </div>

            <div className="info-card">
              <h3>Major Structures</h3>

              {current.organs.map(organ => (
                <p key={organ}>
                  • {organ}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
