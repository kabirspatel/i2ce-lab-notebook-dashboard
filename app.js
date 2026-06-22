const STORAGE_KEY = "i2ce-research-notebook-v5";
const TODAY = "2026-06-19";

const seedState = {
  projects: [
    {
      id: "PRJ-001",
      program: "Resilient Materials",
      title: "Adaptive Coatings Durability Study",
      pi: "Dr. Noor",
      team: "Surface Systems",
      aim: "Aim 1 · Weathering response map",
      workPackage: "WP 1.2 · Aging and microscopy correlation",
      priority: 1,
    },
    {
      id: "PRJ-002",
      program: "Environmental Sensing",
      title: "Distributed Water Quality Monitoring",
      pi: "Dr. Patel",
      team: "Field Analytics",
      aim: "Aim 2 · Cross-site calibration",
      workPackage: "WP 2.1 · Drift and validation workflow",
      priority: 2,
    },
    {
      id: "PRJ-003",
      program: "Computational Methods",
      title: "Multimodal Image Segmentation Benchmark",
      pi: "Dr. Rivera",
      team: "AI Core",
      aim: "Aim 3 · Reproducible inference stack",
      workPackage: "WP 3.3 · Model comparison and traceability",
      priority: 3,
    },
  ],
  labs: [
    {
      id: "LAB-001",
      name: "Materials Characterization Lab",
      shortName: "MCL",
      site: "Research Hall",
      room: "R2 / Bay 5",
      type: "Physical lab",
      access: "Chemical access",
      instruments: ["Environmental chamber", "Optical microscope", "Spectrometer"],
      issue: "Humidity chamber maintenance window on June 24",
    },
    {
      id: "LAB-002",
      name: "Field Instrumentation Bay",
      shortName: "FIB",
      site: "Applied Systems Annex",
      room: "A1 / Bench 2",
      type: "Field / bridge",
      access: "Deployment clearance",
      instruments: ["Calibration tank", "Portable fluorometer", "Embedded logger kit"],
      issue: "Two enclosures awaiting replacement seals",
    },
    {
      id: "LAB-003",
      name: "Computational Studio",
      shortName: "CS",
      site: "Digital Core",
      room: "Cluster C / GPU pool",
      type: "Computational",
      access: "Restricted datasets",
      instruments: ["GPU node", "Workflow runner", "Annotation workstation"],
      issue: "No active issues",
    },
  ],
  notebooks: [
    {
      id: "NB-001",
      projectId: "PRJ-001",
      title: "Coatings durability notebook",
      owner: "Surface Systems",
      color: "#5d8497",
    },
    {
      id: "NB-002",
      projectId: "PRJ-002",
      title: "Water quality fieldbook",
      owner: "Field Analytics",
      color: "#719990",
    },
    {
      id: "NB-003",
      projectId: "PRJ-003",
      title: "Segmentation benchmark log",
      owner: "AI Core",
      color: "#8e86a1",
    },
  ],
  experiments: [
    {
      id: "EXP-001",
      projectId: "PRJ-001",
      labId: "LAB-001",
      title: "UV aging cycle 04",
      owner: "Talia Green",
      group: "Surface Systems",
      mode: "REAL_LAB",
      status: "Accomplished",
      dueDate: "2026-06-18",
      accomplishedDate: "2026-06-18",
      updatedAt: "2026-06-18T16:40:00",
    },
    {
      id: "EXP-002",
      projectId: "PRJ-001",
      labId: "LAB-001",
      title: "Microscopy annotation pass",
      owner: "Marcos Lee",
      group: "Surface Systems",
      mode: "REAL_LAB",
      status: "Raw Data Uploaded",
      dueDate: "2026-06-20",
      accomplishedDate: "",
      updatedAt: "2026-06-19T08:12:00",
    },
    {
      id: "EXP-003",
      projectId: "PRJ-002",
      labId: "LAB-002",
      title: "Reservoir sensor drift comparison",
      owner: "Owen Brooks",
      group: "Field Analytics",
      mode: "BRIDGE",
      status: "Experiment In Progress",
      dueDate: "2026-06-22",
      accomplishedDate: "",
      updatedAt: "2026-06-19T09:15:00",
    },
    {
      id: "EXP-004",
      projectId: "PRJ-002",
      labId: "LAB-002",
      title: "Calibration transfer validation",
      owner: "Iris Chen",
      group: "Field Analytics",
      mode: "BRIDGE",
      status: "Notebook Co-Signature",
      dueDate: "2026-06-19",
      accomplishedDate: "2026-06-19",
      updatedAt: "2026-06-19T07:48:00",
    },
    {
      id: "EXP-005",
      projectId: "PRJ-003",
      labId: "LAB-003",
      title: "Model reproducibility sweep",
      owner: "Sana Ahmed",
      group: "AI Core",
      mode: "IN_SILICO",
      status: "PI Review",
      dueDate: "2026-06-20",
      accomplishedDate: "2026-06-17",
      updatedAt: "2026-06-18T12:18:00",
    },
    {
      id: "EXP-006",
      projectId: "PRJ-003",
      labId: "LAB-003",
      title: "Inference cost audit",
      owner: "Jon Bell",
      group: "AI Core",
      mode: "IN_SILICO",
      status: "Protocol Ready",
      dueDate: "2026-06-24",
      accomplishedDate: "",
      updatedAt: "2026-06-18T10:05:00",
    },
    {
      id: "EXP-007",
      projectId: "PRJ-002",
      labId: "LAB-002",
      title: "North basin sampling route",
      owner: "Mei Torres",
      group: "Field Analytics",
      mode: "GENERAL",
      status: "Pre-Lab Planning",
      dueDate: "2026-06-25",
      accomplishedDate: "",
      updatedAt: "2026-06-18T14:30:00",
    },
  ],
  entries: [
    {
      id: "ENT-001",
      notebookId: "NB-001",
      projectId: "PRJ-001",
      experimentId: "EXP-001",
      mode: "REAL_LAB",
      title: "UV cycle 04 color shift and surface inspection",
      date: "2026-06-18",
      researcher: "Talia Green",
      objective: "Measure coating color shift after the fourth accelerated UV cycle and connect the result to surface microscopy evidence.",
      hypothesis: "Exposure will increase color difference while the reference coating remains inside the acceptance threshold.",
      successCriterion: "Spectral output, microscopy images, and instrument settings are linked with no unresolved QC flags.",
      procedure: "Ran the scheduled weathering cycle using protocol PROT-COAT-07 v3. Recorded chamber temperature and humidity, collected spectral readings at five marked positions, and captured microscopy images using the fixed illumination profile.",
      observations: "Position P4 showed a small edge artifact. The artifact was retained in the raw record and excluded from the mean with justification in the analysis file.",
      results: "Mean color difference increased from 1.8 to 2.4 units. Four of five positions remained inside the predefined acceptance range.",
      conclusion: "Cycle 04 is complete. Continue to cycle 05 and repeat the P4 image with the sample centered before analysis lock.",
      rawData: ["uv-cycle-04-spectra.csv"],
      analysisFiles: ["weathering-summary.ipynb"],
      imageFiles: ["micrograph-cycle-04.png", "chamber-settings.png"],
      confidentiality: "Internal",
      aiUse: "None",
      reviewer: "Dr. Noor",
      ipFlag: false,
      signed: true,
      reviewed: true,
      locked: true,
      status: "Locked",
      version: 1,
      amendmentOf: "",
      manifestId: "MAN-001",
      updatedAt: "2026-06-18T16:40:00",
    },
    {
      id: "ENT-002",
      notebookId: "NB-001",
      projectId: "PRJ-001",
      experimentId: "EXP-002",
      mode: "REAL_LAB",
      title: "Annotation-ready microscopy image set",
      date: "2026-06-19",
      researcher: "Marcos Lee",
      objective: "Create a traceable image set for the aged coating samples using the approved acquisition profile.",
      hypothesis: "Fixed illumination and focus settings will reduce annotation disagreement across sample regions.",
      successCriterion: "All sample regions have a raw image, scale reference, and acquisition metadata.",
      procedure: "Captured sample regions A through D and uploaded original microscope exports. Acquisition notes and the sample map are linked in the notebook.",
      observations: "Region C requires a repeat because the scale reference is partially obscured.",
      results: "Three of four sample regions are ready for annotation.",
      conclusion: "Repeat region C, then start the blinded annotation pass.",
      rawData: ["aged-surface-raw.zip"],
      analysisFiles: [],
      imageFiles: ["surface-set-contact-sheet.png"],
      confidentiality: "Internal",
      aiUse: "None",
      reviewer: "",
      ipFlag: false,
      signed: false,
      reviewed: false,
      locked: false,
      status: "Draft",
      version: 1,
      amendmentOf: "",
      manifestId: "MAN-002",
      updatedAt: "2026-06-19T08:12:00",
    },
    {
      id: "ENT-003",
      notebookId: "NB-002",
      projectId: "PRJ-002",
      experimentId: "EXP-003",
      mode: "BRIDGE",
      title: "Cross-site drift run: reservoir sensors",
      date: "2026-06-19",
      researcher: "Owen Brooks",
      objective: "Compare field sensor drift against the bench calibration curve after the first deployment interval.",
      hypothesis: "Field drift will remain below 3% after temperature correction.",
      successCriterion: "Bench and field time series align within the predefined tolerance at all shared checkpoints.",
      procedure: "Imported logger output, matched timestamps to the calibration tank run, and applied the approved temperature correction coefficients.",
      observations: "One logger restarted at 14:20 and produced a nine-minute gap. No interpolation has been applied to the raw series.",
      results: "Two sensors remain below 3% drift; the third reaches 4.1% at the final checkpoint.",
      conclusion: "Inspect the third enclosure seal and repeat the endpoint measurement before deciding whether to revise the transfer factor.",
      rawData: ["reservoir-loggers-0619.csv"],
      analysisFiles: ["drift-comparison.R"],
      imageFiles: ["site-layout.png"],
      confidentiality: "Restricted",
      aiUse: "Formatting",
      reviewer: "",
      ipFlag: false,
      signed: false,
      reviewed: false,
      locked: false,
      status: "Draft",
      version: 1,
      amendmentOf: "",
      manifestId: "MAN-003",
      updatedAt: "2026-06-19T09:15:00",
    },
    {
      id: "ENT-004",
      notebookId: "NB-002",
      projectId: "PRJ-002",
      experimentId: "EXP-004",
      mode: "BRIDGE",
      title: "Bench-to-field calibration transfer record",
      date: "2026-06-19",
      researcher: "Iris Chen",
      objective: "Connect calibration constants from the bench run to the deployment profile and document the validation evidence.",
      hypothesis: "Transferred constants will preserve the reference response within 2% across the tested range.",
      successCriterion: "The deployment profile, bench data, and validation comparison are linked and reviewer-ready.",
      procedure: "Mapped approved calibration constants to firmware profile 2.8, recorded the profile difference, and ran the three-point validation sequence.",
      observations: "No protocol deviations. The low-range checkpoint was repeated once to confirm stability.",
      results: "All three checkpoints remained within 1.6% of the bench reference.",
      conclusion: "The transfer is supported by the current evidence and can proceed to co-signature before field release.",
      rawData: ["transfer-bench-log.csv"],
      analysisFiles: ["firmware-profile-diff.md"],
      imageFiles: ["validation-sequence.png"],
      confidentiality: "Restricted",
      aiUse: "None",
      reviewer: "Dr. Patel",
      ipFlag: false,
      signed: true,
      reviewed: false,
      locked: false,
      status: "Needs co-signature",
      version: 1,
      amendmentOf: "",
      manifestId: "MAN-004",
      updatedAt: "2026-06-19T07:48:00",
    },
    {
      id: "ENT-005",
      notebookId: "NB-003",
      projectId: "PRJ-003",
      experimentId: "EXP-005",
      mode: "IN_SILICO",
      title: "Reproducibility sweep across the locked evaluation set",
      date: "2026-06-17",
      researcher: "Sana Ahmed",
      objective: "Reproduce the segmentation benchmark using the locked dataset, recorded environment, and fixed random seed.",
      hypothesis: "Metric variance across repeated runs will remain below 0.5 percentage points.",
      successCriterion: "Repository, commit, environment, inputs, parameters, outputs, and figure sources are all traceable.",
      procedure: "Ran workflow release 0.9.4 from commit 7f3c2a1 in container i2ce-seg:0.9.4 with random seed 20260617. Executed three runs per model on the locked evaluation cohort.",
      observations: "The transformer model produced one warning related to image padding; the warning and affected sample IDs are retained in the run log.",
      results: "All aggregate metrics reproduced within 0.3 percentage points. Per-sample variance is highest in the low-contrast subset.",
      conclusion: "The benchmark is reproducible. Add explainability notes for the low-contrast subset before final review.",
      rawData: ["benchmark-metrics.parquet"],
      analysisFiles: ["reproducibility-report.html", "environment.lock"],
      imageFiles: ["variance-heatmap.png"],
      confidentiality: "Restricted",
      aiUse: "Organization",
      reviewer: "Dr. Rivera",
      ipFlag: true,
      signed: true,
      reviewed: false,
      locked: false,
      status: "Needs co-signature",
      version: 1,
      amendmentOf: "",
      manifestId: "MAN-005",
      updatedAt: "2026-06-18T12:18:00",
    },
    {
      id: "ENT-006",
      notebookId: "NB-002",
      projectId: "PRJ-002",
      experimentId: "EXP-007",
      mode: "GENERAL",
      title: "North basin sampling route decision note",
      date: "2026-06-18",
      researcher: "Mei Torres",
      objective: "Document the proposed sampling route, access constraints, and the decision needed before deployment.",
      hypothesis: "A clockwise route will reduce travel time without changing the sampling interval.",
      successCriterion: "All locations, permissions, owners, and fallback access points are recorded.",
      procedure: "Reviewed the site map, current access permissions, and vehicle restrictions with the field team.",
      observations: "Access point N4 is unavailable during the morning window.",
      results: "The clockwise route remains feasible if N4 is visited after 13:00.",
      conclusion: "Confirm the revised N4 access time and publish the route card to the field team.",
      rawData: [],
      analysisFiles: [],
      imageFiles: ["north-basin-route.png"],
      confidentiality: "Internal",
      aiUse: "None",
      reviewer: "",
      ipFlag: false,
      signed: false,
      reviewed: false,
      locked: false,
      status: "Draft",
      version: 1,
      amendmentOf: "",
      manifestId: "MAN-006",
      updatedAt: "2026-06-18T14:30:00",
    },
  ],
  auditEvents: [
    { id: "AUD-001", actor: "System", action: "Created notebook manifest", target: "ENT-006", timestamp: "2026-06-18T14:30:00" },
    { id: "AUD-002", actor: "Talia Green", action: "Signed and locked entry", target: "ENT-001", timestamp: "2026-06-18T16:40:00" },
    { id: "AUD-003", actor: "Sana Ahmed", action: "Submitted entry for PI and IP review", target: "ENT-005", timestamp: "2026-06-18T12:18:00" },
    { id: "AUD-004", actor: "Iris Chen", action: "Submitted entry for co-signature", target: "ENT-004", timestamp: "2026-06-19T07:48:00" },
    { id: "AUD-005", actor: "Marcos Lee", action: "Linked raw microscopy evidence", target: "ENT-002", timestamp: "2026-06-19T08:12:00" },
  ],
};

