/*
  HOW TO ADD A PROJECT
  1. Create a folder: assets/img/projects/<project-id>/
  2. Put the photos inside it (1.jpg, 2.jpg, ...). The first image is the cover.
  3. Copy one block below, paste it at the end of the list, and edit the text.
  category must be one of: "fire-alarm", "pa", "cctv"

  Optional fields:
  quotation:  a short text about the quotation of this project (shown in a highlighted "Quotation" block)
  quotations: a list like [{ name: "Project", system: "Fire Alarm" }] (shown as a clean list)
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
      "Fire Alarm",
      "Shop Drawings",
      "Riser Diagrams",
      "Layouts",
      "Title Block Layouts",
      "Quantity Take-off",
      "Voltage Drop Calc"
    ],
    scope: "Simplex fire alarm system for a very large multi-building project, with 10 buildings covered so far.",
    responsibilities: "Prepared the technical and shop drawing package from the system integrator side: device layouts, riser diagram, and device labeling and numbering. Did the quantity take-off and the voltage drop calculations, did the loop design by re-dividing the loops together with the existing devices, and carried out the fire alarm site survey."
  },
  {
    id: "tiffany-mall",
    category: "fire-alarm",
    title: "Tiffany Mall",
    location: "LC Zone",
    role: "Technical & Shop Drawing Engineer",
    subtitle: "Shopping Mall | Fire Alarm",
    images: [
      "assets/img/projects/tiffany-mall/1.jpg"
    ],
    systems: [
      "Fire Alarm",
      "Shop Drawings",
      "Riser Diagrams",
      "Layouts",
      "Title Block Layouts",
      "Quantity Take-off",
      "Voltage Drop Calc"
    ],
    scope: "Fire alarm system for a shopping mall, from quotation through site survey, design, and shop drawings.",
    responsibilities: "Carried out the site survey and produced the fire alarm design and shop drawings, including the riser diagram and the title block layout. Did the quantity take-off, the voltage drop calculations, and the loop design, and prepared modifications to the fire alarm system design and drawings.",
    quotation: "Prepared the fire alarm quotation as a presales engineer, then revised it based on voltage drop calculations and a better design approach."
  },
  {
    id: "lake-view-mall",
    category: "fire-alarm",
    title: "Lake View Mall",
    location: "LC Zone",
    role: "Technical & Shop Drawing Engineer",
    subtitle: "Shopping Mall | Fire Alarm",
    images: [
      "assets/img/projects/lake-view-mall/1.jpg"
    ],
    systems: [
      "Fire Alarm",
      "Shop Drawings",
      "Riser Diagrams",
      "Layouts",
      "Title Block Layouts",
      "Quantity Take-off",
      "Voltage Drop Calc"
    ],
    scope: "Fire alarm system for a shopping mall, covering site survey, design, and shop drawings.",
    responsibilities: "Produced the fire alarm design, shop drawings, and riser diagram, did the quantity take-off and the loop design, and carried out the site survey.",
    quotation: "Revised the quotation based on voltage drop calculations."
  },
  {
    id: "presales-fire-alarm",
    category: "fire-alarm",
    title: "Fire Alarm Presales",
    location: "LC Zone",
    role: "Presales & Quotations",
    subtitle: "Fire Alarm | 7 Quotations",
    images: [
      "assets/img/projects/presales-fire-alarm/1.svg"
    ],
    systems: ["Fire Alarm", "Take-off", "BOQ", "Pricing"],
    scope: "Fire alarm presales quotations for hotel, hospital, mosque, mall, and building projects.",
    responsibilities: "Did the quantity take-off, prepared the BOQ and the pricing, and adjusted the BOQ to the best solution so that each offer goes out at the best price.",
    quotations: [
      { name: "Marlin Inn Hotel", system: "Fire Alarm" },
      { name: "Wadi El Nile Hospital (Qaha)", system: "Fire Alarm" },
      { name: "Al-Moayed Mosque", system: "Fire Alarm" },
      { name: "National Bank of Egypt Hospital", system: "Fire Alarm" },
      { name: "Bue New Building", system: "Fire Alarm" },
      { name: "Tiffany Mall", system: "Fire Alarm" },
      { name: "Masar", system: "Fire Alarm" }
    ]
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
      "Speaker Coverage Design",
      "Shop Drawings",
      "BOQ"
    ],
    scope: "Outdoor public address system for a large circular plaza, delivering background music and announcements with even coverage at the farthest listening point.",
    responsibilities: "Designed the speaker layout and coverage plan in AutoCAD in two versions, TOA (analog) and Zenitel (IP), and compared them on every aspect to choose the best solution. Selected the speakers, prepared the shop drawings and the riser diagram, and prepared the BOQ."
  },
  {
    id: "presales-public-address",
    category: "pa",
    title: "Public Address Presales",
    location: "LC Zone",
    role: "Presales & Quotations",
    subtitle: "Public Address | 2 Quotations",
    images: [
      "assets/img/projects/presales-public-address/1.svg"
    ],
    systems: ["Public Address", "Take-off", "BOQ", "Pricing"],
    scope: "Public address presales quotations for mosque and building projects.",
    responsibilities: "Did the quantity take-off, prepared the BOQ and the pricing, and adjusted the BOQ to the best solution so that each offer goes out at the best price.",
    quotations: [
      { name: "Saray Mosque", system: "Public Address" },
      { name: "Masar", system: "Public Address" }
    ]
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
      "CCTV",
      "Heat Map & Coverage",
      "Shop Drawings",
      "NVR & Storage",
      "Camera Take-off"
    ],
    scope: "IP CCTV system for a university facility, including a large seated hall, with a heat map and coverage study of the space.",
    responsibilities: "Did the heat map and coverage study for the Hikvision cameras, prepared the AutoCAD shop drawings of the cameras with all the connections, and chose the best connection solution. Calculated the NVR and the SATA storage, and did the camera quantity take-off."
  },
  {
    id: "presales-cctv",
    category: "cctv",
    title: "CCTV Presales",
    location: "LC Zone",
    role: "Presales & Quotations",
    subtitle: "CCTV | Take-off, BOQ, Quotations",
    images: [
      "assets/img/projects/presales-cctv/1.svg"
    ],
    systems: ["CCTV", "Camera Take-off", "BOQ", "Pricing"],
    scope: "Presales for CCTV systems: camera quantity take-off, BOQ, and quotations.",
    responsibilities: "Did the quantity take-off, prepared the BOQ and the pricing, and adjusted the BOQ to the best solution so that each offer goes out at the best price.",
    quotation: "Presales quotations for CCTV systems, adjusted to the best solution at the best price."
  },
  {
    id: "presales-data",
    category: "data",
    title: "Data Presales",
    location: "LC Zone",
    role: "Presales & Quotations",
    subtitle: "Data | Take-off, BOQ, Quotations",
    images: [
      "assets/img/projects/presales-data/1.svg"
    ],
    systems: ["Data", "Quantity Take-off", "BOQ", "Pricing"],
    scope: "Presales for Data systems: quantity take-off, BOQ, and quotations.",
    responsibilities: "Did the quantity take-off, prepared the BOQ and the pricing, and adjusted the BOQ to the best solution so that each offer goes out at the best price.",
    quotation: "Presales quotations for Data systems, adjusted to the best solution at the best price."
  }
];
