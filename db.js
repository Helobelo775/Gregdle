const tierOrder = ["Steam", "ULV", "LV", "MV", "HV", "EV", "IV", "LuV", "ZPM", "UV", "UHV", "UEV"];

const dbsingle = [
    // --- FORGING / FORMING SECTION ---
    { name: "Bending Machine", aliases: ["bending"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Forming Press", aliases: ["press", "forming"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Forge Hammer", aliases: ["hammer", "forge"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Extruder", aliases: ["extruder"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Lathe", aliases: ["lathe"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Wiremill", aliases: ["wiremill"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Fluid Solidifier", aliases: ["solidifier"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Forging/Forming" },

    // --- SEPARATING SECTION ---
    { name: "Extractor", aliases: ["extractor"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Both", purpose: "Separating" },
    { name: "Fluid Extractor", aliases: ["fluid extractor", "fe"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Both", purpose: "Separating" },
    { name: "Centrifuge", aliases: ["centrifuge"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Separating" },
    { name: "Electrolyzer", aliases: ["electrolyzer"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Separating" },
    { name: "Electromagnetic Separator", aliases: ["ems", "separator"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Separating" },
    { name: "Electromagnetic Polarizer", aliases: ["polarizer", "emp"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Separating" },
    { name: "Dehydrator", aliases: ["dehydrator"], tier: "MV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Separating" },

    // --- ORE PROCESSING SECTION ---
    { name: "Macerator", aliases: ["macerator"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Simple Washer", aliases: ["washer"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Ore Processing" },
    { name: "Ore Washer", aliases: ["orewasher"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Ore Processing" },
    { name: "Chemical Bath", aliases: ["bath", "chembath"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Ore Processing" },
    { name: "Sifter", aliases: ["sifter"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Thermal Centrifuge", aliases: ["tc"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Both", purpose: "Ore Processing" },

    // --- CHEMICAL & THERMAL SECTION ---
    { name: "Chemical Reactor", aliases: ["bcr", "cr"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Chemical/Thermal" },
    { name: "Autoclave", aliases: ["autoclave"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Chemical/Thermal" },
    { name: "Fluid Heater", aliases: ["heater"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "Yes", inType: "Both", outType: "Output Hatch", purpose: "Chemical/Thermal" },
    { name: "Mixer", aliases: ["mixer"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Chemical/Thermal" },

    // --- ADVANCED TECH / CIRCUITS ---
    { name: "Precision Laser Engraver", aliases: ["laser", "ple"], tier: "HV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Cutting Machine", aliases: ["cutter"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Circuit Assembling Machine", aliases: ["cam"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Biolab", aliases: ["biolab"], tier: "EV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Circuits/Assembly" },
    { name: "Assembler", aliases: ["assembler"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },

    // --- UTIL / SPECIAL ---
    { name: "Mass Fabricator", aliases: ["massfab", "mf"], tier: "IV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Utility/Special" },
    { name: "Plasma Arc Furnace", aliases: ["paf"], tier: "IV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Utility/Special" },
    { name: "Arc Furnace", aliases: ["arc"], tier: "MV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Utility/Special" },
    { name: "Canner", aliases: ["canner"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Both", purpose: "Utility/Special" },
    { name: "Packager", aliases: ["packager"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Utility/Special" },
    { name: "Unpackager", aliases: ["unpackager"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Input Bus", outType: "Both", purpose: "Utility/Special" },
    { name: "Slicing Machine", aliases: ["slicer"], tier: "LV", struct: "Singleblock", dim: "1x1x1", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Utility/Special" }
];
const dbmulti = [
    // --- ORE PROCESSING / SMELTING ---
    { name: "Electric Blast Furnace", aliases: ["ebf"], tier: "MV", struct: "Multiblock", dim: "3x3x4", coils: "Yes", inType: "Both", outType: "Both", purpose: "Ore Processing" },
    { name: "Bricked Blast Furnace", aliases: ["bbf"], tier: "Steam", struct: "Multiblock", dim: "3x3x4", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Mega Alloy Blast Smelter", aliases: ["mabs"], tier: "UHV", struct: "Multiblock", dim: "7x7x7", coils: "Yes", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Mega Blast Furnace", aliases: ["mbf"], tier: "UV", struct: "Multiblock", dim: "7x7x18", coils: "Yes", inType: "Both", outType: "Both", purpose: "Ore Processing" },
    { name: "Multi-Smelter", aliases: ["ms", "multismelter"], tier: "EV", struct: "Multiblock", dim: "3x3x3", coils: "Yes", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Alloy Blast Smelter", aliases: ["abs"], tier: "IV", struct: "Multiblock", dim: "3x3x4", coils: "Yes", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Industrial Maceration Stack", aliases: ["ims"], tier: "IV", struct: "Multiblock", dim: "3x3x3", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },
    { name: "Ore Washing Plant", aliases: ["owp"], tier: "EV", struct: "Multiblock", dim: "3x3x3", coils: "No", inType: "Both", outType: "Both", purpose: "Ore Processing" },
    { name: "Large Sifter", aliases: ["lsifter"], tier: "HV", struct: "Multiblock", dim: "3x3x3", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Ore Processing" },

    // --- CHEMICAL & THERMAL SECTION ---
    { name: "Large Chemical Reactor", aliases: ["lcr"], tier: "EV", struct: "Multiblock", dim: "3x3x4", coils: "No", inType: "Both", outType: "Both", purpose: "Chemical/Thermal" },
    { name: "Mega Chemical Reactor", aliases: ["mcr"], tier: "UV", struct: "Multiblock", dim: "7x7x7", coils: "No", inType: "Both", outType: "Both", purpose: "Chemical/Thermal" },
    { name: "Pyrolyse Oven", aliases: ["pyro"], tier: "MV", struct: "Multiblock", dim: "5x5x4", coils: "Yes", inType: "Both", outType: "Both", purpose: "Chemical/Thermal" },
    { name: "Distillation Tower", aliases: ["dt"], tier: "EV", struct: "Multiblock", dim: "3x3x6", coils: "No", inType: "Input Hatch", outType: "Both", purpose: "Chemical/Thermal" },
    { name: "Mega Distillation Tower", aliases: ["mdt"], tier: "LuV", struct: "Multiblock", dim: "5x5x16", coils: "No", inType: "Input Hatch", outType: "Both", purpose: "Chemical/Thermal" },
    { name: "Oil Cracking Unit", aliases: ["ocu"], tier: "MV", struct: "Multiblock", dim: "3x3x5", coils: "Yes", inType: "Input Hatch", outType: "Output Hatch", purpose: "Chemical/Thermal" },
    { name: "Mega Oil Cracker", aliases: ["moc"], tier: "LuV", struct: "Multiblock", dim: "5x5x5", coils: "Yes", inType: "Input Hatch", outType: "Output Hatch", purpose: "Chemical/Thermal" },
    { name: "Vacuum Freezer", aliases: ["vf"], tier: "HV", struct: "Multiblock", dim: "3x3x3", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Chemical/Thermal" },
    { name: "Mega Vacuum Freezer", aliases: ["mvf"], tier: "UV", struct: "Multiblock", dim: "7x7x7", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Chemical/Thermal" },
    { name: "ExxonMobil Chemical Plant", aliases: ["emcp"], tier: "MV", struct: "Multiblock", dim: "5x5x4", coils: "No", inType: "Both", outType: "Both", purpose: "Chemical/Thermal" },

    // --- CIRCUITS & AUTOMATION / FABRICATING ---
    { name: "Assembly Line", aliases: ["al", "assline"], tier: "IV", struct: "Multiblock", dim: "3x15x4", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Advanced Assembly Line", aliases: ["aal"], tier: "LuV", struct: "Multiblock", dim: "3x15x5", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Component Assembly Line", aliases: ["cal"], tier: "ZPM", struct: "Multiblock", dim: "3x11x4", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Circuit Assembly Line", aliases: ["coal"], tier: "LuV", struct: "Multiblock", dim: "3x11x4", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Large Scale Auto-Assembler v1.01", aliases: ["lsaa"], tier: "ZPM", struct: "Multiblock", dim: "5x5x5", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "Precise Auto-Assembler MT-3662", aliases: ["paa"], tier: "UHV", struct: "Multiblock", dim: "5x5x5", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Circuits/Assembly" },
    { name: "PCB Factory", aliases: ["pcbf"], tier: "UHV", struct: "Multiblock", dim: "5x7x5", coils: "No", inType: "Both", outType: "Both", purpose: "Circuits/Assembly" },
    { name: "Cosmic Material Assembler", aliases: ["cma"], tier: "UEV", struct: "Multiblock", dim: "7x7x7", coils: "Yes", inType: "Both", outType: "Both", purpose: "Circuits/Assembly" },
    { name: "Processing Array", aliases: ["pa"], tier: "EV", struct: "Multiblock", dim: "3x3x3", coils: "No", inType: "Both", outType: "Both", purpose: "Circuits/Assembly" },

    // --- FORGING / FORMING SECTION ---
    { name: "Implosion Compressor", aliases: ["ic"], tier: "HV", struct: "Multiblock", dim: "3x3x3", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Industrial Extruder", aliases: ["iextruder"], tier: "EV", struct: "Multiblock", dim: "3x5x3", coils: "No", inType: "Both", outType: "Output Bus", purpose: "Forging/Forming" },
    { name: "Hot Isostatic Pressurization Unit", aliases: ["hipu"], tier: "ZPM", struct: "Multiblock", dim: "3x3x4", coils: "Yes", inType: "Both", outType: "Output Bus", purpose: "Forging/Forming" },

    // --- POWER GENERATION SECTION ---
    { name: "Large Gas Turbine", aliases: ["lgt"], tier: "EV", struct: "Multiblock", dim: "3x3x4", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Power Gen" },
    { name: "Large Plasma Turbine", aliases: ["lpt"], tier: "LuV", struct: "Multiblock", dim: "3x3x4", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Power Gen" },
    { name: "Large Steam Turbine", aliases: ["lst"], tier: "HV", struct: "Multiblock", dim: "3x3x4", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Power Gen" },
    { name: "Fusion Reactor MK1", aliases: ["fusion1"], tier: "LuV", struct: "Multiblock", dim: "15x15x5", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Power Gen" },
    { name: "Fusion Reactor MK2", aliases: ["fusion2"], tier: "ZPM", struct: "Multiblock", dim: "15x15x5", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Power Gen" },
    { name: "Fusion Reactor MK3", aliases: ["fusion3"], tier: "UV", struct: "Multiblock", dim: "15x15x5", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Power Gen" },

    // --- UTILITY / SPECIAL / LATE-GAME ENDGAME ---
    { name: "Cleanroom", aliases: ["clean"], tier: "MV", struct: "Multiblock", dim: "5x5x5", coils: "No", inType: "Input Bus", outType: "Output Bus", purpose: "Utility/Special" },
    { name: "Space Elevator", aliases: ["se"], tier: "IV", struct: "Multiblock", dim: "7x7x7", coils: "No", inType: "Both", outType: "Both", purpose: "Utility/Special" },
    { name: "Eye of Harmony", aliases: ["eoh"], tier: "UHV", struct: "Multiblock", dim: "17x17x17", coils: "Yes", inType: "Both", outType: "Both", purpose: "Utility/Special" },
    { name: "Quantum Force Transformer", aliases: ["qft"], tier: "UHV", struct: "Multiblock", dim: "7x7x7", coils: "Yes", inType: "Both", outType: "Both", purpose: "Utility/Special" },
    { name: "Planetary Gas Siphon", aliases: ["pgs"], tier: "UHV", struct: "Multiblock", dim: "9x9x15", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Utility/Special" },
    { name: "Supracausal Tank", aliases: ["sct"], tier: "UEV", struct: "Multiblock", dim: "5x5x7", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Utility/Special" },
    { name: "YOTTank", aliases: ["yot"], tier: "HV", struct: "Multiblock", dim: "3x3x4", coils: "No", inType: "Input Hatch", outType: "Output Hatch", purpose: "Utility/Special" }
];

const db = [...dbsingle, ...dbmulti];