seedState.projects.push({
  id: "PRJ-004",
  program: "Circular Biopolymers",
  title: "Enzyme-Enabled Blend Mechanical Screening",
  pi: "Dr. Patel",
  team: "Materials Modeling",
  aim: "Aim 1 · Predict and validate mechanical property windows",
  workPackage: "WP 1.1 · ROM screening and coupon validation",
  priority: 2,
});

seedState.labs.push(
  {
    id: "LAB-004",
    name: "Virtual Materials Lab",
    shortName: "VML",
    site: "Digital Core",
    room: "Model workspace / ROM pipeline",
    type: "Virtual lab",
    access: "Project members",
    instruments: ["ROM calculator", "Parameter registry", "Versioned workflow runner"],
    issue: "No active issues",
  },
  {
    id: "LAB-005",
    name: "Mechanical Testing Lab",
    shortName: "MTL",
    site: "Research Hall",
    room: "R1 / Bay 3",
    type: "Physical lab",
    access: "Mechanical testing training",
    instruments: ["Universal testing machine", "DSC", "Density balance"],
    issue: "Coupon conditioning log due before next run",
  },
);

seedState.notebooks.push({
  id: "NB-004",
  projectId: "PRJ-004",
  title: "Blend prediction and validation notebook",
  owner: "Materials Modeling",
  color: "#668b9c",
});

seedState.protocols = [
  { id: "PROT-ROM-01", version: "1.4", mode: "IN_SILICO", category: "Modeling", title: "Rule-of-mixtures mechanical prediction", owner: "Materials Modeling", requiredFields: ["recordKey", "sampleId", "replicateGroup", "virtualInputs", "prediction", "rawData"], steps: ["Confirm composition and component-property sources", "Convert mass fractions to volume fractions", "Calculate Voigt and Reuss property bounds", "Apply the Fox relation in kelvin for Tg", "Record assumptions, uncertainty, and the proposed real-lab test"] },
  { id: "PROT-PROC-01", version: "1.0", mode: "REAL_LAB", category: "Processing", title: "Blend and sample processing record", owner: "Materials Processing", requiredFields: ["recordKey", "sampleId", "replicateGroup", "processVariant", "instrumentSettings", "realConditions", "rawData"], steps: ["Verify material lots and target composition", "! Confirm training, PPE, and equipment clearance", "Record processing method and all temperature zones", "Record residence time, speed, geometry, and cooling", "Label every output with Record ID, Sample ID, and replicate"] },
  { id: "PROT-DSC-01", version: "1.0", mode: "REAL_LAB", category: "Thermal", title: "Three-cycle DSC characterization", owner: "Thermal Analysis", requiredFields: ["recordKey", "sampleId", "replicateGroup", "instrumentSettings", "measuredTg", "measuredTm", "rawData", "analysisFiles"], steps: ["Verify DSC calibration and pan tare", "Record sample mass [mg]", "! Use thermal PPE when handling hot pans", "Run -80 C to 220 C at 10 C/min for three cycles", "Export raw thermogram and calculate Tg, Tm, and transitions"] },
  { id: "PROT-MECH-03", version: "2.1", mode: "REAL_LAB", category: "Mechanical", title: "Tensile test for blend coupons", owner: "Mechanical Testing", requiredFields: ["recordKey", "sampleId", "replicateGroup", "instrumentSettings", "measuredModulus", "measuredTensile", "rawData", "analysisFiles"], steps: ["Condition specimens and record environment", "Verify specimen geometry and replicate identity", "! Confirm machine guards and eye protection", "Run tensile method at the approved crosshead speed", "Export raw force-displacement data and calculate properties"] },
  { id: "PROT-COMP-01", version: "0.9", mode: "REAL_LAB", category: "Composting", title: "Controlled bottle composting study", owner: "Biodegradation Team", requiredFields: ["recordKey", "sampleId", "replicateGroup", "realMaterials", "realConditions", "instrumentSettings", "rawData", "imageFiles"], steps: ["Confirm full-bottle test article and glass containment", "Record soil or aqueous condition, moisture, and microbial source", "! Validate stable location, containment, and gas-monitoring safety", "Record temperature, humidity, gas release, mass, and visual condition", "Capture time-stamped images and document every disturbance"] },
  { id: "PROT-VAL-02", version: "1.2", mode: "BRIDGE", category: "Validation", title: "Prediction-to-measurement validation", owner: "Research Quality", requiredFields: ["recordKey", "linkedVirtualEntryId", "linkedRealEntryId", "sharedVariable", "agreement", "analysisFiles"], steps: ["Link the approved virtual prediction", "Link the corresponding real-lab record", "Compare shared variables using units and acceptance limits", "Document agreement, discrepancy, and model limitations", "Record the decision and next experiment"] },
];
seedState.protocols.forEach((protocol) => {
  protocol.acceptanceCriteria = {
    Modeling: "All assumptions and units recorded; prediction includes quantitative bounds.",
    Processing: "All processing parameters and sample identifiers recorded with no unresolved safety deviation.",
    Thermal: "Three valid cycles; raw thermogram linked; Tg and Tm reported with units.",
    Mechanical: "All approved replicates tested; raw export linked; calculated properties include units.",
    Composting: "Time series, conditions, gas/temperature observations, mass, and images are complete.",
    Validation: "Virtual and real entries linked; comparison and disposition documented.",
  }[protocol.category];
});

const matrixSystems = [
  { key: "MIX-M002", mix: "M002", system: "PLA / TPS", composition: "79.5 / 19.5 wt% + 1 wt% enzyme", density: 1.247, modulusLow: 1470, modulusHigh: 2910, tensileLow: 17.6, tensileHigh: 41.2, tg: 31.8, measuredModulus: 2350, measuredTensile: 38.4, agreement: "Yes" },
  { key: "MIX-M003", mix: "M003", system: "PLA / TPS", composition: "69.5 / 29.5 wt% + 1 wt% enzyme", density: 1.251, modulusLow: 1170, modulusHigh: 2610, tensileLow: 13.8, tensileHigh: 36.7, tg: 19.6, measuredModulus: 2140, measuredTensile: 34.1, agreement: "Yes" },
  { key: "MIX-M004", mix: "M004", system: "PLA / TPS", composition: "59.5 / 39.5 wt% + 1 wt% enzyme", density: 1.255, modulusLow: 960, modulusHigh: 2310, tensileLow: 11.3, tensileHigh: 32.3, tg: 8.1, measuredModulus: null, measuredTensile: null, agreement: "Pending" },
  { key: "MIX-M006", mix: "M006", system: "PLA / PBAT", composition: "79.5 / 19.5 wt% + 1 wt% enzyme", density: 1.239, modulusLow: 320, modulusHigh: 2810, tensileLow: 38.5, tensileHigh: 43.9, tg: 31.2, measuredModulus: null, measuredTensile: null, agreement: "Pending" },
];

matrixSystems.forEach((row, index) => {
  const experimentNumber = 8 + index;
  seedState.experiments.push({
    id: `EXP-${String(experimentNumber).padStart(3, "0")}`,
    projectId: "PRJ-004",
    labId: row.measuredModulus ? "LAB-005" : "LAB-004",
    title: `${row.mix} mechanical prediction and validation`,
    owner: index % 2 ? "Avery Morgan" : "Kabir Patel",
    group: "Materials Modeling",
    mode: row.measuredModulus ? "BRIDGE" : "IN_SILICO",
    status: row.measuredModulus ? "Accomplished" : "Protocol Ready",
    dueDate: `2026-06-${20 + index}`,
    accomplishedDate: row.measuredModulus ? `2026-06-${17 + index}` : "",
    updatedAt: `2026-06-19T${10 + index}:00:00`,
  });

  const base = {
    notebookId: "NB-004",
    projectId: "PRJ-004",
    experimentId: `EXP-${String(experimentNumber).padStart(3, "0")}`,
    recordKey: row.key,
    runNumber: 1,
    tags: ["cluster-2a", "rom-mechanical", row.system.toLowerCase().replaceAll(" / ", "-")],
    sampleSystem: row.system,
    composition: row.composition,
    date: `2026-06-${15 + index}`,
    researcher: index % 2 ? "Avery Morgan" : "Kabir Patel",
    hypothesis: "The measured property will fall inside the model-derived screening window.",
    successCriterion: "Inputs, assumptions, protocol version, outputs, and linked evidence are traceable by Record ID.",
    observations: "Enzyme loading is recorded but excluded from mechanical bounds where a constituent property is unavailable.",
    confidentiality: "Internal",
    aiUse: "None",
    reviewer: row.measuredModulus ? "Dr. Patel" : "",
    ipFlag: false,
    signed: Boolean(row.measuredModulus),
    reviewed: Boolean(row.measuredModulus),
    locked: Boolean(row.measuredModulus),
    status: row.measuredModulus ? "Locked" : "Draft",
    version: 1,
    amendmentOf: "",
    updatedAt: `2026-06-19T${10 + index}:00:00`,
  };
  const virtualId = `ENT-${String(7 + index * 3).padStart(3, "0")}`;
  seedState.entries.push({
    ...base,
    id: virtualId,
    mode: "IN_SILICO",
    title: `${row.mix} ROM mechanical prediction`,
    objective: `Predict density, modulus, tensile, and Tg ranges for ${row.system}.`,
    procedure: "Converted component mass fractions to volume fractions, calculated Voigt upper and Reuss lower bounds, and applied the Fox relation in kelvin for Tg.",
    results: `Density ${row.density} g/cm³; modulus ${row.modulusLow}–${row.modulusHigh} MPa; tensile ${row.tensileLow}–${row.tensileHigh} MPa; Tg ${row.tg} °C.`,
    conclusion: row.measuredModulus ? "Release the prediction to the real-lab protocol and compare measured values." : "Prediction is ready; schedule coupon fabrication and testing.",
    rawData: ["Cluster2A_ROM_Mechanical.xlsx"],
    analysisFiles: ["rom-mechanical-calculation.json"],
    imageFiles: [],
    protocolId: "PROT-ROM-01",
    protocolVersion: "1.4",
    manifestId: `MAN-${String(7 + index * 3).padStart(3, "0")}`,
    modeData: { environment: "Notebook ROM calculator v1.4", codeVersion: "rom-model@1.4", method: "Volume fraction + Voigt/Reuss + Fox", inputs: row.composition, prediction: "Measured properties should fall within the calculated screening bounds.", predicted: { density: row.density, modulusLow: row.modulusLow, modulusHigh: row.modulusHigh, tensileLow: row.tensileLow, tensileHigh: row.tensileHigh, tg: row.tg } },
  });
  if (!row.measuredModulus) return;
  const realId = `ENT-${String(8 + index * 3).padStart(3, "0")}`;
  seedState.entries.push({
    ...base,
    id: realId,
    mode: "REAL_LAB",
    title: `${row.mix} coupon mechanical test`,
    objective: `Measure mechanical properties for the ${row.system} blend using the reusable coupon protocol.`,
    procedure: "Conditioned coupons, verified dimensions, ran tensile replicates on the calibrated universal testing machine, and retained the original machine export.",
    results: `Measured modulus ${row.measuredModulus} MPa and tensile strength ${row.measuredTensile} MPa.`,
    conclusion: "Measurements are ready for comparison with the linked virtual prediction.",
    rawData: [`${row.mix.toLowerCase()}-tensile.csv`],
    analysisFiles: [`${row.mix.toLowerCase()}-mechanical-summary.xlsx`],
    imageFiles: [`${row.mix.toLowerCase()}-coupon-setup.jpg`],
    protocolId: "PROT-MECH-03",
    protocolVersion: "2.1",
    manifestId: `MAN-${String(8 + index * 3).padStart(3, "0")}`,
    modeData: { materials: `${row.system}; ${row.composition}`, instrumentSettings: "UTM; 5 mm/min; calibrated 2026-06-12", safety: "Mechanical testing training; eye protection", conditions: "23 °C; 50% RH; conditioned 48 h", measured: { density: row.density, modulus: row.measuredModulus, tensile: row.measuredTensile, elongation: null, tg: null, tm: null } },
  });
  seedState.entries.push({
    ...base,
    id: `ENT-${String(9 + index * 3).padStart(3, "0")}`,
    mode: "BRIDGE",
    title: `${row.mix} virtual-to-real validation`,
    objective: "Compare the model prediction with the linked real-lab evidence and document the decision.",
    procedure: "Joined both entries by Record ID, compared shared properties using the protocol acceptance rule, and recorded model limitations.",
    results: `Measured modulus and tensile strength are within the predicted screening bounds.`,
    conclusion: "The ROM screen is suitable for composition triage; retain measured data as the decision-grade record.",
    rawData: [`${row.mix.toLowerCase()}-validation.json`],
    analysisFiles: [`${row.mix.toLowerCase()}-comparison.html`],
    imageFiles: [],
    protocolId: "PROT-VAL-02",
    protocolVersion: "1.2",
    manifestId: `MAN-${String(9 + index * 3).padStart(3, "0")}`,
    modeData: { linkedVirtualEntryId: virtualId, linkedRealEntryId: realId, sharedVariable: "Modulus and tensile strength", expectedDirection: "Within bounds", observedDirection: "Within bounds", agreement: row.agreement, notes: "Both measured endpoints fall inside the screening range. Constituent interaction and enzyme effects remain outside the simple ROM model." },
  });
});

