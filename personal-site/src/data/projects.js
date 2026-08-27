/**
 * Project data.
 *
 * ── ADDING LINKS ────────────────────────────────────────────────────────────
 * Every card renders only the links that actually exist. Leave a field as
 * `null` and its button simply will not appear — nothing on the site claims a
 * demo, video, or repo that isn't live yet. To publish one, drop the URL in:
 *
 *   demo:   "https://gridguard.vercel.app"      // hosted, clickable app
 *   video:  "https://youtu.be/XXXXXXXXXXX"      // walkthrough / demo reel
 *   repo:   "https://github.com/pranavdamera/gridguard"
 *   writeup:"/writeups/gridguard"               // case study page or post
 *
 * `stage` drives the status pill: "building" | "prototype" | "live".
 * ────────────────────────────────────────────────────────────────────────────
 */

export const domains = [
    "Energy",
    "Geospatial",
    "Distributed Systems",
    "Machine Learning",
    "Signal Processing",
];

export const projects = [
    {
        id: "gridguard",
        name: "GridGuard",
        flagship: true,
        stage: "building",
        kicker: "Edge-to-cloud energy telemetry",
        summary:
            "Edge-to-cloud telemetry and ML system for forecasting energy generation, detecting infrastructure anomalies, and operating reliably under intermittent connectivity.",
        tags: ["Energy", "Distributed Systems", "Telemetry", "ML"],
        domains: ["Energy", "Distributed Systems", "Machine Learning"],
        competency: "Distributed systems + telemetry + energy ML",
        detail:
            "Telemetry from geographically distributed solar sites is simulated, ingested, forecast, and monitored end to end. The hard part isn't the model — it's everything around it: local buffering when the link drops, retries that duplicate, sequence gaps, and quality checks before anything reaches a forecaster. Residuals against the forecast surface underperformance, and related anomalies are grouped into operational events rather than raw alerts.",
        pipeline: [
            "edge agent",
            "store-and-forward buffer",
            "idempotent ingest",
            "quality checks",
            "generation forecast",
            "residual anomalies",
            "event grouping",
        ],
        capabilities: [
            "Store-and-forward buffering with retry and reconnect",
            "Idempotency and duplicate detection on sequence-aware telemetry",
            "Solar-generation forecasting over a persistence baseline",
            "Residual-based anomaly detection with SHAP explanations",
            "REST APIs and time-series dashboards",
        ],
        stack: [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "XGBoost",
            "scikit-learn",
            "SHAP",
            "Protobuf",
            "Next.js",
        ],
        links: { demo: null, video: null, repo: null, writeup: null },
    },
    {
        id: "vanara",
        name: "Vanara",
        flagship: false,
        stage: "building",
        kicker: "Geospatial environmental risk",
        summary:
            "Geospatial ML system that combines satellite, terrain, vegetation, and environmental data to map changing tick-exposure risk across Northern Virginia.",
        tags: ["Geospatial", "Remote Sensing", "ML", "Environmental Intelligence"],
        domains: ["Geospatial", "Machine Learning"],
        competency: "Geospatial ML + remote-sensing intelligence",
        detail:
            "Not a map of pins. Heterogeneous geographic datasets — land cover, vegetation index, terrain, climate, human-access corridors — are fused into a continuous spatial risk surface. The interesting problem is going from disjoint rasters and vectors to a per-cell score a person can interrogate: click a location, see which environmental factors drove its risk.",
        pipeline: [
            "raster + vector sources",
            "preprocessing",
            "spatial features",
            "hex-cell aggregation",
            "risk model",
            "explainable score",
            "interactive map",
        ],
        capabilities: [
            "Sentinel-2 imagery and NDVI vegetation signals",
            "Land cover, elevation, and slope derivatives",
            "Temperature, humidity, and precipitation conditioning",
            "Grid/hex-cell aggregation into a continuous risk surface",
            "Per-cell factor attribution on an interactive map",
        ],
        stack: [
            "Python",
            "GeoPandas",
            "Rasterio",
            "PostGIS",
            "FastAPI",
            "XGBoost",
            "Next.js",
            "Mapbox",
        ],
        links: { demo: null, video: null, repo: null, writeup: null },
    },
    {
        id: "dhara",
        name: "Dhara",
        flagship: false,
        stage: "building",
        kicker: "Energy siting decision intelligence",
        summary:
            "Geospatial decision-intelligence platform that ranks renewable-energy sites using solar resource, terrain, land, accessibility, and grid-infrastructure constraints.",
        tags: ["Geospatial", "Energy", "Infrastructure", "Decision Intelligence"],
        domains: ["Geospatial", "Energy"],
        competency: "Geospatial optimization + infrastructure decision support",
        detail:
            "Where Vanara predicts risk, Dhara makes a call. Given a region, it generates candidate locations for distributed energy infrastructure and ranks them under physical and infrastructure constraints — irradiance, slope, land suitability, road access, substation proximity. Every score decomposes into the factors that helped or hurt it, so a ranking can be argued with rather than trusted blindly.",
        pipeline: [
            "region selection",
            "constraint layers",
            "normalization",
            "weighted suitability",
            "candidate generation",
            "ranking",
            "factor explanation",
        ],
        capabilities: [
            "Multi-criteria suitability scoring across normalized layers",
            "Candidate site generation and ranking within a region",
            "Grid and substation proximity as a first-class constraint",
            "Factor-level breakdown behind every site score",
        ],
        scorecard: {
            total: 88,
            factors: [
                { label: "Solar resource", value: 92 },
                { label: "Terrain", value: 95 },
                { label: "Grid proximity", value: 87 },
                { label: "Land suitability", value: 83 },
                { label: "Road access", value: 78 },
            ],
        },
        stack: [
            "Python",
            "GeoPandas",
            "PostGIS",
            "Rasterio",
            "GDAL",
            "FastAPI",
            "Next.js",
        ],
        links: { demo: null, video: null, repo: null, writeup: null },
    },
    {
        id: "bansuriai",
        name: "BansuriAI",
        flagship: false,
        stage: "prototype",
        kicker: "Real-time audio ML",
        summary:
            "Real-time audio ML system that extracts MFCC and spectral features from flute performance to identify notes and Indian classical swaras.",
        tags: ["Signal Processing", "Audio ML", "MFCC", "Machine Learning"],
        domains: ["Signal Processing", "Machine Learning"],
        competency: "Digital signal processing + real-time audio ML",
        detail:
            "The one that came out of actually playing the instrument. Microphone audio is framed and windowed, taken into the frequency domain, and reduced to spectral features and MFCCs; a classifier maps those to the swara being played. The engineering interest is the path from raw pressure waves to a stable prediction fast enough to feel live.",
        pipeline: [
            "microphone input",
            "framing + windowing",
            "FFT / STFT",
            "spectral features",
            "MFCC extraction",
            "pitch estimation",
            "swara classification",
        ],
        capabilities: [
            "Frame-level windowing and short-time Fourier analysis",
            "MFCC and spectral feature extraction",
            "Pitch estimation from monophonic flute audio",
            "Classification across Sa, Re, Ga, Ma, Pa, Dha, Ni",
        ],
        swaras: ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"],
        stack: [
            "Python",
            "Librosa",
            "NumPy",
            "SciPy",
            "PyTorch",
            "FastAPI",
            "Web Audio API",
        ],
        links: { demo: null, video: null, repo: null, writeup: null },
    },
];
