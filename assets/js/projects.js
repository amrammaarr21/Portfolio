/*
  HOW TO ADD A PROJECT
  1. Create a folder: assets/img/projects/<project-id>/
  2. Put the photos inside it (1.jpg, 2.jpg, ...). The first image is the cover.
  3. Copy one block below, paste it at the end of the list, and edit the text.
  category must be one of: "fire-alarm", "pa", "cctv"
  (To add a new category, also add a filter button in index.html and a label in app.js > CATEGORY_LABELS)
*/
window.PORTFOLIO_PROJECTS = [
  {
    id: "golden-gate",
    category: "fire-alarm",
    title: "Golden Gate",
    location: "LC Zone",
    role: "Technical & Shop Drawing Engineer",
    subtitle: "Mixed-Use Development | Fire Alarm System",
    images: [
      "assets/img/projects/golden-gate/1.jpg"
    ],
    systems: [
      "Simplex Fire Alarm",
      "Shop Drawings",
      "Riser Diagrams",
      "BOQ & Take-off"
    ],
    scope: "Addressable Simplex fire alarm system for a mixed-use development, covering device layouts, riser diagrams, network architecture, and the bill of quantities.",
    responsibilities: "Prepared the technical and shop drawing package from the system integrator side: device layouts, riser diagram, device labeling and numbering, and quantity take-off with BOQ preparation."
  },
  {
    id: "bohar-khan",
    category: "pa",
    title: "Bohar Khan",
    location: "LC Zone",
    role: "Public Address Design Engineer",
    subtitle: "Open-Air Plaza | Public Address & Sound",
    images: [
      "assets/img/projects/bohar-khan/1.jpg",
      "assets/img/projects/bohar-khan/2.jpg"
    ],
    systems: [
      "Public Address",
      "Outdoor Sound",
      "Speaker Coverage Design",
      "BOQ"
    ],
    scope: "Outdoor public address system for a large circular plaza, delivering background music and announcements with even coverage at the farthest listening point.",
    responsibilities: "Designed the speaker layout and coverage plan in AutoCAD, selected the speakers (TOA) with the lowest speaker count for the required sound level, and prepared the BOQ."
  },
  {
    id: "sadat-university",
    category: "cctv",
    title: "Sadat University",
    location: "LC Zone",
    role: "CCTV Design Engineer",
    subtitle: "University Facility | CCTV System",
    images: [
      "assets/img/projects/sadat-university/1.jpg"
    ],
    systems: [
      "Hanwha CCTV",
      "Camera Layout",
      "DORI & Pixel Density",
      "NVR Sizing"
    ],
    scope: "IP CCTV camera design for university spaces, including a seated lecture hall covered with Hanwha dome cameras on the corners and sides.",
    responsibilities: "Designed the camera layout and coverage in a camera design tool, verified lens selection, mounting height, and pixel density against the target, and documented the design for the drawings and BOQ."
  },

{
    id: "amro ",
    category: "cctv",
    title: "sara7a",
    location: "LC Zone",
    role: "CCTV Design Engineer",
    subtitle: "University Facility | CCTV System",
    images: [
      "assets/img/projects/sadat-university/1.jpg"
    ],
    systems: [
      "hikvision CCTV",
      "Camera Layout",
      "DORI & Pixel Density",
      "NVR Sizing"
    ],
    scope: "IP CCTV camera design for university spaces, including a seated lecture hall covered with Hanwha dome cameras on the corners and sides.",
    responsibilities: "Designed the camera layout and coverage in a camera design tool, verified lens selection, mounting height, and pixel density against the target, and documented the design for the drawings and BOQ."
  }
];