seedState.tasks = [
  { id: "TSK-001", projectId: "PRJ-004", experimentId: "EXP-008", protocolId: "PROT-ROM-01", title: "Complete M002 virtual property model", owner: "Kabir Patel", startDate: "2026-06-15", dueDate: "2026-06-17", status: "Complete", progress: 100, notes: "Release prediction to coupon testing." },
  { id: "TSK-002", projectId: "PRJ-004", experimentId: "EXP-009", protocolId: "PROT-ROM-01", title: "Complete M003 virtual property model", owner: "Avery Morgan", startDate: "2026-06-16", dueDate: "2026-06-18", status: "Complete", progress: 100, notes: "Model and assumptions locked." },
  { id: "TSK-003", projectId: "PRJ-004", experimentId: "EXP-010", protocolId: "PROT-DSC-01", title: "Run four-sample DSC series", owner: "Mason Hardwick", startDate: "2026-06-19", dueDate: "2026-06-22", status: "In progress", progress: 35, notes: "Three cycles, -80 C to 220 C, 10 C/min." },
  { id: "TSK-004", projectId: "PRJ-004", experimentId: "EXP-010", protocolId: "PROT-PROC-01", title: "Document 3D-print processing window", owner: "Joseph Romanos", startDate: "2026-06-19", dueDate: "2026-06-23", status: "In progress", progress: 20, notes: "Mark as placeholder for injection molding." },
  { id: "TSK-005", projectId: "PRJ-004", experimentId: "EXP-011", protocolId: "PROT-COMP-01", title: "Finalize composting setup and sensors", owner: "Elisabeth", startDate: "2026-06-18", dueDate: "2026-06-22", status: "Blocked", progress: 15, notes: "Needs containment dimensions and gas sensor confirmation." },
  { id: "TSK-006", projectId: "PRJ-004", experimentId: "EXP-011", protocolId: "PROT-COMP-01", title: "Start bottle composting runs", owner: "Samil", startDate: "2026-06-23", dueDate: "2026-07-13", status: "Not started", progress: 0, notes: "Thirteen controlled test beds planned." },
  { id: "TSK-007", projectId: "PRJ-004", experimentId: "EXP-010", protocolId: "PROT-MECH-03", title: "Test tensile coupon replicates", owner: "Mason Hardwick", startDate: "2026-06-23", dueDate: "2026-06-27", status: "Not started", progress: 0, notes: "Create E1, E2, and E3 records." },
  { id: "TSK-008", projectId: "PRJ-004", experimentId: "EXP-008", protocolId: "PROT-VAL-02", title: "Validate M002 virtual-to-real twin", owner: "Kabir Patel", startDate: "2026-06-18", dueDate: "2026-06-19", status: "Complete", progress: 100, notes: "Bridge record locked." },
  { id: "TSK-009", projectId: "PRJ-001", experimentId: "EXP-002", protocolId: "", title: "Repeat microscopy region C", owner: "Marcos Lee", startDate: "2026-06-19", dueDate: "2026-06-20", status: "In progress", progress: 60, notes: "Scale reference must be visible." },
  { id: "TSK-010", projectId: "PRJ-002", experimentId: "EXP-003", protocolId: "", title: "Inspect field sensor enclosure", owner: "Owen Brooks", startDate: "2026-06-19", dueDate: "2026-06-22", status: "In progress", progress: 45, notes: "Investigate endpoint drift." },
];

const characterizationCategories = ["Modeling", "Processing", "Thermal", "Mechanical", "Composting", "Validation"];

const pageTitles = {
  intro: "Introduction",
  home: "Home",
  notebooks: "Notebooks",
  editor: "Notebook entry",
  roadmap: "Experiment roadmap",
  matrix: "Experiment matrix",
  protocols: "Protocols",
  labs: "Labs and workspaces",
  people: "People and groups",
  governance: "Data, review, and security",
};

let state = loadState();
let activeView = "intro";
let selectedNotebookId = "all";
let selectedEntryId = state.entries[0]?.id || "";
let amendmentSourceId = "";
let selectedMatrixRecordKey = "MIX-M002";
let toastTimer;

document.addEventListener("DOMContentLoaded", () => {
  wireNavigation();
  wireNotebookWorkspace();
  wireEditor();
  wireFilters();
  wireOperations();
  renderAll();
  prepareBlankEditor();
});

function loadState() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = structuredClone(seedState);
    seeded.entries.forEach(normalizeEntry);
    return seeded;
  }
  try {
    const parsed = JSON.parse(raw);
    parsed.protocols ||= structuredClone(seedState.protocols);
    parsed.tasks ||= structuredClone(seedState.tasks);
    parsed.entries.forEach(normalizeEntry);
    return parsed;
  } catch {
    return structuredClone(seedState);
  }
}

function persistState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function wireNavigation() {
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.viewTarget;
      if (target === "editor") prepareBlankEditor();
      switchView(target);
    });
  });

  document.addEventListener("click", (event) => {
    const viewLink = event.target.closest("[data-view-link]");
    if (viewLink) switchView(viewLink.dataset.viewLink);

    const openEditorButton = event.target.closest("[data-open-editor]");
    if (openEditorButton) openEditor();
  });

  document.getElementById("globalSearch").addEventListener("input", () => {
    renderNotebookWorkspace();
  });

  document.getElementById("globalSearch").addEventListener("keydown", (event) => {
    if (event.key === "Enter") switchView("notebooks");
  });
}

function switchView(viewName) {
  activeView = viewName;
  document.querySelectorAll("[data-view]").forEach((view) => {
    const isActive = view.dataset.view === viewName;
    view.hidden = !isActive;
    view.classList.toggle("is-active", isActive);
  });
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    const isActive = button.dataset.viewTarget === viewName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
  document.getElementById("pageTitle").textContent = pageTitles[viewName] || "Research Notebook";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function wireNotebookWorkspace() {
  document.querySelector("[data-notebook-id='all']").addEventListener("click", () => selectNotebook("all"));

  document.getElementById("notebookLibraryList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-notebook-id]");
    if (button) selectNotebook(button.dataset.notebookId);
  });

  document.getElementById("entryIndexList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-entry-id]");
    if (!button) return;
    selectedEntryId = button.dataset.entryId;
    renderNotebookWorkspace();
    renderGovernance();
  });

  document.getElementById("entryReader").addEventListener("click", (event) => {
    const action = event.target.closest("[data-reader-action]");
    if (!action) return;
    if (action.dataset.readerAction === "edit") openEditor(action.dataset.entryId);
    if (action.dataset.readerAction === "amend") openEditor(action.dataset.entryId, true);
    if (action.dataset.readerAction === "review") coSignEntry(action.dataset.entryId);
  });
}

function selectNotebook(notebookId) {
  selectedNotebookId = notebookId;
  const entries = getVisibleEntries();
  selectedEntryId = entries[0]?.id || "";
  renderNotebookWorkspace();
  renderGovernance();
}

function wireEditor() {
  const form = document.getElementById("entryEditorForm");
  form.addEventListener("submit", handleEntrySubmit);
  form.addEventListener("input", () => {
    setEditorSaveState("Unsaved changes", true);
    updateEntryCompleteness();
  });
  form.addEventListener("change", updateEntryCompleteness);

  document.getElementById("editorMode").addEventListener("change", (event) => {
    updateModePanels(event.target.value);
    populateProtocolSelect(event.target.value);
    renderProtocolExecution();
  });

  document.getElementById("editorProtocol").addEventListener("change", (event) => {
    const protocol = state.protocols.find((row) => row.id === event.target.value);
    setField("editorProtocolVersion", protocol?.version || "");
    renderProtocolExecution();
  });

  document.getElementById("editorNotebook").addEventListener("change", (event) => {
    const notebook = getNotebook(event.target.value);
    if (!notebook) return;
    document.getElementById("editorProject").value = notebook.projectId;
    populateExperimentSelect(notebook.projectId);
    populateLinkedEntrySelects(notebook.projectId);
  });

  document.getElementById("editorProject").addEventListener("change", (event) => {
    populateNotebookSelect(event.target.value);
    populateExperimentSelect(event.target.value);
    populateLinkedEntrySelects(event.target.value);
  });

  document.getElementById("cancelEdit").addEventListener("click", () => {
    switchView("notebooks");
    renderNotebookWorkspace();
  });
}

function wireFilters() {
  ["entryStatusFilter", "entrySort"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderNotebookWorkspace);
  });
  document.getElementById("roadmapProjectFilter").addEventListener("change", renderRoadmap);
  document.getElementById("roadmapSort").addEventListener("change", renderRoadmap);
  document.getElementById("matrixProjectFilter").addEventListener("change", renderMatrix);
  document.getElementById("matrixStatusFilter").addEventListener("change", renderMatrix);
  document.getElementById("experimentMatrixTable").addEventListener("click", (event) => {
    const promote = event.target.closest("[data-promote-record]");
    if (promote) { promoteVirtualTwin(promote.dataset.promoteRecord); return; }
    const row = event.target.closest("[data-record-key]");
    if (!row) return;
    selectedMatrixRecordKey = row.dataset.recordKey;
    renderMatrix();
  });

  document.getElementById("reviewQueue").addEventListener("click", (event) => {
    const button = event.target.closest("[data-review-action]");
    if (!button) return;
    if (button.dataset.reviewAction === "co-sign") coSignEntry(button.dataset.entryId);
    if (button.dataset.reviewAction === "open") {
      selectedEntryId = button.dataset.entryId;
      selectedNotebookId = getEntry(selectedEntryId)?.notebookId || "all";
      switchView("notebooks");
      renderNotebookWorkspace();
    }
  });
}

function wireOperations() {
  const taskForm = document.getElementById("taskForm");
  document.getElementById("toggleTaskForm").addEventListener("click", () => {
    taskForm.hidden = !taskForm.hidden;
    if (!taskForm.hidden) {
      taskForm.elements.startDate.value = TODAY;
      taskForm.elements.dueDate.value = TODAY;
    }
  });
  document.getElementById("cancelTask").addEventListener("click", () => { taskForm.hidden = true; });
  taskForm.addEventListener("submit", handleTaskSubmit);
  ["ganttProjectFilter", "ganttOwnerFilter", "ganttStatusFilter"].forEach((id) => document.getElementById(id).addEventListener("change", renderHome));
  document.getElementById("todayButton").addEventListener("click", () => { document.getElementById("ganttStatusFilter").value = "all"; renderHome(); });
  document.getElementById("ganttChart").addEventListener("click", handleTaskAction);
  document.getElementById("todayAssignments").addEventListener("click", handleTaskAction);

  const protocolForm = document.getElementById("protocolForm");
  document.getElementById("toggleProtocolForm").addEventListener("click", () => { protocolForm.hidden = !protocolForm.hidden; });
  document.getElementById("cancelProtocol").addEventListener("click", () => { protocolForm.hidden = true; });
  protocolForm.addEventListener("submit", handleProtocolSubmit);
  document.getElementById("protocolAdminList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-protocol-action]");
    if (!button) return;
    if (button.dataset.protocolAction === "archive") {
      const protocol = state.protocols.find((row) => row.id === button.dataset.protocolId);
      protocol.archived = !protocol.archived;
      persistState();
      renderProtocols();
    }
  });
  document.getElementById("exportJson").addEventListener("click", exportResearchPackage);
  document.getElementById("exportCsv").addEventListener("click", exportMatrixCsv);
}

function renderAll() {
  renderHome();
  renderNotebookWorkspace();
  renderRoadmap();
  renderMatrix();
  renderProtocols();
  renderLabs();
  renderPeople();
  renderGovernance();
  renderNavigationCount();
}

function renderNavigationCount() {
  const count = state.entries.filter((entry) => entry.status !== "Locked" || entry.ipFlag).length;
  document.getElementById("reviewNavCount").textContent = count;
}

