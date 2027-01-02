import {
    Accessibility,
    Activity,
    Boxes,
    Cloud,
    Component,
    Container,
    Cpu,
    Database,
    DollarSign,
    Eye,
    FileCode2,
    Gauge,
    GitBranch,
    Globe,
    Layers,
    LayoutGrid,
    Lock,
    MousePointerClick,
    Network,
    Palette,
    PenTool,
    Radar,
    Server,
    Shield,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Terminal,
    TrendingUp,
    Users,
    Wifi,
    Workflow,
    Zap,
} from 'lucide-react';

/**
 * Unified Core Services registry for Callisto Software Solution (Pvt) Ltd.
 *
 * `showOnHome: true` controls which services appear in the Home.jsx Core Services grid
 * (strictly preserving the original 6 core services on the landing page),
 * while all entries—including `cloud-solutions` and `ui-ux-design`—resolve seamlessly on the shared ServiceDetail page.
 */
export const coreServices = [
    {
        id: 'web-systems',
        showOnHome: true,
        protocolCode: 'SYS_WEB_01',
        category: 'Enterprise Web Engineering',
        icon: Globe,
        title: 'Enterprise Web Systems',
        tagline: 'Resilient, high-throughput web platforms engineered for mission-critical enterprise operations.',
        desc: 'High-performance, scalable web platforms built with React.js, Laravel, and Java architectures for complex business needs.',
        overview:
            'Callisto Software Solution architects full-stack web ecosystems that combine ultra-responsive React interfaces with battle-tested Laravel and Java Spring Boot backends. Designed for horizontal scale, strict security compliance, and sub-100ms responsiveness under heavy enterprise load.',
        ctaLabel: 'INITIATE WEB ARCHITECTURE',
        stats: [
            { label: 'Availability SLA', val: '99.9%', detail: 'Multi-node failover' },
            { label: 'API Latency', val: '<100ms', detail: 'Edge-cached responses' },
            { label: 'Throughput', val: '10k+ RPS', detail: 'Horizontal autoscaling' },
            { label: 'Security Posture', val: 'OWASP L3', detail: 'Zero-trust verified' },
        ],
        capabilities: [
            {
                icon: Globe,
                title: 'SPA & Progressive Web Platforms',
                desc: 'Fluid, component-driven React architectures with code-splitting, SSR/hydration optimization, and accessibility compliance.',
                tags: ['React.js', 'Tailwind CSS', 'TypeScript'],
            },
            {
                icon: Server,
                title: 'Enterprise API & Microservices',
                desc: 'High-concurrency REST and GraphQL backbones built on Java Spring Boot and Laravel for complex domain workflows.',
                tags: ['Java Spring Boot', 'Laravel', 'REST / GraphQL'],
            },
            {
                icon: Database,
                title: 'High-Integrity Data Architecture',
                desc: 'Normalized relational schemas, read replicas, Redis caching layers, and point-in-time recovery pipelines.',
                tags: ['PostgreSQL', 'Redis', 'MySQL'],
            },
            {
                icon: ShieldCheck,
                title: 'Enterprise Auth & Governance',
                desc: 'Role-based access control (RBAC), SSO/OAuth2 integration, audit trails, and end-to-end encrypted data transport.',
                tags: ['OAuth2 / OIDC', 'RBAC', 'AES-256'],
            },
        ],
        deliverables: [
            { title: 'System Architecture & ERD Blueprint', desc: 'Complete component topology, API contracts, and relational schema documentation.' },
            { title: 'Production Frontend & Backend Codebase', desc: 'Modular, linted, version-controlled repositories with automated test suites.' },
            { title: 'Security Hardening & Audit Report', desc: 'OWASP Top 10 verification, rate limiting, CSRF/XSS guards, and SSL/TLS setup.' },
            { title: 'Deployment Playbook & SLA Handover', desc: 'Automated release workflows, staging parity, and 24/7 monitoring dashboards.' },
        ],
        advantages: [
            { icon: TrendingUp, title: 'Horizontal Scalability', desc: 'Decoupled services expand dynamically from hundreds to millions of concurrent users.' },
            { icon: ShieldCheck, title: 'Defense-in-Depth Security', desc: 'Encrypted storage, hardened gateways, and automated off-site backup snapshots.' },
            { icon: Gauge, title: 'Sub-100ms User Experience', desc: 'Optimized bundle delivery, query indexing, and multi-tier caching.' },
        ],
        roadmap: [
            { step: '01', title: 'Discovery & Architecture', desc: 'Domain modeling, API specification, and technical blueprint sign-off.' },
            { step: '02', title: 'UI/UX & Core Engineering', desc: 'Interactive design system paired with iterative Agile sprint execution.' },
            { step: '03', title: 'QA, Load & Security Audit', desc: 'Automated testing, stress benchmarking, and OWASP vulnerability checks.' },
            { step: '04', title: 'Production Launch & SLA', desc: 'Zero-downtime rollout, telemetry integration, and ongoing optimization.' },
        ],
        tech: [
            { name: 'React.js', category: 'Frontend' },
            { name: 'Laravel', category: 'Backend' },
            { name: 'Java Spring', category: 'Enterprise Core' },
            { name: 'PostgreSQL', category: 'Database' },
            { name: 'Redis', category: 'Caching' },
            { name: 'Nginx', category: 'Gateway' },
        ],
        codeFilename: 'enterprise_web_core.js',
        codeSnippet: `class EnterprisePlatform extends WebArchitecture {\n  constructor() {\n    this.frontend = "React.js";\n    this.backend = ["Laravel", "Java Spring"];\n    this.db = "PostgreSQL";\n  }\n  deploy() {\n    return this.scale("horizontal", { sla: "99.9%" });\n  }\n}`,
        faqs: [
            {
                q: 'Why use a hybrid of React, Laravel, and Java?',
                a: 'This hybrid approach allows us to leverage the specific strengths of each technology. React ensures a blazing-fast, highly interactive frontend user experience that feels like a native app. Laravel provides rapid development for standard backend logic, while Java Spring Boot handles heavy-duty enterprise processing tasks and multi-threading, ensuring unmatched stability and scalability for your most critical business operations.',
            },
            {
                q: 'How scalable is the system for future growth?',
                a: 'Our architecture is built on a modular microservices pattern, which allows for infinite horizontal scalability. By decoupling the frontend from the backend services, we can independently scale server resources based on traffic demands. Whether you have 100 users today or 10 million tomorrow, the system can expand dynamically without requiring a complete rewrite.',
            },
            {
                q: 'How do you handle database security and backups?',
                a: 'We implement defense-in-depth security strategies for all databases. This includes AES-256 encryption for data at rest and TLS 1.3 for data in transit. We also configure automated, redundant backups that are stored in geographically isolated locations, ensuring that your data can be fully restored to any point in time in the event of a critical failure.',
            },
        ],
        clientQuote: "The combination of React's speed and Java's reliability completely transformed our business workflow.",
        clientRole: 'Enterprise Operations Director',
    },
    {
        id: 'mobile-apps',
        showOnHome: true,
        protocolCode: 'SYS_MOB_02',
        category: 'Mobile Engineering',
        icon: Smartphone,
        title: 'Next-Gen Mobile Apps',
        tagline: 'Fluid 60 FPS cross-platform and native mobile experiences built for scale and hardware precision.',
        desc: 'Seamless cross-platform and native Android experiences using React Native to ensure dominance in the mobile market.',
        overview:
            'We craft resilient mobile applications with unified React Native codebases and native Android/iOS bridges—delivering silky animations, offline-first synchronization, biometric security, and effortless App Store and Play Store releases.',
        ctaLabel: 'INITIATE MOBILE BUILD',
        stats: [
            { label: 'Code Reuse', val: '90%', detail: 'Unified iOS & Android' },
            { label: 'Frame Rate', val: '60 FPS', detail: 'Native UI thread' },
            { label: 'Crash-Free Rate', val: '99.8%', detail: 'Automated telemetry' },
            { label: 'Time to Market', val: '40%', detail: 'Faster dual-platform ship' },
        ],
        capabilities: [
            {
                icon: Smartphone,
                title: 'Cross-Platform React Native',
                desc: 'Single unified codebase targeting iOS and Android with native gestures, smooth transitions, and shared business logic.',
                tags: ['React Native', 'TypeScript', 'Redux'],
            },
            {
                icon: Cpu,
                title: 'Native Hardware & Sensor Bridges',
                desc: 'Direct integration with GPS, BLE, NFC, camera pipelines, and biometric authentication via custom native modules.',
                tags: ['Android SDK', 'BLE / NFC', 'Biometrics'],
            },
            {
                icon: Zap,
                title: 'Real-Time & Offline-First Sync',
                desc: 'WebSocket messaging, push notifications, and resilient local caching that syncs seamlessly once reconnected.',
                tags: ['WebSockets', 'Firebase', 'SQLite'],
            },
            {
                icon: ShieldCheck,
                title: 'Store Compliance & Release Ops',
                desc: 'Automated Fastlane builds, certificate management, OTA updates, and App Store / Google Play review readiness.',
                tags: ['Fastlane', 'Play Store', 'App Store'],
            },
        ],
        deliverables: [
            { title: 'Interactive Prototype & Design Tokens', desc: 'Platform-adapted UI kits adhering to Apple HIG and Material Design standards.' },
            { title: 'Signed iOS & Android Release Builds', desc: 'Production-hardened IPA/AAB artifacts with ProGuard/obfuscation enabled.' },
            { title: 'Real-Time Crash & Analytics Wiring', desc: 'Crashlytics, performance traces, and user funnel telemetry out of the box.' },
            { title: 'Store Submission & CI/CD Pipeline', desc: 'End-to-end store listing setup, beta distribution channels, and release docs.' },
        ],
        advantages: [
            { icon: Zap, title: 'Native-Grade Fluidity', desc: 'Hardware-accelerated transitions and 60 FPS scrolling across mid-range and flagship devices.' },
            { icon: TrendingUp, title: '40% Lower Build Cost', desc: 'Shared core architecture accelerates feature velocity across both mobile ecosystems.' },
            { icon: Lock, title: 'Encrypted Local Storage', desc: 'Keychain/Keystore token vaulting, certificate pinning, and biometric lock.' },
        ],
        roadmap: [
            { step: '01', title: 'UX Wireframes & Flows', desc: 'User journey mapping, interactive prototypes, and device matrix planning.' },
            { step: '02', title: 'Core App & Native Modules', desc: 'Screen engineering, API integration, and hardware sensor bridges.' },
            { step: '03', title: 'Device Lab QA & Profiling', desc: 'Battery, memory, network-drop, and frame-rate profiling on real devices.' },
            { step: '04', title: 'Store Launch & OTA Support', desc: 'App Store/Play Store release, telemetry monitoring, and iterative updates.' },
        ],
        tech: [
            { name: 'React Native', category: 'Cross-Platform' },
            { name: 'Android SDK', category: 'Native' },
            { name: 'Redux Toolkit', category: 'State' },
            { name: 'Firebase', category: 'Realtime & Push' },
            { name: 'TypeScript', category: 'Language' },
            { name: 'REST / WS', category: 'Transport' },
        ],
        codeFilename: 'mobile_experience.jsx',
        codeSnippet: `const MobileExperience = () => {\n  const [platform] = usePlatform();\n\n  return (\n    <NativeView renderTo={platform}>\n      <SeamlessPerformance fps={60} offlineSync />\n    </NativeView>\n  );\n}`,
        faqs: [
            {
                q: 'Why choose React Native over pure Native development?',
                a: 'React Native allows us to build high-quality applications for both Android and iOS using a single unified codebase. This strategy reduces development time and costs by approximately 40% compared to building separate native apps. However, because it renders to native components, you still get the smooth performance and look-and-feel of a purely native application.',
            },
            {
                q: 'Can you implement complex hardware features like Bluetooth or NFC?',
                a: 'Absolutely. While React Native handles the UI and logic, we possess deep expertise in the Native Android SDK and iOS Bridge technologies. If your application requires direct access to specific hardware sensors, Bluetooth Low Energy (BLE), or NFC, we write custom native modules to bridge that gap seamlessly without compromising performance.',
            },
            {
                q: 'How do you handle App Store and Play Store submissions?',
                a: "We manage the entire end-to-end submission process for you, which can often be complex. This includes ensuring strict compliance with Apple's Human Interface Guidelines and Google's Material Design standards to prevent rejections. We also handle certificate management, provisioning profiles, and metadata optimization to ensure a smooth launch.",
            },
        ],
        clientQuote: 'Our app performs flawlessly on every device. The React Native solution was a game-changer.',
        clientRole: 'Product Lead, Mobility Platform',
    },
    {
        id: 'custom-soft',
        showOnHome: true,
        protocolCode: 'SYS_DESK_03',
        category: 'Desktop & Enterprise Automation',
        icon: Terminal,
        title: 'Custom Software & Desktop',
        tagline: 'Rock-solid, offline-capable desktop software engineered around your exact operational rules.',
        desc: 'Robust Java-based desktop applications and tailored software solutions engineered to automate your unique business logic.',
        overview:
            'From high-volume POS terminals and branch banking software to bespoke industrial control suites, Callisto engineers multi-threaded Java desktop platforms with deep peripheral integration, dynamic reporting, and zero-interruption offline resilience.',
        ctaLabel: 'INITIATE CUSTOM BUILD',
        stats: [
            { label: 'Workflow Automation', val: '100%', detail: 'Tailored rule engine' },
            { label: 'Offline Continuity', val: '24/7', detail: 'Local DB + cloud sync' },
            { label: 'Stability Tier', val: 'Enterprise', detail: 'JVM multi-threaded' },
            { label: 'Hardware Drivers', val: 'Custom', detail: 'POS, biometrics & serial' },
        ],
        capabilities: [
            {
                icon: Terminal,
                title: 'Bespoke Java Desktop Systems',
                desc: 'Cross-OS JavaFX and Swing enterprise applications built for heavy daily operational throughput.',
                tags: ['Java SE', 'JavaFX', 'Swing'],
            },
            {
                icon: Database,
                title: 'Offline-First Data & Cloud Sync',
                desc: 'Resilient local MySQL/SQLite persistence with conflict-safe cloud synchronization whenever online.',
                tags: ['MySQL', 'SQLite', 'Auto-Sync'],
            },
            {
                icon: Boxes,
                title: 'Hardware & Peripheral Bridges',
                desc: 'Direct integration with barcode scanners, thermal printers, biometric fingerprint readers, and legacy devices.',
                tags: ['Serial / USB', 'Biometrics', 'POS Hardware'],
            },
            {
                icon: FileCode2,
                title: 'Automated Reporting & Analytics',
                desc: 'Instant PDF/Excel financial reports, visual dashboards, and scheduled audit exports via JasperReports.',
                tags: ['JasperReports', 'JFreeChart', 'Audit Logs'],
            },
        ],
        deliverables: [
            { title: 'Signed Cross-Platform Installers', desc: 'Native Windows/Linux/macOS installers with bundled runtime and auto-updater.' },
            { title: 'Hardware Integration & Driver Suite', desc: 'Tested peripheral adapters for scanners, printers, and biometric terminals.' },
            { title: 'Custom Reporting Templates', desc: 'Branded receipts, management summaries, and financial reconciliation exports.' },
            { title: 'Operator Manual & On-Site Training', desc: 'Role-based user guides, backup procedures, and staff onboarding support.' },
        ],
        advantages: [
            { icon: ShieldCheck, title: 'Zero-Internet Dependency', desc: 'Critical branch and retail operations keep running smoothly through connectivity outages.' },
            { icon: Gauge, title: 'Multi-Threaded JVM Core', desc: 'Handles massive inventory catalogs and concurrent transactions without lag.' },
            { icon: Layers, title: 'Legacy Interoperability', desc: 'Custom API wrappers bridge modern software with existing enterprise infrastructure.' },
        ],
        roadmap: [
            { step: '01', title: 'Operational Audit', desc: 'Shadowing workflows, hardware inventory, and bottleneck identification.' },
            { step: '02', title: 'Core Engine & UI Build', desc: 'Java architecture, database schema, and high-speed operator interfaces.' },
            { step: '03', title: 'Hardware & Load Testing', desc: 'End-to-end validation with printers, scanners, and failover scenarios.' },
            { step: '04', title: 'Rollout & Staff Onboarding', desc: 'Branch deployment, data migration, and ongoing SLA maintenance.' },
        ],
        tech: [
            { name: 'Java SE', category: 'Core Runtime' },
            { name: 'JavaFX', category: 'Modern UI' },
            { name: 'Swing', category: 'Desktop UI' },
            { name: 'MySQL', category: 'Database' },
            { name: 'JasperReports', category: 'Reporting' },
            { name: 'Hibernate', category: 'ORM' },
        ],
        codeFilename: 'CustomSolution.java',
        codeSnippet: `public class CustomSolution {\n  public void automateWorkflow() {\n    // Tailored business logic\n    BusinessLogic logic = new BusinessLogic();\n    logic.optimize("Java Core");\n    System.out.println("Efficiency Max");\n  }\n}`,
        faqs: [
            {
                q: 'Why is Java the preferred choice for desktop applications?',
                a: "Java is the industry gold standard for enterprise desktop applications due to its 'Write Once, Run Anywhere' capability. It offers exceptional stability, superior memory management, and multi-threading support, making it ideal for complex, resource-intensive tasks that web applications simply cannot handle efficiently.",
            },
            {
                q: 'Can this software operate in an offline environment?',
                a: 'Yes, fully offline capability is a primary advantage of our custom desktop solutions. We design systems with robust local databases (like MySQL or SQLite) that allow your team to continue working without interruption during internet outages. Data is then automatically synchronized with the cloud once connectivity is restored.',
            },
            {
                q: 'Can you integrate the software with legacy hardware?',
                a: 'Certainly. Our Java-based solutions are engineered with high interoperability in mind. We can write custom drivers and API wrappers to communicate directly with legacy mainframes, industrial barcode scanners, manufacturing machinery, or proprietary hardware interfaces that modern off-the-shelf software often fails to detect.',
            },
        ],
        clientQuote: 'The custom Java software automated hours of manual data entry for us. Rock-solid and reliable.',
        clientRole: 'Branch Operations Manager',
    },
    {
        id: 'iot-solutions',
        showOnHome: true,
        protocolCode: 'SYS_IOT_04',
        category: 'Connected Hardware & Edge',
        icon: Wifi,
        title: 'Industrial IoT Solutions',
        tagline: 'Low-latency hardware telemetry and resilient edge-to-cloud industrial automation.',
        desc: 'Bridging hardware and cloud ecosystems for real-time remote monitoring, smart control, and data-driven connectivity.',
        overview:
            'Callisto bridges physical industrial assets with intelligent cloud control planes. Using lightweight MQTT brokers, hardened X.509 device identities, and edge-buffered gateways, we turn sensor fleets into real-time operational visibility.',
        ctaLabel: 'INITIATE IOT DEPLOYMENT',
        stats: [
            { label: 'Telemetry Latency', val: '<50ms', detail: 'MQTT edge routing' },
            { label: 'Fleet Capacity', val: 'Unlimited', detail: 'Elastic broker mesh' },
            { label: 'Edge Buffer', val: 'Zero Loss', detail: 'Offline store & forward' },
            { label: 'Device Security', val: 'X.509', detail: 'Mutual TLS 1.3 auth' },
        ],
        capabilities: [
            {
                icon: Wifi,
                title: 'Real-Time Sensor Telemetry',
                desc: 'Millisecond ingestion pipelines for temperature, vibration, energy, GPS, and production-line diagnostics.',
                tags: ['MQTT', 'WebSockets', 'AWS IoT Core'],
            },
            {
                icon: Cpu,
                title: 'Embedded Firmware & Gateways',
                desc: 'Efficient C/C++ and Python firmware for microcontrollers and edge gateways with local failover buffering.',
                tags: ['C / C++', 'ESP32 / Arduino', 'Edge Linux'],
            },
            {
                icon: Radar,
                title: 'Command & Control Dashboards',
                desc: 'Live SCADA-inspired web & desktop control panels with threshold alerts, actuation, and historical playback.',
                tags: ['Live Charts', 'Alert Engine', 'Remote Control'],
            },
            {
                icon: Lock,
                title: 'Zero-Trust Device Provisioning',
                desc: 'Hardware-level X.509 certificate provisioning, encrypted OTA firmware rollouts, and anomaly isolation.',
                tags: ['X.509', 'TLS 1.3', 'OTA Updates'],
            },
        ],
        deliverables: [
            { title: 'Embedded Firmware & Gateway Image', desc: 'Tested, memory-safe sensor acquisition firmware with watchdog recovery.' },
            { title: 'Cloud Ingestion & Time-Series Store', desc: 'High-throughput MQTT broker topology connected to scalable telemetry storage.' },
            { title: 'Live Operations Control Center', desc: 'Real-time monitoring dashboard with SMS/email/Discord threshold alerting.' },
            { title: 'Device Security & OTA Playbook', desc: 'Certificate lifecycle management and safe remote firmware update workflow.' },
        ],
        advantages: [
            { icon: Activity, title: 'Edge-Resilient Buffering', desc: 'Factory gateways store readings locally during outages and backfill chronologically.' },
            { icon: ShieldCheck, title: 'Tamper-Proof Telemetry', desc: 'Mutual TLS encryption and per-device certificates block rogue endpoints.' },
            { icon: TrendingUp, title: 'Predictive Maintenance Ready', desc: 'Clean time-series streams feed anomaly alerts before costly machine failures.' },
        ],
        roadmap: [
            { step: '01', title: 'Hardware & Protocol Spec', desc: 'Sensor selection, gateway sizing, and MQTT topic hierarchy design.' },
            { step: '02', title: 'Firmware & Edge Build', desc: 'Embedded C++/Python development with local buffering and fail-safes.' },
            { step: '03', title: 'Cloud Broker & Dashboard', desc: 'AWS IoT pipeline, time-series database, and real-time operator UI.' },
            { step: '04', title: 'Field Pilot & Fleet Scale', desc: 'On-site commissioning, stress testing, and fleet-wide OTA rollout.' },
        ],
        tech: [
            { name: 'MQTT', category: 'Messaging' },
            { name: 'AWS IoT', category: 'Cloud Broker' },
            { name: 'C / C++', category: 'Firmware' },
            { name: 'Python', category: 'Edge & Analytics' },
            { name: 'InfluxDB', category: 'Time-Series' },
            { name: 'TLS / X.509', category: 'Security' },
        ],
        codeFilename: 'edge_gateway.cpp',
        codeSnippet: `void setup() {\n  // Initialize IoT Sensors\n  IoT.connect(SSID, PASSWORD);\n  Sensor.begin(9600);\n}\n\nvoid loop() {\n  Data packet = Sensor.read();\n  Cloud.publish("industrial/monitor", packet);\n}`,
        faqs: [
            {
                q: 'How does the real-time remote monitoring architecture work?',
                a: 'We connect your industrial hardware sensors to the cloud using lightweight, low-latency protocols like MQTT. This transmits operational data in milliseconds to a central dashboard, allowing you to monitor critical metrics like temperature, pressure, machine health, and production output from anywhere in the world instantly.',
            },
            {
                q: 'What security measures protect the IoT network?',
                a: 'Security is the backbone of our IoT solutions. We implement device-level authentication using X.509 certificates and ensure all data transmission is encrypted via TLS 1.2+. This prevents unauthorized devices from connecting to your network and ensures that your sensitive operational data remains tamper-proof.',
            },
            {
                q: 'What happens if the internet connection is lost at the factory?',
                a: 'Our system is designed with edge computing resilience. The local gateway devices are programmed to buffer data locally during internet outages. Once connectivity is restored, the system automatically transmits the stored data to the cloud in chronological order, ensuring zero data loss and maintaining the integrity of your historical analytics.',
            },
        ],
        clientQuote: 'Real-time monitoring of our factory floor has reduced downtime by 25%.',
        clientRole: 'Plant Engineering Head',
    },
    {
        id: 'ai-solutions',
        showOnHome: true,
        protocolCode: 'SYS_AI_05',
        category: 'Applied Intelligence & ML',
        icon: Cpu,
        title: 'AI & Machine Learning',
        tagline: 'Explainable predictive intelligence and automated decision pipelines tailored to your data.',
        desc: 'Integrating intelligent algorithms to transform raw data into predictive insights and automated decision-making systems.',
        overview:
            'Callisto turns raw operational data into measurable competitive advantage. From demand forecasting and computer vision to custom LLM workflows and real-time inference APIs, we engineer transparent, production-ready AI systems.',
        ctaLabel: 'INITIATE AI PIPELINE',
        stats: [
            { label: 'Model Accuracy', val: '98.5%', detail: 'Validated benchmarks' },
            { label: 'Inference Speed', val: 'Real-time', detail: 'Low-latency APIs' },
            { label: 'Auditability', val: 'Explainable', detail: 'XAI attribution' },
            { label: 'Pipeline Ops', val: 'MLOps', detail: 'Automated drift checks' },
        ],
        capabilities: [
            {
                icon: TrendingUp,
                title: 'Predictive Analytics & Forecasting',
                desc: 'Demand forecasting, churn prediction, dynamic pricing, and anomaly detection trained on your operational data.',
                tags: ['Time-Series', 'Scikit-Learn', 'XGBoost'],
            },
            {
                icon: Cpu,
                title: 'Deep Learning & Computer Vision',
                desc: 'Custom neural networks for visual quality inspection, OCR document extraction, and intelligent classification.',
                tags: ['PyTorch', 'TensorFlow', 'OpenCV'],
            },
            {
                icon: Workflow,
                title: 'LLM Integration & Intelligent Agents',
                desc: 'Domain-grounded RAG assistants, document summarization, and workflow automation with strict data privacy.',
                tags: ['RAG', 'Vector DB', 'FastAPI'],
            },
            {
                icon: Activity,
                title: 'MLOps & Model Governance',
                desc: 'Automated retraining pipelines, drift monitoring, bias testing, and versioned model registries.',
                tags: ['MLflow', 'Docker', 'Monitoring'],
            },
        ],
        deliverables: [
            { title: 'Data Readiness & Feature Pipeline', desc: 'Cleaned, validated ETL workflows with reproducible feature engineering.' },
            { title: 'Trained & Benchmarked Model Suite', desc: 'Versioned model artifacts with precision/recall and explainability reports.' },
            { title: 'Production Inference Microservice', desc: 'Containerized REST/gRPC API ready to plug directly into your software.' },
            { title: 'Drift Monitoring & Retraining Guide', desc: 'Continuous accuracy tracking dashboards and scheduled refresh triggers.' },
        ],
        advantages: [
            { icon: Cpu, title: 'Transfer Learning Velocity', desc: 'Deliver accurate production results quickly even when starting with compact datasets.' },
            { icon: ShieldCheck, title: 'Explainable & Fair AI', desc: 'Transparent prediction attribution and bias audits keep decisions trustworthy.' },
            { icon: Zap, title: 'Seamless Product Embedding', desc: 'Models deploy directly inside your existing web, mobile, or ERP workflows.' },
        ],
        roadmap: [
            { step: '01', title: 'Data Audit & Framing', desc: 'Evaluating data quality, target KPIs, and high-ROI ML use cases.' },
            { step: '02', title: 'Modeling & Experimentation', desc: 'Feature engineering, model training, and explainability validation.' },
            { step: '03', title: 'API & MLOps Packaging', desc: 'Low-latency inference containerization, security guards, and load testing.' },
            { step: '04', title: 'Live Monitoring & Tuning', desc: 'Drift detection, feedback-loop capture, and continuous accuracy gains.' },
        ],
        tech: [
            { name: 'TensorFlow', category: 'Deep Learning' },
            { name: 'PyTorch', category: 'Neural Networks' },
            { name: 'Python', category: 'Core Language' },
            { name: 'Pandas', category: 'Data Engineering' },
            { name: 'FastAPI', category: 'Inference API' },
            { name: 'PostgreSQL / pgvector', category: 'Vector Store' },
        ],
        codeFilename: 'predictive_model.py',
        codeSnippet: `model = Sequential()\nmodel.add(Dense(64, activation='relu'))\n\n# Train predictive model\nmodel.fit(data, labels, epochs=100)\n\nprediction = model.predict(new_data)\nreturn prediction`,
        faqs: [
            {
                q: 'How can AI practically improve my business decision-making?',
                a: 'Our AI models analyze vast amounts of historical and real-time data to identify hidden patterns that human analysis might miss. By predicting future trends—such as inventory demand, equipment failure, or customer churn—we empower you to make proactive, data-driven decisions that directly impact your bottom line.',
            },
            {
                q: 'Do I need a massive dataset to get started with AI?',
                a: 'Not necessarily. While more data improves accuracy, we utilize techniques like Transfer Learning to leverage existing pre-trained models and fine-tune them for your specific niche. This allows us to deliver valuable predictive insights even with smaller initial datasets, which improves as your data grows.',
            },
            {
                q: 'Is the AI model transparent and free from bias?',
                a: "We prioritize 'Explainable AI' (XAI) in our development process. Instead of a 'black box,' we design models that provide reasoning behind their predictions. We also rigorously test datasets for inherent biases during the training phase to ensure that the automated decisions are fair, ethical, and reliable for your business context.",
            },
        ],
        clientQuote: 'The predictive insights provided by the AI model allowed us to optimize stock levels perfectly.',
        clientRole: 'Supply Chain Strategist',
    },
    {
        id: 'cyber-security',
        showOnHome: true,
        protocolCode: 'SYS_SEC_06',
        category: 'Offensive & Defensive Security',
        icon: Shield,
        title: 'Cyber Security',
        tagline: 'Military-grade penetration testing, threat fortification, and continuous digital defense.',
        desc: 'Military-grade vulnerability assessment, penetration testing, and digital fortification to protect your sensitive data.',
        overview:
            'Protect your infrastructure before adversaries probe it. Callisto delivers deep manual penetration testing, automated vulnerability scanning, zero-trust hardening, and rapid incident response playbooks tailored to modern web, API, and cloud estates.',
        ctaLabel: 'INITIATE SECURITY AUDIT',
        stats: [
            { label: 'Active Defense', val: '24/7', detail: 'Continuous threat watch' },
            { label: 'Encryption Tier', val: 'AES-256', detail: 'At rest & TLS 1.3' },
            { label: 'Coverage', val: 'Full-Stack', detail: 'Web, API & Network' },
            { label: 'Remediation SLA', val: 'Priority', detail: 'Actionable patch guides' },
        ],
        capabilities: [
            {
                icon: Shield,
                title: 'Penetration Testing (VAPT)',
                desc: 'Manual red-team exploitation across web apps, REST/GraphQL APIs, mobile clients, and internal networks.',
                tags: ['OWASP', 'Metasploit', 'Burp Suite'],
            },
            {
                icon: Radar,
                title: 'Vulnerability & Attack Surface Audits',
                desc: 'Deep enumeration of exposed endpoints, dependency CVEs, misconfigured headers, and privilege escalation paths.',
                tags: ['Kali Linux', 'Wireshark', 'CVE Scanning'],
            },
            {
                icon: Lock,
                title: 'Application & Infrastructure Hardening',
                desc: 'WAF rule tuning, zero-trust IAM policies, secret management, and encrypted network segmentation.',
                tags: ['Zero-Trust', 'WAF', 'TLS 1.3'],
            },
            {
                icon: ShieldCheck,
                title: 'Incident Response & Compliance',
                desc: 'Containment protocols, forensic log correlation, and readiness alignment for ISO 27001 and SOC 2.',
                tags: ['IRP Playbook', 'SIEM', 'Compliance'],
            },
        ],
        deliverables: [
            { title: 'Executive & Technical VAPT Report', desc: 'CVSS-scored vulnerability breakdown with reproducible proof-of-concept steps.' },
            { title: 'Prioritized Remediation Roadmap', desc: 'Developer-ready code patches, config fixes, and hardening checklists.' },
            { title: 'Verification Re-Test Certificate', desc: 'Post-fix validation confirming every critical and high finding is closed.' },
            { title: 'Incident Response Playbook (IRP)', desc: 'Clear containment, forensic logging, and recovery runbooks for your team.' },
        ],
        advantages: [
            { icon: ShieldCheck, title: 'Human-Led Exploitation', desc: 'Goes far beyond automated scanners to uncover complex business-logic flaws.' },
            { icon: Lock, title: 'Zero-Trust Hardening', desc: 'Eliminates lateral movement paths across applications, APIs, and databases.' },
            { icon: Activity, title: 'Rapid Containment Readiness', desc: 'Battle-tested runbooks shrink breach response time from days to minutes.' },
        ],
        roadmap: [
            { step: '01', title: 'Recon & Threat Modeling', desc: 'Mapping external attack surface, API endpoints, and critical data flows.' },
            { step: '02', title: 'Active Penetration Testing', desc: 'Controlled exploitation of auth, injection, business-logic, and network vectors.' },
            { step: '03', title: 'Reporting & Patch Guidance', desc: 'Delivering prioritized findings with concrete code & infrastructure fixes.' },
            { step: '04', title: 'Re-Test & Fortification', desc: 'Verifying every remediation and hardening monitoring/alerting defenses.' },
        ],
        tech: [
            { name: 'Kali Linux', category: 'Red Team OS' },
            { name: 'Metasploit', category: 'Exploitation' },
            { name: 'Wireshark', category: 'Packet Analysis' },
            { name: 'Python', category: 'Security Tooling' },
            { name: 'OWASP ZAP', category: 'AppSec' },
            { name: 'Cloudflare WAF', category: 'Edge Defense' },
        ],
        codeFilename: 'defense_protocol.js',
        codeSnippet: `if (vulnerabilityDetected) {\n  Firewall.activeBlock(ip);\n  Log.incident("Critical", timestamp);\n  Notify.admin("Breach Attempt Blocked");\n} else {\n  Monitor.continue();\n}`,
        faqs: [
            {
                q: 'What is included in a comprehensive vulnerability assessment?',
                a: 'Our assessment covers your entire digital footprint. We scan your networks, servers, web applications, and APIs for known weaknesses. Using industry-standard tools like Kali Linux and Metasploit, we identify outdated software, weak configurations, and open ports, providing you with a prioritized roadmap to fix them before hackers exploit them.',
            },
            {
                q: 'How often should we perform penetration testing?',
                a: "We strongly recommend conducting a full penetration test at least annually, or immediately after any significant changes to your infrastructure. Regular testing ensures that new features haven't introduced security loopholes and that your defenses remain robust against the constantly evolving landscape of cyber threats.",
            },
            {
                q: 'What is your incident response protocol if a breach occurs?',
                a: 'We believe in proactive preparation. We help you establish a dedicated Incident Response Plan (IRP). In the event of a detected threat, our systems trigger immediate containment protocols to isolate affected segments, followed by forensic analysis to identify the source, and a rapid recovery process to restore operations with minimal downtime.',
            },
        ],
        clientQuote: 'We finally sleep soundly knowing our sensitive client data is protected by top-tier security protocols.',
        clientRole: 'Chief Information Security Officer',
    },
    {
        id: 'cloud-solutions',
        showOnHome: false,
        protocolCode: 'SYS_CLD_07',
        category: 'Cloud Infrastructure & DevOps',
        icon: Cloud,
        title: 'Cloud Solutions',
        tagline: 'Self-healing, multi-cloud infrastructure, automated DevOps pipelines, and FinOps-tuned reliability at enterprise scale.',
        desc: 'Enterprise-grade cloud architecture, zero-downtime migration, Kubernetes orchestration, CI/CD automation, and FinOps cost optimization across AWS, Azure, and Google Cloud.',
        overview:
            'Callisto Software Solution designs, migrates, and operates high-availability cloud ecosystems engineered for speed, resilience, and predictable spend. Whether transitioning legacy workloads with zero downtime, orchestrating containerized microservices on Kubernetes, or automating multi-cloud deployments with Infrastructure as Code, our cloud engineers turn infrastructure into a durable competitive advantage.',
        ctaLabel: 'INITIATE CLOUD ARCHITECTURE',
        stats: [
            { label: 'Multi-AZ Uptime', val: '99.99%', detail: 'Auto-healing failover' },
            { label: 'Avg. Cost Savings', val: '40%', detail: 'FinOps rightsizing' },
            { label: 'Edge Latency', val: '<25ms', detail: 'Global CDN routing' },
            { label: 'Release Velocity', val: '10x', detail: 'Automated CI/CD' },
        ],
        capabilities: [
            {
                icon: Cloud,
                title: 'Cloud Architecture & Migration',
                desc: 'Zero-downtime lift-and-shift, workload re-architecting, Well-Architected landing zones, and phased database migration from on-premise to cloud.',
                tags: ['Landing Zones', 'Zero-Downtime', 'Database Migration'],
            },
            {
                icon: GitBranch,
                title: 'DevOps & CI/CD Pipelines',
                desc: 'End-to-end GitOps delivery pipelines with automated testing, security gates, artifact signing, and blue-green or canary production rollouts.',
                tags: ['GitHub Actions', 'GitLab CI', 'ArgoCD'],
            },
            {
                icon: Container,
                title: 'Containerization (Docker & Kubernetes)',
                desc: 'Production-hardened Docker images, EKS/AKS/GKE cluster orchestration, Helm charts, horizontal pod autoscaling, and resilient service meshes.',
                tags: ['Docker', 'Kubernetes', 'Helm Charts'],
            },
            {
                icon: Zap,
                title: 'Serverless & Microservices',
                desc: 'Event-driven microservices using AWS Lambda, Cloud Functions, API Gateways, and managed queues for instant elastic scale with zero idle overhead.',
                tags: ['AWS Lambda', 'API Gateway', 'Event-Driven'],
            },
            {
                icon: Network,
                title: 'Multi-Cloud & Hybrid Infrastructure',
                desc: 'Vendor-resilient deployments spanning AWS, Microsoft Azure, and Google Cloud Platform codified with Terraform and cross-region disaster recovery.',
                tags: ['AWS', 'Azure', 'Google Cloud', 'Terraform'],
            },
            {
                icon: DollarSign,
                title: 'Cloud Security, Monitoring & Cost Optimization',
                desc: 'Zero-trust IAM, encrypted VPC networking, Prometheus & Grafana full-stack observability, SIEM alerting, and continuous FinOps spend reduction.',
                tags: ['Zero-Trust IAM', 'Prometheus / Grafana', 'FinOps'],
            },
        ],
        deliverables: [
            { title: 'Infrastructure-as-Code (IaC) Repository', desc: 'Modular, version-controlled Terraform modules for reproducible dev, staging, and production environments.' },
            { title: 'Multi-AZ High-Availability Blueprint', desc: 'Network topology, VPC isolation, failover architecture, and disaster recovery (RPO/RTO) specifications.' },
            { title: 'Automated CI/CD Release Pipelines', desc: 'Zero-downtime deployment workflows with automated build, test, SAST security scan, and instant rollback.' },
            { title: 'Observability & Alerting Stack', desc: 'Real-time Prometheus/Grafana metrics, centralized log aggregation, and SLA anomaly alerts.' },
            { title: 'Cloud Security & Compliance Hardening', desc: 'Least-privilege IAM roles, KMS encryption, WAF rules, and automated secret rotation.' },
            { title: 'FinOps Cost-Optimization Playbook', desc: 'Workload rightsizing, spot/reserved capacity strategy, and live budget anomaly guardrails.' },
        ],
        advantages: [
            { icon: TrendingUp, title: 'Elastic Auto-Scaling', desc: 'Absorb 10x traffic spikes seamlessly while automatically scaling down during off-peak hours.' },
            { icon: ShieldCheck, title: 'Zero-Trust Cloud Security', desc: 'Private subnets, KMS encryption, WAF shields, and continuous compliance posture checks.' },
            { icon: DollarSign, title: 'FinOps Spend Control', desc: 'Eliminate idle compute waste and trim monthly cloud bills by up to 40% without sacrificing speed.' },
        ],
        roadmap: [
            { step: '01', title: 'Cloud Readiness & Architecture', desc: 'Workload inventory, TCO/FinOps modeling, and Well-Architected target blueprint.' },
            { step: '02', title: 'IaC Landing Zone & Security', desc: 'Provisioning Terraform VPCs, IAM boundaries, Kubernetes clusters, and secret vaults.' },
            { step: '03', title: 'Migration & CI/CD Automation', desc: 'Phased zero-downtime data/app cutover backed by automated blue-green pipelines.' },
            { step: '04', title: 'Observability, SRE & FinOps', desc: '24/7 telemetry dashboards, chaos/failover drills, and ongoing cloud cost optimization.' },
        ],
        tech: [
            { name: 'AWS', category: 'Cloud Provider' },
            { name: 'Microsoft Azure', category: 'Cloud Provider' },
            { name: 'Google Cloud', category: 'Cloud Provider' },
            { name: 'Docker', category: 'Containers' },
            { name: 'Kubernetes', category: 'Orchestration' },
            { name: 'Terraform', category: 'IaC' },
            { name: 'GitHub Actions', category: 'CI/CD' },
            { name: 'Prometheus & Grafana', category: 'Observability' },
            { name: 'Cloudflare', category: 'Edge & WAF' },
            { name: 'HashiCorp Vault', category: 'Secrets & Security' },
        ],
        codeFilename: 'callisto_cloud.tf',
        codeSnippet: `module "callisto_cluster" {\n  source     = "@callisto/cloud-core"\n  providers  = ["aws", "azure", "gcp"]\n  orchestrator = "kubernetes"\n  high_availability = true\n  autoscale  = { min = 3, max = 50, target_cpu = 65 }\n  finops_guardrails = "strict"\n  zero_trust_iam    = true\n}`,
        faqs: [
            {
                q: 'Can you migrate our existing infrastructure to the cloud without downtime?',
                a: 'Yes. We execute phased, zero-downtime migrations using continuous database replication, blue-green traffic switching, and canary cutovers. Before directing live traffic to the cloud, we run full parity, latency, and rollback drills so your customers experience zero interruption.',
            },
            {
                q: 'Do you support AWS, Microsoft Azure, Google Cloud, or multi-cloud setups?',
                a: 'We engineer across AWS, Microsoft Azure, and Google Cloud Platform—as well as hybrid on-premise + cloud architectures. By codifying infrastructure with Terraform and containerizing workloads with Docker and Kubernetes, we keep your architecture portable and protect you from unnecessary vendor lock-in.',
            },
            {
                q: 'How does Callisto optimize and control recurring cloud costs?',
                a: 'We embed FinOps governance from day one: rightsizing compute instances, enforcing autoscaling policies, leveraging Spot/Savings Plans for predictable workloads, setting automated storage lifecycle tiers, and configuring real-time billing anomaly alerts—typically reducing cloud spend by 30% to 40%.',
            },
            {
                q: 'How do you secure workloads and monitor reliability post-launch?',
                a: 'Every environment is provisioned with private VPC subnets, least-privilege IAM roles, KMS encryption at rest, TLS 1.3 in transit, WAF edge rules, and automated secret management. We pair this with Prometheus, Grafana, and centralized structured logging so anomalies trigger instant alerts before they impact uptime.',
            },
        ],
        clientQuote: 'Callisto migrated our mission-critical workloads to a Kubernetes multi-cloud architecture with zero downtime and cut our monthly cloud spend by 38%.',
        clientRole: 'VP of Infrastructure, Enterprise SaaS',
    },
    {
        id: 'ui-ux-design',
        showOnHome: false,
        protocolCode: 'SYS_UX_08',
        category: 'Product Design & Experience',
        icon: Palette,
        title: 'UI/UX Design',
        tagline: 'User-centered, conversion-focused interfaces and scalable design systems crafted for effortless digital experiences.',
        desc: 'Research-backed user experience engineering, interactive prototyping, scalable Figma design systems, and WCAG-accessible web & mobile UI design.',
        overview:
            'Callisto Software Solution blends behavioral user research with precision visual craft to design interfaces that feel intuitive from the very first click. From information architecture and clickable prototypes to tokenized component libraries engineered for seamless Tailwind CSS and React handoff, we turn complex software workflows into high-converting, memorable products.',
        ctaLabel: 'INITIATE UI/UX DESIGN',
        stats: [
            { label: 'Conversion Lift', val: '+42%', detail: 'Frictionless user flows' },
            { label: 'Accessibility', val: 'WCAG AA', detail: 'Inclusive contrast & focus' },
            { label: 'Dev Handoff', val: '3x', detail: 'Tokenized UI libraries' },
            { label: 'Usability Score', val: '98%', detail: 'Validated task success' },
        ],
        capabilities: [
            {
                icon: Users,
                title: 'User Research & Personas',
                desc: 'Stakeholder workshops, user interviews, competitive teardown audits, empathy mapping, and behavioral personas grounded in real customer insights.',
                tags: ['User Interviews', 'Personas', 'Journey Maps'],
            },
            {
                icon: LayoutGrid,
                title: 'Wireframing & Information Architecture',
                desc: 'Clear navigation hierarchies, content taxonomy, low-to-mid fidelity user flows, and edge-case state mapping before a single pixel is styled.',
                tags: ['Site Maps', 'User Flows', 'Wireframes'],
            },
            {
                icon: MousePointerClick,
                title: 'Interactive Prototyping',
                desc: 'Clickable, motion-rich prototypes with realistic micro-interactions and responsive breakpoints to validate flows early with stakeholders and users.',
                tags: ['Figma Prototypes', 'Framer', 'Micro-Interactions'],
            },
            {
                icon: Component,
                title: 'Design Systems & Component Libraries',
                desc: 'Tokenized color, typography, spacing, and reusable component architectures synced directly with Storybook and Tailwind CSS for long-term consistency.',
                tags: ['Design Tokens', 'Storybook', 'Figma Variables'],
            },
            {
                icon: Smartphone,
                title: 'Web & Mobile App UI Design',
                desc: 'High-impact responsive web platforms, enterprise dashboards, and native iOS/Android interfaces aligned with Apple HIG and Material Design.',
                tags: ['Responsive Web', 'iOS / Android UI', 'Dark & Light Modes'],
            },
            {
                icon: Accessibility,
                title: 'Usability Testing & Accessibility (WCAG)',
                desc: 'Moderated usability sessions, heatmap/funnel analysis, keyboard navigation audits, screen-reader support, and WCAG 2.1 AA compliance checks.',
                tags: ['WCAG 2.1 AA', 'Usability Testing', 'A11y Audits'],
            },
        ],
        deliverables: [
            { title: 'UX Research & Persona Dossier', desc: 'Synthesized user insights, pain-point matrix, competitive benchmarks, and end-to-end journey maps.' },
            { title: 'Information Architecture & Wireframe Kit', desc: 'Annotated user flows, sitemaps, and responsive wireframe layouts covering empty, loading, and error states.' },
            { title: 'Interactive High-Fidelity Prototype', desc: 'Shareable Figma & Framer prototype with realistic transitions ready for stakeholder sign-off and user testing.' },
            { title: 'Scalable Design System & Tokens', desc: 'Reusable component library with Figma variables, typography scales, elevation tokens, and usage guidelines.' },
            { title: 'Developer-Ready UI Handoff Specs', desc: 'Inspectable redlines, SVG/asset bundles, Tailwind CSS token mappings, and Storybook documentation.' },
            { title: 'Usability & WCAG Accessibility Report', desc: 'Task-completion test findings, contrast verification, focus-state specs, and prioritized UX refinements.' },
        ],
        advantages: [
            { icon: Sparkles, title: 'Conversion-Focused Clarity', desc: 'Visual hierarchy and friction-free onboarding turn first-time visitors into retained users.' },
            { icon: PenTool, title: 'Zero-Friction Dev Handoff', desc: 'Design tokens and component variants mirror production code, cutting frontend build cycles.' },
            { icon: Eye, title: 'Accessible by Default', desc: 'WCAG-compliant typography, contrast ratios, and keyboard focus states serve every user seamlessly.' },
        ],
        roadmap: [
            { step: '01', title: 'Research & Discovery', desc: 'User interviews, business KPI alignment, persona modeling, and UX audit.' },
            { step: '02', title: 'IA & Wireframing', desc: 'Information architecture, core user journeys, and structural wireframe sign-off.' },
            { step: '03', title: 'Visual UI & Prototyping', desc: 'Brand-aligned high-fidelity screens, motion prototypes, and tokenized design system.' },
            { step: '04', title: 'Usability QA & Handoff', desc: 'User testing, WCAG 2.1 AA audit, and developer-ready Figma/Storybook delivery.' },
        ],
        tech: [
            { name: 'Figma', category: 'UI & Prototyping' },
            { name: 'Adobe XD', category: 'Interface Design' },
            { name: 'Framer', category: 'Interactive Motion' },
            { name: 'Tailwind CSS', category: 'Design-to-Code' },
            { name: 'Storybook', category: 'Component Docs' },
            { name: 'Design Tokens', category: 'System Variables' },
            { name: 'WCAG 2.1 AA', category: 'Accessibility' },
            { name: 'Hotjar & Maze', category: 'Usability Testing' },
        ],
        codeFilename: 'design_tokens.json',
        codeSnippet: `{\n  "system": "@callisto/design-tokens",\n  "theme": { "surface": "#050505", "accent": "#DC2626" },\n  "accessibility": "WCAG-2.1-AA",\n  "components": ["Button", "Modal", "DataGrid", "Nav"],\n  "handoff": ["Figma Variables", "Tailwind CSS", "Storybook"]\n}`,
        faqs: [
            {
                q: 'How does Callisto ensure UI/UX designs translate cleanly into production code?',
                a: 'Our designers work directly alongside frontend engineers from day one. Every screen is constructed using Auto Layout, Figma Variables, and standardized Design Tokens mapped to Tailwind CSS and Storybook components—eliminating guesswork and cutting implementation drift.',
            },
            {
                q: 'Can you redesign an existing product without disrupting current users?',
                a: 'Yes. We begin with a heuristic UX audit, funnel analysis, and moderated user testing to pinpoint high-friction screens. From there, we deliver phased visual and workflow upgrades backed by interactive prototypes so your team can validate improvements before shipping.',
            },
            {
                q: 'Do you design for both web applications and native mobile apps?',
                a: 'Absolutely. We craft responsive web platforms, complex SaaS/enterprise dashboards, and native iOS and Android experiences following Apple Human Interface Guidelines and Material Design standards—complete with adaptive dark/light themes and touch-friendly ergonomics.',
            },
            {
                q: 'How is accessibility (WCAG) incorporated into your design process?',
                a: 'Accessibility is built into our design system tokens rather than bolted on at the end. We verify color contrast ratios, scalable typography, clear focus indicators, logical tab order, and screen-reader hierarchy against WCAG 2.1 AA criteria across every component.',
            },
        ],
        clientQuote: 'Callisto completely reimagined our SaaS onboarding and dashboard UX—user task completion jumped immediately and our frontend team ships twice as fast with the new design system.',
        clientRole: 'Head of Product, FinTech Platform',
    },
];

/**
 * Only the original 6 Core Services displayed on Home.jsx.
 */
export const homeCoreServices = coreServices.filter((service) => service.showOnHome);

/**
 * Lookup map by service slug/id for instant resolution on ServiceDetail.
 */
export const servicesById = Object.fromEntries(
    coreServices.map((service) => [service.id, service])
);

export function getServiceById(id) {
    return servicesById[id] || coreServices[0];
}
