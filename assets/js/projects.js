/*
  HOW TO ADD A PROJECT
  1. Create a folder: assets/img/projects/<project-id>/
  2. Put the photos inside it (1.jpg, 2.jpg, ...). The first image is the cover.
  3. Copy one block below, paste it at the end of the list, and edit the text.
  category must be one of: "fire-alarm", "pa", "cctv"
*/
window.PORTFOLIO_PROJECTS = [
  {
    id: "golden-gate",
    category: "fire-alarm",
    title: "Golden Gate",
    location: "LC Zone",
    role: "Technical & Shop Drawing Engineer",
    subtitle: "Very Large Multi-Building Project | Fire Alarm",
    images: [
      "assets/img/projects/golden-gate/1.jpg",
      "assets/img/projects/golden-gate/2.jpg"
    ],
    systems: [
      "Simplex Fire Alarm",
      "Shop Drawings",
      "Riser Diagrams",
      "Site Survey"
    ],
    scope: "Simplex fire alarm system for a very large project, with 10 buildings covered so far.",
    responsibilities: "Prepared the technical and shop drawing package from the system integrator side: device layouts, riser diagram, and device labeling and numbering, and carried out the fire alarm site survey."
  },
  {
    id: "tiffany-mall",
    category: "fire-alarm",
    title: "Tiffany Mall",
    location: "LC Zone",
    role: "Fire Alarm Design & Shop Drawing Engineer",
    subtitle: "Shopping Mall | Fire Alarm",
    images: [
      "assets/img/projects/tiffany-mall/1.jpg"
    ],
    systems: [
      "Fire Alarm",
      "Voltage Drop",
      "Shop Drawings",
      "Riser Diagram"
    ],
    scope: "Fire alarm system for a shopping mall, from quotation through site survey, design, and shop drawings.",
    responsibilities: "Prepared the quotation and revised it based on voltage drop calculations and a better design approach, carried out the site survey, produced the design, shop drawings, and riser diagram, and prepared modifications to the fire alarm system."
  },
  {
    id: "lake-view-mall",
    category: "fire-alarm",
    title: "Lake View Mall",
    location: "LC Zone",
    role: "Fire Alarm Design & Shop Drawing Engineer",
    subtitle: "Shopping Mall | Fire Alarm",
    images: [
      "assets/img/projects/lake-view-mall/1.jpg"
    ],
    systems: [
      "Fire Alarm",
      "Voltage Drop",
      "Shop Drawings",
      "Riser Diagram"
    ],
    scope: "Fire alarm system for a shopping mall, covering site survey, design, and shop drawings.",
    responsibilities: "Produced the fire alarm design, shop drawings, and riser diagram, carried out the site survey, and revised the quotation based on voltage drop calculations."
  },
  {
    id: "presales-quotations",
    category: "fire-alarm",
    title: "Fire Alarm Presales",
    location: "LC Zone",
    role: "Presales Quotations",
    subtitle: "Hotel, Hospital, Mosque and Building Projects",
    images: [
      "assets/img/projects/presales-quotations/1.svg"
    ],
    systems: [
      "Quotations",
      "Take-off",
      "BOQ",
      "Pricing"
    ],
    scope: "Fire alarm quotations for Marlin Inn Hotel, Wadi El Nile Hospital (Qaha), Al-Moayed Mosque, Saray Mosque, National Bank of Egypt Hospital, Masar (Fire Alarm and Public Address), Bue New Building, and Tiffany Mall.",
    responsibilities: "Prepared the take-off, BOQ, and pricing for each quotation, and revised mall quotations based on voltage drop calculations."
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
      "assets/img/projects/sadat-university/1.svg"
    ],
    systems: [
      "Hanwha CCTV",
      "Camera Layout",
      "DORI & Pixel Density",
      "NVR Sizing"
    ],
    scope: "IP CCTV camera design for university spaces, including a seated lecture hall covered with Hanwha dome cameras.",
    responsibilities: "Designed the camera layout and coverage in a camera design tool, verified lens selection, mounting height, and pixel density against the target, and sized the NVR."
  }
];