function renderHomeLegacy() {
  const inProgress = state.experiments.filter((row) => row.status === "Experiment In Progress").length;
  const accomplished = state.experiments.filter((row) => row.status === "Accomplished").length;
  const needsReview = state.entries.filter((row) => row.status === "Needs co-signature" || row.ipFlag).length;
  const kpis = [
    ["Active projects", state.projects.length, "Across three research modes", false],
    ["Open entries", state.entries.filter((row) => !row.locked).length, "Drafts and review-stage records", false],
    ["In progress", inProgress, "Experiments currently running", false],
    ["Needs review", needsReview, "Co-signature or IP action", needsReview > 0],
    ["Accomplished", accomplished, "Evidence-complete experiments", false],
  ];

  document.getElementById("homeKpis").innerHTML = kpis
    .map(([label, value, note, warning]) => `
      <article class="kpi-card${warning ? " is-warning" : ""}">
        <p class="kpi-label">${escapeHtml(label)}</p>
        <p class="kpi-value">${value}</p>
        <p class="kpi-note">${escapeHtml(note)}</p>
      </article>
    `)
    .join("");

  const sort = document.getElementById("homeSort")?.value || "accomplished";
  const experiments = [...state.experiments].sort((a, b) => compareExperiments(a, b, sort));
  document.getElementById("myWorkList").innerHTML = experiments.slice(0, 6).map((row) => {
    const project = getProject(row.projectId);
    const lab = getLab(row.labId);
    const date = row.accomplishedDate || row.dueDate;
    return `
      <div class="work-row">
        <div class="work-main">
          <strong>${escapeHtml(row.title)}</strong>
          <span>${escapeHtml(project.title)} · ${escapeHtml(row.owner)} · ${escapeHtml(lab.shortName)}</span>
        </div>
        <span class="status-chip ${statusClass(row.status)}">${escapeHtml(row.status)}</span>
        <div class="work-date"><strong>${formatShortDate(date)}</strong><span>${row.accomplishedDate ? "Accomplished" : "Due"}</span></div>
      </div>
    `;
  }).join("");

  const attentionRows = [
    ["Co-signatures", state.entries.filter((row) => row.status === "Needs co-signature").length, "Signed entries awaiting a witness or reviewer"],
    ["Missing analysis", state.entries.filter((row) => row.rawData.length && !row.analysisFiles.length).length, "Raw evidence exists without linked analysis"],
    ["IP review", state.entries.filter((row) => row.ipFlag && !row.reviewed).length, "Records held from downstream disclosure"],
    ["Overdue", state.experiments.filter(isOverdue).length, "Experiment milestones past their due date"],
  ];
  document.getElementById("attentionList").innerHTML = attentionRows.map(([label, count, copy]) => `
    <div class="attention-row">
      <span class="attention-icon">${count}</span>
      <div class="attention-main"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(copy)}</span></div>
    </div>
  `).join("");

  const groups = unique(state.experiments.map((row) => row.group));
  document.getElementById("groupProgress").innerHTML = groups.map((group) => {
    const rows = state.experiments.filter((row) => row.group === group);
    const complete = rows.filter((row) => row.status === "Accomplished").length;
    const percent = Math.round((complete / Math.max(rows.length, 1)) * 100);
    return `
      <div class="bar-row">
        <div class="bar-label"><strong>${escapeHtml(group)}</strong><span>${complete} of ${rows.length} accomplished</span></div>
        <div class="bar-track"><span class="bar-fill" style="width:${percent}%"></span></div>
        <span class="bar-value">${percent}%</span>
      </div>
    `;
  }).join("");

  document.getElementById("homeLabs").innerHTML = state.labs.map((lab) => {
    const rows = state.experiments.filter((row) => row.labId === lab.id);
    return `
      <div class="location-row">
        <span class="location-badge">${escapeHtml(lab.shortName)}</span>
        <div class="location-main"><strong>${escapeHtml(lab.name)}</strong><span>${rows.filter((row) => row.status !== "Accomplished").length} active · ${escapeHtml(lab.room)}</span></div>
      </div>
    `;
  }).join("");
}

function renderHome() {
  populateSelect(document.getElementById("taskProject"), state.projects.map((project) => ({ value: project.id, label: project.title })), document.getElementById("taskProject").value || state.projects[0]?.id);
  const projectFilter = document.getElementById("ganttProjectFilter");
  const ownerFilter = document.getElementById("ganttOwnerFilter");
  const selectedProject = projectFilter.value || "all";
  const selectedOwner = ownerFilter.value || "all";
  populateSelect(projectFilter, [{ value: "all", label: "All projects" }, ...state.projects.map((project) => ({ value: project.id, label: project.title }))], selectedProject);
  populateSelect(ownerFilter, [{ value: "all", label: "All owners" }, ...unique(state.tasks.map((task) => task.owner)).map((owner) => ({ value: owner, label: owner }))], selectedOwner);
  const selectedStatus = document.getElementById("ganttStatusFilter").value || "all";
  const tasks = state.tasks
    .filter((task) => selectedProject === "all" || task.projectId === selectedProject)
    .filter((task) => selectedOwner === "all" || task.owner === selectedOwner)
    .filter((task) => selectedStatus === "all" || task.status === selectedStatus)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const dates = ganttDates(tasks);
  const dateColumns = `280px 150px 112px repeat(${dates.length}, minmax(36px, 1fr)) 118px`;
  document.getElementById("ganttSummary").innerHTML = `<span><strong>${tasks.filter((task) => task.status !== "Complete").length}</strong> open</span><span><strong>${tasks.filter((task) => task.status === "Blocked").length}</strong> blocked</span><span><strong>${tasks.filter((task) => task.status === "Complete").length}</strong> complete</span>`;
  const header = `<div class="gantt-row gantt-header" style="grid-template-columns:${dateColumns}"><div>Task</div><div>Owner</div><div>Status</div>${dates.map((date) => `<div class="gantt-day${date === TODAY ? " is-today" : ""}"><strong>${new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { weekday: "short" })}</strong><span>${new Date(`${date}T12:00:00`).getDate()}</span></div>`).join("")}<div>Action</div></div>`;
  const rows = tasks.map((task) => {
    const project = getProject(task.projectId);
    return `<div class="gantt-row" style="grid-template-columns:${dateColumns}">
      <div class="gantt-task"><strong>${escapeHtml(task.title)}</strong><span>${escapeHtml(project.title)}${task.protocolId ? ` · ${escapeHtml(task.protocolId)}` : ""}</span></div>
      <div class="gantt-owner">${initials(task.owner)}<span>${escapeHtml(task.owner)}</span></div>
      <div><button class="task-status task-${slugify(task.status)}" type="button" data-task-action="advance" data-task-id="${task.id}">${escapeHtml(task.status)}</button></div>
      ${dates.map((date) => `<div class="gantt-cell${date === TODAY ? " is-today" : ""}">${date >= task.startDate && date <= task.dueDate ? `<span class="gantt-bar task-${slugify(task.status)}" title="${escapeHtml(task.title)}"></span>` : ""}</div>`).join("")}
      <div>${task.experimentId ? `<button class="text-action" type="button" data-task-action="start" data-task-id="${task.id}">${task.status === "Complete" ? "Open record" : "Start notebook"}</button>` : ""}</div>
    </div>`;
  }).join("");
  document.getElementById("ganttChart").innerHTML = header + (rows || `<div class="empty-state"><div><strong>No tasks match these filters</strong><span>Change a filter or add a task.</span></div></div>`);

  const todayTasks = state.tasks.filter((task) => task.startDate <= TODAY && task.dueDate >= TODAY && task.status !== "Complete");
  document.getElementById("todayAssignments").innerHTML = todayTasks.length ? todayTasks.map((task) => `<div class="assignment-row"><span class="assignment-date">${formatShortDate(task.dueDate)}</span><div><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.owner)} · ${escapeHtml(getProject(task.projectId).title)}</small></div><button class="secondary-action" type="button" data-task-action="start" data-task-id="${task.id}">Open</button></div>`).join("") : `<p class="empty-copy">No active assignments today.</p>`;
  document.getElementById("upcomingMilestones").innerHTML = state.tasks.filter((task) => task.status !== "Complete").sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5).map((task) => `<div class="milestone-row"><span>${formatShortDate(task.dueDate)}</span><div><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.owner)}</small></div><i class="milestone-dot task-${slugify(task.status)}"></i></div>`).join("");
}

function ganttDates(tasks) {
  const starts = tasks.map((task) => task.startDate).filter(Boolean);
  const ends = tasks.map((task) => task.dueDate).filter(Boolean);
  const first = new Date(`${starts.sort()[0] || TODAY}T12:00:00`);
  const last = new Date(`${ends.sort().at(-1) || TODAY}T12:00:00`);
  const maxLast = new Date(first); maxLast.setDate(first.getDate() + 20);
  if (last > maxLast) last.setTime(maxLast.getTime());
  const dates = [];
  for (const cursor = new Date(first); cursor <= last; cursor.setDate(cursor.getDate() + 1)) dates.push(cursor.toISOString().slice(0, 10));
  return dates;
}

function handleTaskSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  state.tasks.push({ id: nextId("TSK", state.tasks), projectId: form.get("projectId"), experimentId: "", protocolId: "", title: form.get("title").trim(), owner: form.get("owner").trim(), startDate: form.get("startDate"), dueDate: form.get("dueDate"), status: form.get("status"), progress: form.get("status") === "Complete" ? 100 : 0, notes: form.get("notes").trim() });
  pushAudit("Kabir Patel", "Created project task", state.tasks.at(-1).id);
  persistState();
  event.currentTarget.reset();
  event.currentTarget.hidden = true;
  renderHome();
  showToast("Task added to the research schedule.");
}

function handleTaskAction(event) {
  const button = event.target.closest("[data-task-action]");
  if (!button) return;
  const task = state.tasks.find((row) => row.id === button.dataset.taskId);
  if (!task) return;
  if (button.dataset.taskAction === "advance") {
    const statuses = ["Not started", "In progress", "Blocked", "Complete"];
    task.status = statuses[(statuses.indexOf(task.status) + 1) % statuses.length];
    task.progress = { "Not started": 0, "In progress": 50, Blocked: 25, Complete: 100 }[task.status];
    persistState();
    renderHome();
    return;
  }
  const existing = state.entries.find((entry) => entry.experimentId === task.experimentId && (!task.protocolId || entry.protocolId === task.protocolId));
  if (existing) openEditor(existing.id);
  else openEditorForTask(task);
}

function openEditorForTask(task) {
  prepareBlankEditor();
  const experiment = getExperiment(task.experimentId);
  const protocol = state.protocols.find((row) => row.id === task.protocolId);
  if (!experiment) return;
  populateEditorSelects({ projectId: task.projectId, experimentId: task.experimentId, notebookId: state.notebooks.find((row) => row.projectId === task.projectId)?.id, mode: protocol?.mode || experiment.mode, protocolId: protocol?.id });
  setField("editorProject", task.projectId);
  setField("editorNotebook", state.notebooks.find((row) => row.projectId === task.projectId)?.id);
  setField("editorExperiment", task.experimentId);
  setField("editorMode", protocol?.mode || experiment.mode);
  setField("editorResearcher", task.owner);
  setField("editorEntryTitle", task.title);
  setField("editorObjective", task.notes);
  populateProtocolSelect(protocol?.mode || experiment.mode, protocol?.id);
  updateModePanels(protocol?.mode || experiment.mode);
  renderProtocolExecution();
  switchView("editor");
}

function handleProtocolSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const id = form.get("id").trim().toUpperCase();
  const existing = state.protocols.find((row) => row.id === id);
  const protocol = { id, title: form.get("title").trim(), version: form.get("version").trim(), mode: form.get("mode"), category: form.get("category"), owner: form.get("owner").trim(), requiredFields: splitList(form.get("requiredFields")), acceptanceCriteria: form.get("acceptanceCriteria").trim(), steps: String(form.get("steps")).split("\n").map((step) => step.trim()).filter(Boolean), archived: false };
  if (existing) Object.assign(existing, protocol); else state.protocols.push(protocol);
  pushAudit("Kabir Patel", existing ? "Updated protocol" : "Created protocol", id);
  persistState();
  event.currentTarget.reset();
  event.currentTarget.hidden = true;
  renderProtocols();
  showToast(`${id} saved.`);
}

function renderProtocols() {
  const target = document.getElementById("protocolAdminList");
  target.innerHTML = state.protocols.map((protocol) => `<article class="panel protocol-admin-card${protocol.archived ? " is-archived" : ""}"><div class="protocol-card-heading"><div><span class="mode-chip">${modeLabel(protocol.mode)}</span><span class="status-chip">${escapeHtml(protocol.category || "General")}</span></div><button class="text-action" type="button" data-protocol-action="archive" data-protocol-id="${protocol.id}">${protocol.archived ? "Restore" : "Archive"}</button></div><h3>${escapeHtml(protocol.id)} · ${escapeHtml(protocol.title)}</h3><p>Version ${escapeHtml(protocol.version)} · ${escapeHtml(protocol.owner)}</p><ol>${protocol.steps.map((step) => `<li class="${step.startsWith("!") ? "protocol-warning" : ""}">${escapeHtml(step.replace(/^!\s*/, ""))}</li>`).join("")}</ol>${protocol.acceptanceCriteria ? `<div class="acceptance-rule"><strong>Acceptance</strong><span>${escapeHtml(protocol.acceptanceCriteria)}</span></div>` : ""}<small>Required: ${escapeHtml(protocol.requiredFields.map(humanize).join(" · "))}</small></article>`).join("");
}

function exportResearchPackage() {
  downloadFile(`i2ce-research-package-${TODAY}.json`, JSON.stringify({ schema: "i2ce-research-memory/v1", exportedAt: new Date().toISOString(), projects: state.projects, tasks: state.tasks, protocols: state.protocols, entries: state.entries.map(buildManifest), auditEvents: state.auditEvents }, null, 2), "application/json");
}

function exportMatrixCsv() {
  const rows = [["record_id", "system", "composition", "virtual_runs", "real_runs", "bridge_runs", "validation"], ...buildMatrixRecords().map((record) => [record.recordKey, record.sampleSystem, record.composition, record.counts.IN_SILICO, record.counts.REAL_LAB, record.counts.BRIDGE, record.validation])];
  downloadFile(`i2ce-matrix-${TODAY}.csv`, rows.map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\n"), "text/csv");
}

function downloadFile(filename, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const link = document.createElement("a");
  link.href = url; link.download = filename; link.click();
  URL.revokeObjectURL(url);
}

function renderNotebookWorkspace() {
  const query = (document.getElementById("globalSearch")?.value || "").trim().toLowerCase();
  document.getElementById("notebookCount").textContent = state.notebooks.length;
  document.getElementById("allEntryCount").textContent = `${state.entries.length} entries`;
  document.querySelector("[data-notebook-id='all']").classList.toggle("is-active", selectedNotebookId === "all");

  document.getElementById("notebookLibraryList").innerHTML = state.notebooks.map((notebook) => {
    const project = getProject(notebook.projectId);
    const count = state.entries.filter((entry) => entry.notebookId === notebook.id).length;
    return `
      <button class="library-item${selectedNotebookId === notebook.id ? " is-active" : ""}" type="button" data-notebook-id="${notebook.id}">
        <span class="notebook-swatch" style="--swatch:${notebook.color}"></span>
        <span><strong>${escapeHtml(notebook.title)}</strong><small>${count} entries · ${escapeHtml(project.program)}</small></span>
      </button>
    `;
  }).join("");

  const selectedNotebook = getNotebook(selectedNotebookId);
  document.getElementById("entryIndexTitle").textContent = selectedNotebook?.title || "All entries";

  const entries = getVisibleEntries().filter((entry) => {
    if (!query) return true;
    const experiment = getExperiment(entry.experimentId);
    const project = getProject(entry.projectId);
    return [entry.title, entry.objective, entry.researcher, entry.conclusion, experiment?.title, project?.title]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  if (!entries.some((entry) => entry.id === selectedEntryId)) selectedEntryId = entries[0]?.id || "";

  document.getElementById("entryIndexList").innerHTML = entries.length ? entries.map((entry) => {
    const experiment = getExperiment(entry.experimentId);
    const lab = getLab(experiment.labId);
    return `
      <button class="entry-item${entry.id === selectedEntryId ? " is-active" : ""}" type="button" data-entry-id="${entry.id}">
        <div class="entry-item-top"><span class="mode-chip">${modeLabel(entry.mode)}</span><span class="status-chip ${statusClass(entry.status)}">${escapeHtml(entry.status)}</span></div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.objective)}</p>
        <div class="entry-item-meta"><span>${escapeHtml(entry.researcher)}</span><span>${escapeHtml(lab.shortName)} · ${formatShortDate(entry.date)}</span></div>
      </button>
    `;
  }).join("") : `<div class="empty-state"><div><strong>No entries match this view</strong><span>Try another notebook, status, or search term.</span></div></div>`;

  renderEntryReader();
}

function getVisibleEntries() {
  const status = document.getElementById("entryStatusFilter")?.value || "all";
  const sort = document.getElementById("entrySort")?.value || "updated";
  return state.entries
    .filter((entry) => selectedNotebookId === "all" || entry.notebookId === selectedNotebookId)
    .filter((entry) => status === "all" || entry.status === status)
    .sort((a, b) => compareEntries(a, b, sort));
}

function renderEntryReader() {
  const reader = document.getElementById("entryReader");
  const entry = getEntry(selectedEntryId);
  if (!entry) {
    reader.innerHTML = `<div class="empty-state"><div><strong>Select a notebook page</strong><span>The full scientific record will appear here.</span></div></div>`;
    return;
  }
  const project = getProject(entry.projectId);
  const experiment = getExperiment(entry.experimentId);
  const lab = getLab(experiment.labId);
  const files = [
    ...entry.rawData.map((file) => ["Raw", file]),
    ...entry.analysisFiles.map((file) => ["Analysis", file]),
    ...entry.imageFiles.map((file) => ["Image", file]),
  ];
  const action = entry.locked
    ? `<button class="secondary-action" type="button" data-reader-action="amend" data-entry-id="${entry.id}">Create amendment</button>`
    : `<button class="secondary-action" type="button" data-reader-action="edit" data-entry-id="${entry.id}">Edit entry</button>`;
  const reviewAction = entry.signed && !entry.reviewed
    ? `<button class="primary-action" type="button" data-reader-action="review" data-entry-id="${entry.id}">Co-sign &amp; lock</button>`
    : "";

  reader.innerHTML = `
    <header class="reader-header">
      <div><p class="eyebrow">${escapeHtml(entry.id)} · Entry v${entry.version} · Run ${entry.runNumber}</p><h2>${escapeHtml(entry.title)}</h2></div>
      <div class="reader-actions">${action}${reviewAction}</div>
    </header>
    <div class="reader-meta">
      <span>${formatLongDate(entry.date)}</span><span>${escapeHtml(entry.researcher)}</span><span>${escapeHtml(project.title)}</span><span>${escapeHtml(lab.name)}</span><span class="mode-chip">${modeLabel(entry.mode)}</span><span class="status-chip ${statusClass(entry.status)}">${escapeHtml(entry.status)}</span>
    </div>
    <section class="reader-section"><h3>Common record context</h3><div class="evidence-list"><span class="evidence-chip">Record: ${escapeHtml(entry.recordKey || "Not assigned")}</span><span class="evidence-chip">Sample: ${escapeHtml(entry.sampleId || "Not assigned")}</span><span class="evidence-chip">Replicate: ${escapeHtml(entry.replicateGroup || "Not assigned")}</span><span class="evidence-chip">Protocol: ${escapeHtml(entry.protocolId || "Not assigned")} ${escapeHtml(entry.protocolVersion || "")}</span><span class="evidence-chip">Process: ${escapeHtml(entry.processVariant || "Not recorded")}</span><span class="evidence-chip">System: ${escapeHtml(entry.sampleSystem || "Not recorded")}</span>${entry.tags.map((tag) => `<span class="evidence-chip">#${escapeHtml(tag)}</span>`).join("")}</div>${entry.composition ? `<p>${escapeHtml(entry.composition)}</p>` : ""}</section>
    ${entry.protocolId ? `<section class="reader-section"><h3>Protocol execution</h3><div class="reader-protocol-steps">${(state.protocols.find((row) => row.id === entry.protocolId)?.steps || []).map((step, index) => `<span class="${entry.protocolSteps[index] ? "is-complete" : ""}">${entry.protocolSteps[index] ? "✓" : "○"} ${escapeHtml(step.replace(/^!\s*/, ""))}</span>`).join("")}</div></section>` : ""}
    <section class="reader-section"><h3>Objective</h3><p>${escapeHtml(entry.objective)}</p></section>
    <section class="reader-section"><h3>Hypothesis / expectation</h3><p>${escapeHtml(entry.hypothesis || "Not recorded")}</p></section>
    <section class="reader-section"><h3>Procedure, setup, or commands</h3><p>${escapeHtml(entry.procedure)}</p></section>
    ${renderModeDetails(entry)}
    <section class="reader-section"><h3>Observations and deviations</h3><p>${escapeHtml(entry.observations || "No deviations recorded")}</p></section>
    <section class="reader-section"><h3>Results and analysis</h3><p>${escapeHtml(entry.results || "Analysis pending")}</p></section>
    <section class="reader-section"><h3>Conclusion and next action</h3><p>${escapeHtml(entry.conclusion)}</p></section>
    <section class="reader-section"><h3>Evidence</h3><div class="evidence-list">${files.length ? files.map(([kind, file]) => `<span class="evidence-chip">${kind} · ${escapeHtml(file)}</span>`).join("") : `<span class="status-chip status-warning">No source files linked</span>`}</div></section>
    <section class="reader-section"><h3>Governance and signatures</h3><div class="evidence-list"><span class="evidence-chip">${escapeHtml(entry.confidentiality)}</span><span class="evidence-chip">AI: ${escapeHtml(entry.aiUse)}</span>${entry.ipFlag ? `<span class="status-chip status-danger">IP review hold</span>` : ""}<span class="evidence-chip">Reviewer: ${escapeHtml(entry.reviewer || "Unassigned")}</span></div><div class="signature-grid"><span><small>Researcher signature</small><strong>${escapeHtml(entry.researcherSignature?.actor || "Pending")}</strong><time>${entry.researcherSignature ? formatDateTime(entry.researcherSignature.timestamp) : ""}</time></span><span><small>Supervisor signature</small><strong>${escapeHtml(entry.reviewerSignature?.actor || "Pending")}</strong><time>${entry.reviewerSignature ? formatDateTime(entry.reviewerSignature.timestamp) : ""}</time></span></div></section>
    ${entry.amendmentOf ? `<div class="amendment-callout"><strong>Amendment:</strong> This record preserves a correction to ${escapeHtml(entry.amendmentOf)}; the original remains unchanged.</div>` : ""}
    ${entry.locked ? `<div class="locked-callout"><strong>Locked record:</strong> This signed, co-reviewed entry is append-only. Corrections create a linked amendment.</div>` : ""}
  `;
}

function prepareBlankEditor() {
  const form = document.getElementById("entryEditorForm");
  form.reset();
  amendmentSourceId = "";
  document.getElementById("editingEntryId").value = "";
  document.getElementById("editorTitle").textContent = "Create a new entry";
  document.getElementById("editorEyebrow").textContent = "Notebook entry";
  populateEditorSelects();
  document.getElementById("editorDate").value = TODAY;
  document.getElementById("editorResearcher").value = "Kabir Patel";
  setField("editorRunNumber", 1);
  setField("editorReplicateGroup", "E1");
  updateModePanels(document.getElementById("editorMode").value);
  renderProtocolExecution();
  setEditorSaveState("Ready", false);
  updateEntryCompleteness();
}

function openEditor(entryId = "", asAmendment = false) {
  prepareBlankEditor();
  const entry = getEntry(entryId);
  if (entry) {
    const source = structuredClone(entry);
    amendmentSourceId = asAmendment ? source.id : "";
    document.getElementById("editingEntryId").value = asAmendment ? "" : source.id;
    document.getElementById("editorTitle").textContent = asAmendment ? "Create an amendment" : "Update notebook entry";
    document.getElementById("editorEyebrow").textContent = asAmendment ? `Correction to ${source.id}` : `${source.id} · Version ${source.version}`;
    populateEditorSelects(source);
    setField("editorNotebook", source.notebookId);
    setField("editorProject", source.projectId);
    populateExperimentSelect(source.projectId, source.experimentId);
    setField("editorMode", source.mode);
    updateModePanels(source.mode);
    populateProtocolSelect(source.mode, source.protocolId);
    populateLinkedEntrySelects(source.projectId, source.modeData?.linkedVirtualEntryId, source.modeData?.linkedRealEntryId);
    setField("editorRecordKey", source.recordKey);
    setField("editorRunNumber", source.runNumber);
    setField("editorReplicateGroup", source.replicateGroup);
    setField("editorSampleId", source.sampleId);
    setField("editorTags", source.tags.join(", "));
    setField("editorProtocolVersion", source.protocolVersion);
    setField("editorProcessVariant", source.processVariant);
    setField("editorSampleSystem", source.sampleSystem);
    setField("editorComposition", source.composition);
    setField("editorDate", TODAY && asAmendment ? TODAY : source.date);
    setField("editorResearcher", asAmendment ? "Kabir Patel" : source.researcher);
    setField("editorEntryTitle", asAmendment ? `Amendment: ${source.title}` : source.title);
    setField("editorObjective", source.objective);
    setField("editorHypothesis", source.hypothesis);
    setField("editorSuccess", source.successCriterion);
    setField("editorProcedure", source.procedure);
    setField("editorObservations", asAmendment ? `Correction to ${source.id}:\n` : source.observations);
    setField("editorResults", source.results);
    setField("editorConclusion", source.conclusion);
    setField("editorRawData", source.rawData.join(", "));
    setField("editorAnalysis", source.analysisFiles.join(", "));
    setField("editorImages", source.imageFiles.join(", "));
    setField("editorConfidentiality", source.confidentiality);
    setField("editorAiUse", source.aiUse);
    setField("editorReviewer", source.reviewer);
    setField("editorVirtualEnvironment", source.modeData?.environment);
    setField("editorCodeVersion", source.modeData?.codeVersion);
    setField("editorVirtualMethod", source.modeData?.method);
    setField("editorVirtualInputs", source.modeData?.inputs);
    setField("editorPrediction", source.modeData?.prediction);
    setField("editorPredictedDensity", source.modeData?.predicted?.density);
    setField("editorPredictedModulusLow", source.modeData?.predicted?.modulusLow);
    setField("editorPredictedModulusHigh", source.modeData?.predicted?.modulusHigh);
    setField("editorPredictedTensileLow", source.modeData?.predicted?.tensileLow);
    setField("editorPredictedTensileHigh", source.modeData?.predicted?.tensileHigh);
    setField("editorPredictedTg", source.modeData?.predicted?.tg);
    setField("editorRealMaterials", source.modeData?.materials);
    setField("editorInstrumentSettings", source.modeData?.instrumentSettings);
    setField("editorSafety", source.modeData?.safety);
    setField("editorRealConditions", source.modeData?.conditions);
    setField("editorMeasuredDensity", source.modeData?.measured?.density);
    setField("editorMeasuredModulus", source.modeData?.measured?.modulus);
    setField("editorMeasuredTensile", source.modeData?.measured?.tensile);
    setField("editorMeasuredElongation", source.modeData?.measured?.elongation);
    setField("editorMeasuredTg", source.modeData?.measured?.tg);
    setField("editorMeasuredTm", source.modeData?.measured?.tm);
    setField("editorSharedVariable", source.modeData?.sharedVariable);
    setField("editorExpectedDirection", source.modeData?.expectedDirection);
    setField("editorObservedDirection", source.modeData?.observedDirection);
    setField("editorAgreement", source.modeData?.agreement || "Pending");
    setField("editorBridgeNotes", source.modeData?.notes);
    document.getElementById("editorIpFlag").checked = source.ipFlag;
    renderProtocolExecution(source.protocolSteps);
    updateEntryCompleteness();
  }
  switchView("editor");
}

function populateEditorSelects(entry = null) {
  populateSelect(
    document.getElementById("editorProject"),
    state.projects.map((project) => ({ value: project.id, label: `${project.program} · ${project.title}` })),
    entry?.projectId || state.projects[0]?.id,
  );
  populateNotebookSelect(entry?.projectId || state.projects[0]?.id, entry?.notebookId);
  populateExperimentSelect(entry?.projectId || state.projects[0]?.id, entry?.experimentId);
  populateProtocolSelect(entry?.mode || "REAL_LAB", entry?.protocolId);
  populateLinkedEntrySelects(entry?.projectId || state.projects[0]?.id, entry?.modeData?.linkedVirtualEntryId, entry?.modeData?.linkedRealEntryId);
}

function populateNotebookSelect(projectId, selectedId = "") {
  const options = state.notebooks
    .filter((notebook) => notebook.projectId === projectId)
    .map((notebook) => ({ value: notebook.id, label: notebook.title }));
  populateSelect(document.getElementById("editorNotebook"), options, selectedId || options[0]?.value);
}

function populateExperimentSelect(projectId, selectedId = "") {
  const options = state.experiments
    .filter((experiment) => experiment.projectId === projectId)
    .map((experiment) => ({ value: experiment.id, label: `${experiment.id} · ${experiment.title}` }));
  populateSelect(document.getElementById("editorExperiment"), options, selectedId || options[0]?.value);
}

function populateSelect(element, options, selectedValue) {
  element.innerHTML = options.map((option) => `<option value="${escapeHtml(option.value)}"${option.value === selectedValue ? " selected" : ""}>${escapeHtml(option.label)}</option>`).join("");
}

function populateProtocolSelect(mode, selectedId = "") {
  const options = state.protocols
    .filter((protocol) => protocol.mode === mode)
    .map((protocol) => ({ value: protocol.id, label: `${protocol.id} · ${protocol.title}` }));
  populateSelect(document.getElementById("editorProtocol"), [{ value: "", label: "No protocol selected" }, ...options], selectedId);
  const protocol = state.protocols.find((row) => row.id === (selectedId || options[0]?.value));
  if (!selectedId && options[0]) document.getElementById("editorProtocol").value = options[0].value;
  setField("editorProtocolVersion", protocol?.version || "");
}

function populateLinkedEntrySelects(projectId, virtualId = "", realId = "") {
  const virtual = state.entries.filter((entry) => entry.projectId === projectId && entry.mode === "IN_SILICO").map((entry) => ({ value: entry.id, label: `${entry.id} · ${entry.title}` }));
  const real = state.entries.filter((entry) => entry.projectId === projectId && entry.mode === "REAL_LAB").map((entry) => ({ value: entry.id, label: `${entry.id} · ${entry.title}` }));
  populateSelect(document.getElementById("editorLinkedVirtual"), [{ value: "", label: "Select virtual entry" }, ...virtual], virtualId);
  populateSelect(document.getElementById("editorLinkedReal"), [{ value: "", label: "Select real-lab entry" }, ...real], realId);
}

function updateModePanels(mode) {
  document.querySelectorAll("[data-mode-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.modePanel !== mode;
  });
  document.querySelectorAll("[data-mode-card]").forEach((card) => card.classList.toggle("is-active", card.dataset.modeCard === mode));
}

function renderProtocolExecution(savedSteps = null) {
  const target = document.getElementById("protocolExecution");
  const protocol = state.protocols.find((row) => row.id === document.getElementById("editorProtocol").value);
  if (!protocol) {
    target.innerHTML = `<div class="protocol-empty">Select a protocol to load its required recipe and completion gates.</div>`;
    return;
  }
  const checked = savedSteps || {};
  target.innerHTML = `<div class="protocol-execution-heading"><div><p class="eyebrow">Required recipe</p><h4>${escapeHtml(protocol.id)} · ${escapeHtml(protocol.title)}</h4></div><span class="status-chip">v${escapeHtml(protocol.version)}</span></div><div class="protocol-step-list">${protocol.steps.map((step, index) => `<label class="protocol-step${step.startsWith("!") ? " is-warning" : ""}"><input type="checkbox" name="protocolStep" value="${index}" ${checked[index] ? "checked" : ""}/><span><strong>${index + 1}</strong>${escapeHtml(step.replace(/^!\s*/, ""))}</span></label>`).join("")}</div>${protocol.acceptanceCriteria ? `<div class="acceptance-rule"><strong>Acceptance criteria</strong><span>${escapeHtml(protocol.acceptanceCriteria)}</span></div>` : ""}<p class="field-note">All steps and protocol-required fields must be complete before researcher signature.</p>`;
}

function handleEntrySubmit(event) {
  event.preventDefault();
  const action = event.submitter?.value || "draft";
  const form = new FormData(event.currentTarget);
  const editingId = form.get("editingEntryId");
  const existing = getEntry(editingId);
  if (existing?.locked) {
    showToast("Locked entries cannot be edited. Create an amendment instead.");
    return;
  }

  const rawUploads = fileMetadata(form.getAll("rawUploads"));
  const analysisUploads = fileMetadata(form.getAll("analysisUploads"));
  const imageUploads = fileMetadata(form.getAll("imageUploads"));
  const rawData = unique([...splitList(form.get("rawData")), ...rawUploads.map((file) => file.name)]);
  const analysisFiles = unique([...splitList(form.get("analysisFiles")), ...analysisUploads.map((file) => file.name)]);
  const imageFiles = unique([...splitList(form.get("imageFiles")), ...imageUploads.map((file) => file.name)]);
  const protocol = state.protocols.find((row) => row.id === form.get("protocolId"));
  const protocolSteps = Object.fromEntries(form.getAll("protocolStep").map((index) => [index, true]));
  const missingRequirements = action === "signature" ? protocolMissingRequirements(protocol, form, { rawData, analysisFiles, imageFiles, protocolSteps }) : [];
  if (missingRequirements.length) {
    showToast(`Complete before signing: ${missingRequirements.slice(0, 3).join(", ")}.`);
    return;
  }
  if (action === "signature" && rawData.length === 0) {
    showToast("Link at least one raw evidence file before submitting for co-signature.");
    document.getElementById("editorRawData").focus();
    return;
  }

  const now = new Date().toISOString();
  const id = existing?.id || nextId("ENT", state.entries);
  const entry = {
    id,
    notebookId: form.get("notebookId"),
    projectId: form.get("projectId"),
    experimentId: form.get("experimentId"),
    mode: form.get("mode"),
    recordKey: form.get("recordKey").trim(),
    runNumber: Number.parseInt(form.get("runNumber"), 10) || 1,
    replicateGroup: form.get("replicateGroup").trim(),
    sampleId: form.get("sampleId").trim(),
    tags: splitList(form.get("tags")),
    protocolId: form.get("protocolId"),
    protocolVersion: form.get("protocolVersion").trim(),
    protocolSteps,
    processVariant: form.get("processVariant"),
    sampleSystem: form.get("sampleSystem").trim(),
    composition: form.get("composition").trim(),
    title: form.get("title").trim(),
    date: form.get("date"),
    researcher: form.get("researcher").trim(),
    objective: form.get("objective").trim(),
    hypothesis: form.get("hypothesis").trim(),
    successCriterion: form.get("successCriterion").trim(),
    procedure: form.get("procedure").trim(),
    observations: form.get("observations").trim(),
    results: form.get("results").trim(),
    conclusion: form.get("conclusion").trim(),
    rawData,
    analysisFiles,
    imageFiles,
    fileAssets: [...rawUploads.map((file) => ({ ...file, kind: "raw" })), ...analysisUploads.map((file) => ({ ...file, kind: "analysis" })), ...imageUploads.map((file) => ({ ...file, kind: "image" }))],
    confidentiality: form.get("confidentiality"),
    aiUse: form.get("aiUse"),
    reviewer: form.get("reviewer").trim(),
    ipFlag: form.get("ipFlag") === "on",
    signed: action === "signature",
    researcherSignature: action === "signature" ? { actor: form.get("researcher").trim(), timestamp: now, method: "authenticated-prototype-session" } : existing?.researcherSignature || null,
    reviewed: false,
    locked: false,
    status: action === "signature" ? "Needs co-signature" : "Draft",
    version: existing ? existing.version + 1 : 1,
    amendmentOf: amendmentSourceId,
    manifestId: existing?.manifestId || nextId("MAN", state.entries),
    modeData: buildModeData(form),
    updatedAt: now,
  };

  if (existing) {
    state.entries = state.entries.map((row) => row.id === existing.id ? entry : row);
  } else {
    state.entries.push(entry);
  }

  const experiment = getExperiment(entry.experimentId);
  experiment.updatedAt = now;
  if (action === "signature") experiment.status = "Notebook Co-Signature";

  pushAudit(entry.researcher, existing ? "Updated notebook entry" : amendmentSourceId ? "Created linked amendment" : "Created notebook entry", entry.id);
  if (action === "signature") pushAudit(entry.researcher, "Submitted entry for co-signature", entry.id);
  persistState();
  selectedNotebookId = entry.notebookId;
  selectedEntryId = entry.id;
  renderAll();
  setEditorSaveState(action === "signature" ? "Submitted" : "Saved", false);
  showToast(action === "signature" ? `${entry.id} sent for co-signature.` : `${entry.id} saved as a draft.`);
  switchView("notebooks");
}

function fileMetadata(values) {
  return values.filter((file) => file instanceof File && file.name).map((file) => ({ name: file.name, size: file.size, type: file.type || "application/octet-stream", lastModified: new Date(file.lastModified).toISOString(), hashStub: hashStub(`${file.name}:${file.size}:${file.lastModified}`) }));
}

function protocolMissingRequirements(protocol, form, evidence) {
  if (!protocol) return ["approved protocol"];
  const missing = [];
  if (Object.keys(evidence.protocolSteps).length < protocol.steps.length) missing.push("all protocol steps");
  protocol.requiredFields.forEach((field) => {
    const evidenceValue = evidence[field];
    const value = evidenceValue !== undefined ? evidenceValue : form.get(field);
    if (Array.isArray(value) ? value.length === 0 : !String(value || "").trim()) missing.push(humanize(field));
  });
  return unique(missing);
}

function buildModeData(form) {
  if (form.get("mode") === "IN_SILICO") return {
    environment: form.get("virtualEnvironment").trim(),
    codeVersion: form.get("codeVersion").trim(),
    method: form.get("virtualMethod").trim(),
    inputs: form.get("virtualInputs").trim(),
    prediction: form.get("prediction").trim(),
    predicted: {
      density: parseNullableNumber(form.get("predictedDensity")),
      modulusLow: parseNullableNumber(form.get("predictedModulusLow")),
      modulusHigh: parseNullableNumber(form.get("predictedModulusHigh")),
      tensileLow: parseNullableNumber(form.get("predictedTensileLow")),
      tensileHigh: parseNullableNumber(form.get("predictedTensileHigh")),
      tg: parseNullableNumber(form.get("predictedTg")),
    },
  };
  if (form.get("mode") === "REAL_LAB") return {
    materials: form.get("realMaterials").trim(),
    instrumentSettings: form.get("instrumentSettings").trim(),
    safety: form.get("safety").trim(),
    conditions: form.get("realConditions").trim(),
    measured: {
      density: parseNullableNumber(form.get("measuredDensity")),
      modulus: parseNullableNumber(form.get("measuredModulus")),
      tensile: parseNullableNumber(form.get("measuredTensile")),
      elongation: parseNullableNumber(form.get("measuredElongation")),
      tg: parseNullableNumber(form.get("measuredTg")),
      tm: parseNullableNumber(form.get("measuredTm")),
    },
  };
  if (form.get("mode") === "BRIDGE") return {
    linkedVirtualEntryId: form.get("linkedVirtualEntryId"),
    linkedRealEntryId: form.get("linkedRealEntryId"),
    sharedVariable: form.get("sharedVariable").trim(),
    expectedDirection: form.get("expectedDirection"),
    observedDirection: form.get("observedDirection"),
    agreement: form.get("agreement"),
    notes: form.get("bridgeNotes").trim(),
  };
  return {};
}

function updateEntryCompleteness() {
  const ids = ["editorNotebook", "editorProject", "editorExperiment", "editorDate", "editorResearcher", "editorEntryTitle", "editorRecordKey", "editorReplicateGroup", "editorSampleId", "editorObjective", "editorProcedure", "editorConclusion", "editorRawData"];
  const complete = ids.filter((id) => document.getElementById(id)?.value.trim()).length;
  const steps = document.querySelectorAll("input[name='protocolStep']");
  const checked = document.querySelectorAll("input[name='protocolStep']:checked").length;
  const percent = Math.round(((complete + checked) / (ids.length + steps.length)) * 100);
  document.getElementById("entryCompleteness").textContent = `${percent}%`;
  document.getElementById("entryCompletenessBar").style.width = `${percent}%`;
}

function setEditorSaveState(label, dirty) {
  document.getElementById("editorSaveState").textContent = label;
  document.querySelector(".autosave-state").classList.toggle("is-dirty", dirty);
}

function renderModeDetails(entry) {
  const data = entry.modeData || {};
  if (entry.mode === "IN_SILICO") return `
    <section class="reader-section mode-reader-section"><h3>Section A · Virtual lab</h3>
      <div class="reader-facts"><span><small>Environment</small>${escapeHtml(data.environment || "Not recorded")}</span><span><small>Code / model</small>${escapeHtml(data.codeVersion || "Not recorded")}</span><span><small>Method</small>${escapeHtml(data.method || "Not recorded")}</span></div>
      <p><strong>Inputs:</strong> ${escapeHtml(data.inputs || "Not recorded")}</p><p><strong>Prediction:</strong> ${escapeHtml(data.prediction || "Not recorded")}</p>
      ${renderNumericFacts(data.predicted, [["density", "Density"], ["modulusLow", "Modulus low"], ["modulusHigh", "Modulus high"], ["tensileLow", "Tensile low"], ["tensileHigh", "Tensile high"], ["tg", "Tg"]])}
    </section>`;
  if (entry.mode === "REAL_LAB") return `
    <section class="reader-section mode-reader-section"><h3>Section B · Real lab</h3>
      <div class="reader-facts"><span><small>Materials</small>${escapeHtml(data.materials || "Not recorded")}</span><span><small>Instrument</small>${escapeHtml(data.instrumentSettings || "Not recorded")}</span><span><small>Safety</small>${escapeHtml(data.safety || "Not recorded")}</span></div>
      <p><strong>Conditions:</strong> ${escapeHtml(data.conditions || "Not recorded")}</p>
      ${renderNumericFacts(data.measured, [["density", "Density"], ["modulus", "Modulus"], ["tensile", "Tensile"], ["elongation", "Elongation"], ["tg", "Tg"], ["tm", "Tm"]])}
    </section>`;
  if (entry.mode === "BRIDGE") {
    const virtual = getEntry(data.linkedVirtualEntryId);
    const real = getEntry(data.linkedRealEntryId);
    return `<section class="reader-section mode-reader-section"><h3>Section C · Virtual ↔ real bridge</h3>
      <div class="bridge-reader-links"><span><small>Virtual entry</small>${escapeHtml(virtual ? `${virtual.id} · ${virtual.title}` : "Not linked")}</span><b>compared with</b><span><small>Real-lab entry</small>${escapeHtml(real ? `${real.id} · ${real.title}` : "Not linked")}</span></div>
      <div class="reader-facts"><span><small>Shared variable</small>${escapeHtml(data.sharedVariable || "Not recorded")}</span><span><small>Expected</small>${escapeHtml(data.expectedDirection || "Not recorded")}</span><span><small>Observed</small>${escapeHtml(data.observedDirection || "Not recorded")}</span><span><small>Agreement</small>${escapeHtml(data.agreement || "Pending")}</span></div>
      <p>${escapeHtml(data.notes || "Comparison analysis pending.")}</p></section>`;
  }
  return "";
}

function renderNumericFacts(values = {}, fields) {
  const populated = fields.filter(([key]) => values?.[key] !== null && values?.[key] !== undefined && values?.[key] !== "");
  if (!populated.length) return "";
  return `<div class="reader-facts numeric-facts">${populated.map(([key, label]) => `<span><small>${escapeHtml(label)}</small>${formatNumber(values[key])}</span>`).join("")}</div>`;
}

function renderMatrix() {
  const projectFilter = document.getElementById("matrixProjectFilter");
  const selectedProject = projectFilter.value || "all";
  populateSelect(projectFilter, [{ value: "all", label: "All projects" }, ...state.projects.map((project) => ({ value: project.id, label: project.title }))], selectedProject);
  const status = document.getElementById("matrixStatusFilter").value || "all";
  const records = buildMatrixRecords().filter((record) => selectedProject === "all" || record.projectId === selectedProject).filter((record) => status === "all" || record.validation === status);

  const modeCounts = ["IN_SILICO", "REAL_LAB", "BRIDGE"].map((mode) => ({ mode, count: state.entries.filter((entry) => entry.mode === mode).length }));
  document.getElementById("modeSummary").innerHTML = modeCounts.map(({ mode, count }, index) => `<article class="mode-summary-card"><span>${String.fromCharCode(65 + index)}</span><div><strong>${modeLabel(mode)}</strong><small>${count} notebook ${count === 1 ? "entry" : "entries"}</small></div></article>`).join("");
  document.getElementById("matrixRowCount").textContent = `${records.length} records`;
  document.getElementById("experimentMatrixTable").innerHTML = records.length ? records.map((record) => {
    const selected = record.recordKey === selectedMatrixRecordKey;
    return `<tr class="matrix-row${selected ? " is-selected" : ""}" data-record-key="${escapeHtml(record.recordKey)}" tabindex="0">
      <td><div class="table-title"><strong>${escapeHtml(record.recordKey)}</strong><span>${escapeHtml(record.tags.map((tag) => `#${tag}`).join(" "))}</span></div></td>
      <td><div class="table-title"><strong>${escapeHtml(record.sampleSystem || "Not recorded")}</strong><span>${escapeHtml(record.composition || "")}</span></div></td>
      <td>${escapeHtml(record.protocolId || "Not assigned")}<br><small>v${escapeHtml(record.protocolVersion || "—")}</small></td>
      <td><span class="run-counts">${record.counts.IN_SILICO} / ${record.counts.REAL_LAB} / ${record.counts.BRIDGE}</span></td>
      <td>${formatNumber(record.predicted?.density)}</td>
      <td>${formatRange(record.predicted?.modulusLow, record.predicted?.modulusHigh)}</td>
      <td>${formatNumber(record.measured?.modulus)}</td>
      <td>${formatRange(record.predicted?.tensileLow, record.predicted?.tensileHigh)}</td>
      <td>${formatNumber(record.measured?.tensile)}</td>
      <td><span class="status-chip ${record.validation === "Validated" ? "status-success" : record.validation === "Partial" ? "status-warning" : ""}">${record.validation}</span>${record.counts.IN_SILICO && !record.counts.REAL_LAB ? `<button class="text-action twin-action" type="button" data-promote-record="${escapeHtml(record.recordKey)}">Create real-lab twin</button>` : ""}</td>
    </tr>`;
  }).join("") : `<tr><td colspan="10">No linked records match these filters.</td></tr>`;

  if (!records.some((record) => record.recordKey === selectedMatrixRecordKey)) selectedMatrixRecordKey = records[0]?.recordKey || "";
  renderMatrixComparison(records.find((record) => record.recordKey === selectedMatrixRecordKey));
  renderCharacterizationGrid(records);
  document.getElementById("protocolLibrary").innerHTML = state.protocols.filter((protocol) => !protocol.archived).map((protocol) => `<div class="protocol-row"><span class="mode-chip">${modeLabel(protocol.mode)}</span><div><strong>${escapeHtml(protocol.id)} · ${escapeHtml(protocol.title)}</strong><small>Version ${escapeHtml(protocol.version)} · ${escapeHtml(protocol.owner)}</small><p>${escapeHtml(protocol.category)} · ${protocol.steps.length} controlled steps</p></div></div>`).join("");
}

function renderCharacterizationGrid(records) {
  document.getElementById("characterizationGrid").innerHTML = records.map((record) => {
    const entries = state.entries.filter((entry) => entry.recordKey === record.recordKey);
    const statuses = Object.fromEntries(characterizationCategories.map((category) => [category, characterizationStatus(entries, category)]));
    const nextCategory = characterizationCategories.find((category) => statuses[category] !== "complete");
    return `<tr><td><strong>${escapeHtml(record.recordKey)}</strong><br><small>${escapeHtml(record.sampleSystem)}</small></td>${characterizationCategories.map((category) => `<td><span class="matrix-state state-${statuses[category]}">${statuses[category] === "complete" ? "Complete" : statuses[category] === "active" ? "In progress" : "Not addressed"}</span></td>`).join("")}<td>${nextCategory ? `<button class="text-action" type="button" data-view-link="protocols">Add ${escapeHtml(nextCategory)}</button>` : `<span class="status-chip status-success">Characterization complete</span>`}</td></tr>`;
  }).join("");
}

function characterizationStatus(entries, category) {
  const relevant = entries.filter((entry) => state.protocols.find((protocol) => protocol.id === entry.protocolId)?.category === category);
  if (relevant.some((entry) => entry.locked)) return "complete";
  if (relevant.length) return "active";
  return "missing";
}

function promoteVirtualTwin(recordKey) {
  const source = latestModeEntry(state.entries.filter((entry) => entry.recordKey === recordKey), "IN_SILICO");
  if (!source) return;
  prepareBlankEditor();
  populateEditorSelects({ projectId: source.projectId, notebookId: source.notebookId, experimentId: source.experimentId, mode: "REAL_LAB", protocolId: "PROT-MECH-03" });
  setField("editorProject", source.projectId); setField("editorNotebook", source.notebookId); setField("editorExperiment", source.experimentId); setField("editorMode", "REAL_LAB");
  setField("editorRecordKey", source.recordKey); setField("editorRunNumber", 1); setField("editorReplicateGroup", "E1"); setField("editorSampleId", `${source.recordKey}-E1`); setField("editorTags", [...source.tags, "virtual-twin"].join(", ")); setField("editorProcessVariant", "3D print placeholder"); setField("editorSampleSystem", source.sampleSystem); setField("editorComposition", source.composition); setField("editorEntryTitle", `${source.sampleSystem} real-lab twin`); setField("editorObjective", `Validate predictions from ${source.id} using the approved real-lab protocol.`); setField("editorHypothesis", source.hypothesis);
  populateProtocolSelect("REAL_LAB", "PROT-MECH-03"); updateModePanels("REAL_LAB"); renderProtocolExecution(); switchView("editor");
}

function buildMatrixRecords() {
  const groups = new Map();
  state.entries.filter((entry) => entry.recordKey).forEach((entry) => {
    if (!groups.has(entry.recordKey)) groups.set(entry.recordKey, []);
    groups.get(entry.recordKey).push(entry);
  });
  return [...groups.entries()].map(([recordKey, entries]) => {
    const virtual = latestModeEntry(entries, "IN_SILICO");
    const real = latestModeEntry(entries, "REAL_LAB");
    const bridge = latestModeEntry(entries, "BRIDGE");
    const agreement = bridge?.modeData?.agreement || "Pending";
    return {
      recordKey,
      projectId: entries[0].projectId,
      sampleSystem: entries.find((entry) => entry.sampleSystem)?.sampleSystem || "",
      composition: entries.find((entry) => entry.composition)?.composition || "",
      tags: unique(entries.flatMap((entry) => entry.tags)),
      protocolId: virtual?.protocolId || entries[0].protocolId,
      protocolVersion: virtual?.protocolVersion || entries[0].protocolVersion,
      counts: { IN_SILICO: entries.filter((entry) => entry.mode === "IN_SILICO").length, REAL_LAB: entries.filter((entry) => entry.mode === "REAL_LAB").length, BRIDGE: entries.filter((entry) => entry.mode === "BRIDGE").length },
      predicted: virtual?.modeData?.predicted || {},
      measured: real?.modeData?.measured || {},
      bridge,
      validation: agreement === "Yes" ? "Validated" : agreement === "Partial" ? "Partial" : "Pending",
    };
  }).sort((a, b) => a.recordKey.localeCompare(b.recordKey));
}

function latestModeEntry(entries, mode) {
  return entries.filter((entry) => entry.mode === mode).sort((a, b) => b.runNumber - a.runNumber || b.updatedAt.localeCompare(a.updatedAt))[0];
}

function renderMatrixComparison(record) {
  const title = document.getElementById("matrixComparisonTitle");
  const target = document.getElementById("matrixComparison");
  if (!record) {
    title.textContent = "Select a matrix row";
    target.innerHTML = `<p class="empty-copy">Notebook-derived property comparisons appear here.</p>`;
    return;
  }
  title.textContent = `${record.recordKey} · ${record.sampleSystem}`;
  const properties = [
    ["Modulus", record.predicted?.modulusLow, record.predicted?.modulusHigh, record.measured?.modulus, "MPa"],
    ["Tensile", record.predicted?.tensileLow, record.predicted?.tensileHigh, record.measured?.tensile, "MPa"],
  ];
  target.innerHTML = properties.map(([label, low, high, measured, unit]) => {
    const scale = Math.max(Number(high) || 0, Number(measured) || 0, 1);
    const left = Math.max(0, (Number(low) || 0) / scale * 100);
    const width = Math.max(2, ((Number(high) || 0) - (Number(low) || 0)) / scale * 100);
    const marker = measured === null || measured === undefined ? null : Number(measured) / scale * 100;
    return `<div class="property-row"><div><strong>${label}</strong><span>Predicted ${formatRange(low, high)} ${unit} · Measured ${formatNumber(measured)} ${unit}</span></div><div class="property-track"><span class="prediction-range" style="left:${left}%;width:${width}%"></span>${marker === null ? "" : `<i style="left:${marker}%"></i>`}</div></div>`;
  }).join("") + `<div class="comparison-note"><strong>${record.validation}</strong><span>${escapeHtml(record.bridge?.modeData?.notes || "Real-lab evidence has not yet been linked. The prediction remains a planning record, not a validated claim.")}</span></div>`;
}

function coSignEntry(entryId) {
  const entry = getEntry(entryId);
  if (!entry || !entry.signed) {
    showToast("The researcher must submit this entry before it can be co-signed.");
    return;
  }
  entry.reviewed = true;
  entry.locked = true;
  entry.status = "Locked";
  entry.reviewer = entry.reviewer || "Kabir Patel";
  entry.updatedAt = new Date().toISOString();
  entry.reviewerSignature = { actor: entry.reviewer, timestamp: entry.updatedAt, method: "authenticated-prototype-session" };
  const experiment = getExperiment(entry.experimentId);
  experiment.status = "Accomplished";
  experiment.accomplishedDate = entry.date;
  experiment.updatedAt = entry.updatedAt;
  state.tasks.filter((task) => task.experimentId === entry.experimentId && (!task.protocolId || task.protocolId === entry.protocolId)).forEach((task) => { task.status = "Complete"; task.progress = 100; });
  pushAudit("Kabir Patel", "Co-signed and locked entry", entry.id);
  persistState();
  selectedEntryId = entry.id;
  renderAll();
  showToast(`${entry.id} is now locked as an evidence record.`);
}

function renderRoadmap() {
  const projectFilter = document.getElementById("roadmapProjectFilter");
  const selected = projectFilter.value || "all";
  populateSelect(projectFilter, [{ value: "all", label: "All projects" }, ...state.projects.map((project) => ({ value: project.id, label: project.title }))], selected);

  const projectRows = state.projects.filter((project) => selected === "all" || project.id === selected);
  document.getElementById("roadmapSummary").innerHTML = projectRows.map((project) => {
    const rows = state.experiments.filter((row) => row.projectId === project.id);
    return `
      <article class="roadmap-card">
        <p class="eyebrow">${escapeHtml(project.program)}</p>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${rows.filter((row) => row.status === "Accomplished").length} accomplished · ${rows.length} total experiments</p>
        <div class="roadmap-path"><span>${escapeHtml(project.aim)}</span><span>${escapeHtml(project.workPackage)}</span><span>${rows.length} linked experiment records</span></div>
      </article>
    `;
  }).join("");

  const sort = document.getElementById("roadmapSort").value || "accomplished";
  const rows = state.experiments
    .filter((row) => selected === "all" || row.projectId === selected)
    .sort((a, b) => compareExperiments(a, b, sort));
  document.getElementById("roadmapTable").innerHTML = rows.map((row) => {
    const project = getProject(row.projectId);
    const lab = getLab(row.labId);
    const entry = getEntryByExperiment(row.id);
    const evidenceCount = entry ? entry.rawData.length + entry.analysisFiles.length + entry.imageFiles.length : 0;
    return `
      <tr>
        <td><div class="table-title"><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml(row.id)} · ${modeLabel(row.mode)}</span></div></td>
        <td><div class="table-title"><strong>${escapeHtml(project.title)}</strong><span>${escapeHtml(project.aim)} / ${escapeHtml(project.workPackage)}</span></div></td>
        <td>${escapeHtml(row.owner)}<br><small>${escapeHtml(row.group)}</small></td>
        <td>${escapeHtml(lab.name)}</td>
        <td><span class="status-chip ${statusClass(row.status)}">${escapeHtml(row.status)}</span></td>
        <td>${evidenceCount} assets</td>
        <td>${formatShortDate(row.accomplishedDate || row.dueDate)}</td>
      </tr>
    `;
  }).join("");
}

function renderLabs() {
  document.getElementById("labCards").innerHTML = state.labs.map((lab) => {
    const rows = state.experiments.filter((row) => row.labId === lab.id);
    const active = rows.filter((row) => row.status !== "Accomplished").length;
    const accomplished = rows.filter((row) => row.status === "Accomplished").length;
    const overdue = rows.filter(isOverdue).length;
    return `
      <article class="lab-card">
        <div class="lab-card-top"><div><p class="eyebrow">${escapeHtml(lab.site)}</p><h3>${escapeHtml(lab.name)}</h3></div><span class="lab-type">${escapeHtml(lab.type)}</span></div>
        <p>${escapeHtml(lab.room)} · ${escapeHtml(lab.access)}</p>
        <div class="lab-stats"><div class="lab-stat"><strong>${active}</strong><span>Active</span></div><div class="lab-stat"><strong>${accomplished}</strong><span>Accomplished</span></div><div class="lab-stat"><strong>${overdue}</strong><span>Overdue</span></div></div>
        <div class="lab-detail"><strong>Resources:</strong> ${escapeHtml(lab.instruments.join(", "))}</div>
        <div class="lab-detail"><strong>Open item:</strong> ${escapeHtml(lab.issue)}</div>
      </article>
    `;
  }).join("");
}

function renderPeople() {
  const groups = unique(state.experiments.map((row) => row.group));
  document.getElementById("groupCards").innerHTML = groups.map((group) => {
    const rows = state.experiments.filter((row) => row.group === group);
    const people = unique(rows.map((row) => row.owner));
    const complete = rows.filter((row) => row.status === "Accomplished").length;
    const needsReview = rows.filter((row) => {
      const entry = getEntryByExperiment(row.id);
      return entry && !entry.reviewed;
    }).length;
    return `
      <article class="group-card">
        <div class="group-card-top"><div><p class="eyebrow">Research group</p><h3>${escapeHtml(group)}</h3></div><span class="count-pill">${people.length} people</span></div>
        <p>${rows.length} linked experiments across ${unique(rows.map((row) => row.labId)).length} workspaces.</p>
        <div class="group-stats"><div class="group-stat"><strong>${rows.length}</strong><span>Assigned</span></div><div class="group-stat"><strong>${complete}</strong><span>Accomplished</span></div><div class="group-stat"><strong>${needsReview}</strong><span>Needs review</span></div></div>
      </article>
    `;
  }).join("");

  const people = unique(state.experiments.map((row) => row.owner));
  document.getElementById("peopleTable").innerHTML = people.map((person) => {
    const rows = state.experiments.filter((row) => row.owner === person);
    const complete = rows.filter((row) => row.status === "Accomplished").length;
    const inProgress = rows.filter((row) => row.status === "Experiment In Progress").length;
    const entries = rows.map((row) => getEntryByExperiment(row.id)).filter(Boolean);
    const needsReview = entries.filter((entry) => !entry.reviewed).length;
    const evidenceGaps = entries.filter((entry) => !entry.rawData.length || !entry.analysisFiles.length).length;
    return `<tr><td><strong>${escapeHtml(person)}</strong></td><td>${escapeHtml(rows[0].group)}</td><td>${rows.length}</td><td>${complete}</td><td>${inProgress}</td><td>${needsReview}</td><td>${evidenceGaps}</td></tr>`;
  }).join("");
}

function renderGovernance() {
  const queue = state.entries
    .map((entry) => ({ entry, reasons: reviewReasons(entry) }))
    .filter((row) => row.reasons.length);
  document.getElementById("reviewQueueTotal").textContent = `${queue.length} entries`;
  document.getElementById("reviewQueue").innerHTML = queue.length ? queue.map(({ entry, reasons }) => `
    <div class="review-row">
      <div class="review-main"><strong>${escapeHtml(entry.title)}</strong><span>${escapeHtml(entry.id)} · ${escapeHtml(reasons.join(" · "))}</span></div>
      <span class="status-chip ${entry.ipFlag ? "status-danger" : "status-warning"}">${escapeHtml(entry.status)}</span>
      <button class="secondary-action" type="button" data-review-action="${entry.signed ? "co-sign" : "open"}" data-entry-id="${entry.id}">${entry.signed ? "Co-sign & lock" : "Open entry"}</button>
    </div>
  `).join("") : `<div class="empty-state"><div><strong>Review queue is clear</strong><span>No evidence records need action.</span></div></div>`;

  const controls = [
    ["Encryption", "At rest and in transit with managed keys", "Required"],
    ["Role-based access", "Study, project, and record-level permissions", "Required"],
    ["Immutable signatures", "Locked records plus linked amendments", "Modeled"],
    ["Audit integrity", "Append-only access and change history", "Modeled"],
    ["Data classification", "Internal, restricted, controlled, publication", "Modeled"],
    ["Backup and recovery", "Versioned, tested, geographically redundant", "Required"],
  ];
  document.getElementById("securityControls").innerHTML = controls.map(([label, copy, status]) => `
    <div class="security-row"><div class="security-main"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(copy)}</span></div><span class="status-chip ${status === "Required" ? "status-planned" : ""}">${status}</span></div>
  `).join("");

  const locked = state.entries.filter((entry) => entry.locked).length;
  const reviewed = state.entries.filter((entry) => entry.reviewed).length;
  const layers = [
    ["Landing", "Original notebook, data, image, and code uploads", state.entries.length],
    ["Bronze", "Parsed manifests and minimally transformed records", state.entries.length],
    ["Silver", "Normalized, queryable research entities", state.entries.filter((entry) => entry.rawData.length).length],
    ["Gold", "Reviewed datasets and validated evidence", Math.min(locked, reviewed)],
  ];
  document.getElementById("lakeLayers").innerHTML = layers.map(([label, copy, count], index) => `
    <div class="lake-row"><span class="lake-step">0${index + 1}</span><div class="lake-main"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(copy)}</span></div><span class="count-pill">${count}</span></div>
  `).join("");

  const entry = getEntry(selectedEntryId) || [...state.entries].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
  document.getElementById("manifestPreview").textContent = entry ? JSON.stringify(buildManifest(entry), null, 2) : "No notebook manifest available.";

  document.getElementById("auditTrail").innerHTML = [...state.auditEvents]
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, 10)
    .map((event) => `<div class="audit-row"><div class="audit-main"><strong>${escapeHtml(event.action)}</strong><span>${escapeHtml(event.actor)} · ${escapeHtml(event.target)}</span></div><time>${formatDateTime(event.timestamp)}</time></div>`)
    .join("");
}

function reviewReasons(entry) {
  const reasons = [];
  if (!entry.rawData.length) reasons.push("raw evidence missing");
  if (entry.rawData.length && !entry.analysisFiles.length) reasons.push("analysis missing");
  if (entry.status === "Needs co-signature") reasons.push("co-signature due");
  if (entry.ipFlag && !entry.reviewed) reasons.push("IP review hold");
  return reasons;
}

function buildManifest(entry) {
  const project = getProject(entry.projectId);
  const experiment = getExperiment(entry.experimentId);
  const lab = getLab(experiment.labId);
  return {
    manifest_id: entry.manifestId,
    notebook_entry_id: entry.id,
    version: entry.version,
    amendment_of: entry.amendmentOf || null,
    entry_mode: entry.mode,
    shared_record_id: entry.recordKey || null,
    run_number: entry.runNumber,
    replicate_group: entry.replicateGroup || null,
    sample_id: entry.sampleId || null,
    tags: entry.tags,
    protocol: entry.protocolId ? { protocol_id: entry.protocolId, version: entry.protocolVersion } : null,
    protocol_steps: entry.protocolSteps,
    processing_method: entry.processVariant || null,
    sample_system: entry.sampleSystem || null,
    composition_or_condition: entry.composition || null,
    mode_data: entry.modeData,
    project: {
      project_id: project.id,
      program: project.program,
      title: project.title,
      aim: project.aim,
      work_package: project.workPackage,
    },
    experiment_id: experiment.id,
    location: { location_id: lab.id, name: lab.name },
    researcher: entry.researcher,
    recorded_date: entry.date,
    evidence: {
      raw_data: entry.rawData.map((file) => assetRecord(entry.id, "RAW", file)),
      analysis: entry.analysisFiles.map((file) => assetRecord(entry.id, "ANL", file)),
      images: entry.imageFiles.map((file) => assetRecord(entry.id, "IMG", file)),
    },
    governance: {
      confidentiality: entry.confidentiality,
      ai_use: entry.aiUse,
      ip_flag: entry.ipFlag,
      researcher_signed: entry.signed,
      reviewer_signed: entry.reviewed,
      researcher_signature: entry.researcherSignature,
      reviewer_signature: entry.reviewerSignature,
      locked: entry.locked,
    },
    lake_zone: entry.locked ? "gold_candidate" : entry.rawData.length ? "silver_candidate" : "bronze",
    updated_at: entry.updatedAt,
  };
}

function assetRecord(entryId, kind, file) {
  return { id: `${entryId}-${kind}-${hashStub(file).slice(-4)}`, filename: file, hash_stub: hashStub(file) };
}

function compareExperiments(a, b, sort) {
  if (sort === "location") return getLab(a.labId).name.localeCompare(getLab(b.labId).name);
  if (sort === "due") return (a.dueDate || "9999").localeCompare(b.dueDate || "9999");
  const aDate = a.accomplishedDate || "";
  const bDate = b.accomplishedDate || "";
  if (aDate !== bDate) return bDate.localeCompare(aDate);
  return b.updatedAt.localeCompare(a.updatedAt);
}

function compareEntries(a, b, sort) {
  if (sort === "location") {
    return getLab(getExperiment(a.experimentId).labId).name.localeCompare(getLab(getExperiment(b.experimentId).labId).name);
  }
  if (sort === "accomplished") {
    const aDate = getExperiment(a.experimentId).accomplishedDate || "";
    const bDate = getExperiment(b.experimentId).accomplishedDate || "";
    if (aDate !== bDate) return bDate.localeCompare(aDate);
  }
  return b.updatedAt.localeCompare(a.updatedAt);
}

function isOverdue(experiment) {
  return Boolean(experiment.dueDate && experiment.dueDate < TODAY && experiment.status !== "Accomplished");
}

function statusClass(status) {
  if (["Locked", "Accomplished"].includes(status)) return "status-success";
  if (["Needs co-signature", "PI Review", "Notebook Co-Signature", "Raw Data Uploaded"].includes(status)) return "status-warning";
  if (["IP Review", "Overdue"].includes(status)) return "status-danger";
  return "";
}

function modeLabel(mode) {
  const labels = { REAL_LAB: "Real lab", IN_SILICO: "In silico", BRIDGE: "Bridge", GENERAL: "General" };
  return labels[mode] || mode;
}

function getProject(id) {
  return state.projects.find((row) => row.id === id);
}

function getLab(id) {
  return state.labs.find((row) => row.id === id);
}

function getNotebook(id) {
  return state.notebooks.find((row) => row.id === id);
}

function getExperiment(id) {
  return state.experiments.find((row) => row.id === id);
}

function getEntry(id) {
  return state.entries.find((row) => row.id === id);
}

function getEntryByExperiment(experimentId) {
  return state.entries.find((row) => row.experimentId === experimentId);
}

function normalizeEntry(entry) {
  entry.recordKey ||= "";
  entry.runNumber ||= 1;
  entry.replicateGroup ||= "";
  entry.sampleId ||= "";
  entry.tags = Array.isArray(entry.tags) ? entry.tags : [];
  entry.protocolId ||= "";
  entry.protocolVersion ||= "";
  entry.protocolSteps ||= {};
  entry.processVariant ||= "";
  entry.fileAssets = Array.isArray(entry.fileAssets) ? entry.fileAssets : [];
  entry.researcherSignature ||= null;
  entry.reviewerSignature ||= null;
  entry.sampleSystem ||= "";
  entry.composition ||= "";
  entry.modeData ||= {};
  entry.rawData = Array.isArray(entry.rawData) ? entry.rawData : [];
  entry.analysisFiles = Array.isArray(entry.analysisFiles) ? entry.analysisFiles : [];
  entry.imageFiles = Array.isArray(entry.imageFiles) ? entry.imageFiles : [];
  return entry;
}

function setField(id, value) {
  const element = document.getElementById(id);
  if (element) element.value = value || "";
}

function splitList(value) {
  return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
}

function parseNullableNumber(value) {
  if (value === null || String(value).trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatNumber(value) {
  if (value === null || value === undefined || value === "") return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 }).format(value);
}

function formatRange(low, high) {
  if (low === null || low === undefined || high === null || high === undefined) return "—";
  return `${formatNumber(low)}–${formatNumber(high)}`;
}

function unique(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function initials(value) {
  return String(value || "?").split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function slugify(value) {
  return String(value || "").toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-|-$/g, "");
}

function humanize(value) {
  return String(value || "").replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}

function nextId(prefix, rows) {
  const max = rows.reduce((current, row) => {
    const value = Number.parseInt(row.id.split("-").pop(), 10);
    return Number.isNaN(value) ? current : Math.max(current, value);
  }, 0);
  return `${prefix}-${String(max + 1).padStart(3, "0")}`;
}

function pushAudit(actor, action, target) {
  state.auditEvents.push({ id: nextId("AUD", state.auditEvents), actor, action, target, timestamp: new Date().toISOString() });
}

function hashStub(value) {
  let hash = 0;
  for (const character of String(value)) hash = ((hash << 5) - hash + character.charCodeAt(0)) | 0;
  return `sha256:${Math.abs(hash).toString(16).padStart(8, "0")}`;
}

function formatShortDate(value) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function formatLongDate(value) {
  if (!value) return "Date not set";
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
