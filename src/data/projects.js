import {
    Cpu,
    Gem,
    Landmark,
    MapPin,
    MessageSquare,
    PlayCircle,
    ShoppingCart,
    Store,
    Terminal,
} from 'lucide-react';

/**
 * Unified Portfolio Projects Case Study Registry for Callisto Software Solution (Pvt) Ltd.
 * Powers ProjectDetail.jsx with comprehensive architectural case-study content while preserving
 * all existing project IDs/slugs and media assets.
 */
export const projectsData = [
    {
        id: 'e-buy',
        slug: 'e-buy',
        protocolCode: 'PRJ_COM_01',
        title: 'E-BUY',
        category: 'E-Commerce Platform',
        client: 'Retail Corp Ltd.',
        industry: 'Consumer Electronics Retail',
        duration: '3 Months',
        role: 'Full-Stack Architecture & Delivery',
        status: 'Production',
        year: '2024',
        icon: ShoppingCart,
        summary:
            'High-concurrency consumer electronics commerce platform featuring real-time inventory locking, secure multi-gateway checkout, and a live operations command dashboard.',
        overview:
            'E-Buy is a comprehensive electronic goods e-commerce platform designed to handle high-volume transactions. It features a dynamic cart management system, secure payment gateway integrations, and a custom admin dashboard for real-time inventory tracking.',
        overviewParagraphs: [
            'Retail Corp Ltd. needed to unify fragmented retail electronics sales into a single, high-converting digital storefront capable of withstanding seasonal flash sales without overselling limited-stock SKUs.',
            'Callisto Software Solution engineered E-Buy from the ground up with transactional inventory reservations, sub-second catalog filtering, encrypted checkout pipelines, and an executive analytics console giving warehouse and merchandising teams real-time control.',
        ],
        challenge: {
            headline: 'Eliminating Overselling & Checkout Drop-Off Under Peak Load',
            summary:
                'Legacy store workflows suffered from stale inventory counts during high-traffic promotions, slow multi-attribute searches across thousands of SKUs, and a clunky multi-step checkout that eroded conversion rates.',
            points: [
                'Concurrent buyers frequently claimed the same last-in-stock electronics SKU due to uncoordinated inventory updates.',
                'Unindexed product tables caused 3+ second delays when filtering by brand, specifications, and price range.',
                'Manual order reconciliation between payment gateways and warehouse fulfillment introduced costly shipping delays.',
            ],
        },
        solution: {
            headline: 'Transactional Commerce Core & Dynamic Checkout Engine',
            summary:
                'We architected a modular PHP & RESTful API commerce engine backed by an indexed MySQL schema, optimistic stock locking, and an asynchronous order fulfillment workflow.',
            points: [
                'Implemented atomic row-level stock reservation at checkout to guarantee zero overselling during flash-sale spikes.',
                'Built a composite-indexed search & faceted filtering layer delivering instant catalog queries under 120ms.',
                'Delivered a streamlined single-screen cart-to-Stripe checkout flow paired with real-time webhook order reconciliation.',
            ],
        },
        metrics: [
            { val: '99.95', suffix: '%', label: 'Checkout Uptime', detail: 'Zero flash-sale outages' },
            { val: '42', suffix: '%', label: 'Conversion Lift', detail: 'Streamlined cart flow' },
            { val: '<120', suffix: 'ms', label: 'Catalog Search', detail: 'Indexed faceted queries' },
            { val: '0', suffix: '', label: 'Stock Conflicts', detail: 'Atomic SKU locking' },
        ],
        capabilities: [
            {
                title: 'Real-Time Inventory Sync',
                desc: 'Atomic stock reservations automatically decrement, hold, and release SKU quantities across concurrent checkout sessions.',
                tag: 'Inventory Core',
            },
            {
                title: 'Secure Stripe Checkout',
                desc: 'PCI-aligned tokenized payment flow with 3D Secure verification, automated receipt dispatch, and idempotent webhooks.',
                tag: 'Payments',
            },
            {
                title: 'Dynamic Cart Management',
                desc: 'Persistent cross-session shopping cart with live subtotal calculation, promo code validation, and instant stock alerts.',
                tag: 'Storefront UX',
            },
            {
                title: 'Admin Analytics Dashboard',
                desc: 'Live KPI telemetry covering daily revenue, low-stock thresholds, fulfillment queues, and category margin breakdowns.',
                tag: 'Operations',
            },
            {
                title: 'Faceted Spec Filtering',
                desc: 'Multi-attribute electronics discovery by brand, warranty tier, ratings, and price brackets with instant UI updates.',
                tag: 'Discovery',
            },
            {
                title: 'Order Lifecycle Tracking',
                desc: 'End-to-end customer order timeline from payment confirmation and warehouse dispatch to final courier delivery.',
                tag: 'Fulfillment',
            },
        ],
        tech: ['PHP', 'JavaScript', 'MySQL', 'Bootstrap', 'RESTful APIs'],
        architectureStack: [
            {
                layer: 'Frontend & UI',
                items: [
                    { name: 'JavaScript (ES6+)', role: 'Dynamic cart state & async catalog filtering' },
                    { name: 'Bootstrap & Custom CSS', role: 'Responsive storefront & admin grid system' },
                ],
            },
            {
                layer: 'Backend & APIs',
                items: [
                    { name: 'PHP 8', role: 'Modular MVC commerce core & order engine' },
                    { name: 'RESTful APIs', role: 'Decoupled storefront, cart, and webhook endpoints' },
                ],
            },
            {
                layer: 'Data & Payments',
                items: [
                    { name: 'MySQL', role: 'ACID-compliant transactions & composite SKU indexing' },
                    { name: 'Stripe Gateway', role: 'Tokenized checkout & automated reconciliation' },
                ],
            },
        ],
        features: [
            'Real-time Inventory Sync',
            'Secure Stripe Checkout',
            'Dynamic Cart Management',
            'Admin Analytics Dashboard',
        ],
        images: [
            'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Consumer electronics storefront & dynamic discovery experience',
            'Hardware catalog architecture with high-speed faceted filtering',
            'Streamlined checkout & real-time order fulfillment pipeline',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'chatme',
        slug: 'chatme',
        protocolCode: 'PRJ_MSG_02',
        title: 'ChatMe',
        category: 'Messaging Application',
        client: 'StartUp Inc.',
        industry: 'Real-Time Communications',
        duration: '4 Months',
        role: 'Cross-Platform Mobile & Realtime Backend',
        status: 'Production',
        year: '2024',
        icon: MessageSquare,
        summary:
            'Cross-platform mobile messaging application delivering sub-50ms WebSocket message sync, end-to-end encryption, and rich media sharing at 60 FPS.',
        overview:
            'A cross-platform mobile messaging application engineered for seamless real-time communication. ChatMe utilizes WebSockets for instant message delivery, end-to-end encryption for security, and a highly responsive UI built with React Native.',
        overviewParagraphs: [
            'StartUp Inc. set out to launch a privacy-first messaging platform combining consumer-grade speed with enterprise security across both Android and iOS without maintaining two separate engineering teams.',
            'Callisto architected ChatMe using a unified React Native & TypeScript mobile client connected to a persistent Java WebSocket gateway—delivering instant typing indicators, read receipts, offline message queuing, and encrypted attachments seamlessly.',
        ],
        challenge: {
            headline: 'Sub-50ms Delivery & Offline Resilience on Unstable Mobile Networks',
            summary:
                'Polling-based chat architectures drained mobile batteries, dropped messages during cellular handoffs, and struggled to maintain smooth 60 FPS scrolling in media-heavy group threads.',
            points: [
                'Frequent 4G/Wi-Fi network transitions caused duplicate messages or broken socket sessions without clean recovery.',
                'Rendering long conversation histories with inline images and voice clips caused frame drops on mid-range Android devices.',
                'Strict privacy expectations required strong transport and payload encryption without slowing down real-time search.',
            ],
        },
        solution: {
            headline: 'Persistent WebSocket Mesh & Optimistic Local-First UI',
            summary:
                'We built a resilient bidirectional Java WebSocket broker paired with optimistic UI updates, encrypted local caching, and exponential-backoff reconnection logic.',
            points: [
                'Engineered stateful WebSocket sessions with sequence-ID deduplication so queued offline messages sync cleanly on reconnect.',
                'Implemented virtualized list rendering in React Native + TypeScript to hold a locked 60 FPS across thousands of messages.',
                'Added end-to-end payload encryption and chunked asynchronous media uploads with real-time delivery receipts.',
            ],
        },
        metrics: [
            { val: '<45', suffix: 'ms', label: 'Message Latency', detail: 'Persistent WebSockets' },
            { val: '60', suffix: ' FPS', label: 'Scroll Fluidity', detail: 'Virtualized native lists' },
            { val: '99.9', suffix: '%', label: 'Delivery Rate', detail: 'Offline queue + retry' },
            { val: '92', suffix: '%', label: 'Code Reuse', detail: 'Unified iOS & Android' },
        ],
        capabilities: [
            {
                title: 'Real-Time Messaging (WebSockets)',
                desc: 'Full-duplex persistent channels supporting instant delivery, live presence indicators, and typing telemetry.',
                tag: 'Realtime Core',
            },
            {
                title: 'End-to-End Encryption',
                desc: 'Client-side cryptographic protection ensuring private conversations remain unreadable in transit and storage.',
                tag: 'Security',
            },
            {
                title: 'Rich Media File Sharing',
                desc: 'Compressed image, document, and audio uploads with progressive previews and resumable transfer states.',
                tag: 'Media Engine',
            },
            {
                title: 'Instant Push Notifications',
                desc: 'Low-latency background wake alerts with rich reply actions and smart mute rules per conversation.',
                tag: 'Engagement',
            },
            {
                title: 'Offline-First Queueing',
                desc: 'Messages composed without connectivity persist locally and flush automatically in exact chronological order.',
                tag: 'Resilience',
            },
            {
                title: 'Cross-Platform Unified UI',
                desc: 'Platform-adaptive gestures, dark-mode aesthetics, and fluid transitions across Android and iOS.',
                tag: 'Mobile UX',
            },
        ],
        tech: ['React Native', 'TypeScript', 'Java', 'WebSockets', 'MySQL'],
        architectureStack: [
            {
                layer: 'Mobile Client',
                items: [
                    { name: 'React Native', role: 'Unified iOS & Android native component rendering' },
                    { name: 'TypeScript', role: 'Type-safe message schemas & state management' },
                ],
            },
            {
                layer: 'Realtime Backend',
                items: [
                    { name: 'Java', role: 'High-concurrency socket broker & auth services' },
                    { name: 'WebSockets', role: 'Full-duplex low-latency message transport' },
                ],
            },
            {
                layer: 'Persistence & Security',
                items: [
                    { name: 'MySQL', role: 'Indexed user profiles, threads, and encrypted history' },
                    { name: 'E2E Crypto Layer', role: 'TLS 1.3 transport + encrypted message payloads' },
                ],
            },
        ],
        features: [
            'Real-time Messaging (WebSockets)',
            'End-to-End Encryption',
            'Media File Sharing',
            'Push Notifications',
        ],
        images: [
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Seamless cross-team collaboration powered by ChatMe',
            'Low-latency mobile messaging UX engineered for daily reliability',
            'Encrypted real-time communication across mobile devices',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'smart-auto-bot',
        slug: 'smart-auto-bot',
        protocolCode: 'PRJ_IOT_03',
        title: 'Smart Auto-Bot',
        category: 'Hardware & IoT',
        client: 'Tech Education Board',
        industry: 'Robotics & STEM Automation',
        duration: '2 Months',
        role: 'Embedded Firmware & Desktop Control UI',
        status: 'Deployed',
        year: '2024',
        icon: Cpu,
        summary:
            'Autonomous obstacle-avoiding robotic platform paired with a low-latency Java desktop command console for live Bluetooth telemetry and manual override.',
        overview:
            'An autonomous, obstacle-avoiding robotic vehicle integrated with a custom Java-based desktop control interface. The system allows users to manually override the robot\'s autonomous mode via a Bluetooth connection for precision control and sensor data monitoring.',
        overviewParagraphs: [
            'The Tech Education Board required a dependable, hands-on robotics demonstration unit capable of navigating complex indoor courses autonomously while exposing real-time sensor telemetry to instructors and students.',
            'Callisto engineered deterministic C++ microcontroller firmware for the Arduino chassis and paired it with a custom multi-threaded Java Swing desktop workstation communicating over Bluetooth Serial—supporting instant autonomous-to-manual handoff and live ultrasonic distance visualization.',
        ],
        challenge: {
            headline: 'Real-Time Obstacle Avoidance Without Blocking Telemetry Streams',
            summary:
                'Naive embedded loops froze motor reflexes whenever serial telemetry packets were transmitted, while erratic ultrasonic echoes caused jittery steering behavior.',
            points: [
                'Blocking sensor reads introduced dangerous reaction delays at higher motor speeds.',
                'Raw ultrasonic readings suffered from sporadic acoustic noise, triggering false obstacle stops.',
                'Desktop operators needed zero-lag manual override capability with instant emergency-stop safety.',
            ],
        },
        solution: {
            headline: 'Non-Blocking Embedded Loop & Bidirectional Java Telemetry Console',
            summary:
                'We wrote a non-blocking C++ state machine with median echo filtering on Arduino, bridged to a multi-threaded Java Swing command panel over framed Bluetooth Serial packets.',
            points: [
                'Built a non-blocking millis()-driven sensor & PWM motor loop achieving <20ms obstacle reaction time.',
                'Applied rolling median filtering to ultrasonic readings to eliminate false positives and ensure smooth pathing.',
                'Created a live Java Swing dashboard featuring keyboard/joystick override, emergency brake, and real-time distance plots.',
            ],
        },
        metrics: [
            { val: '<20', suffix: 'ms', label: 'Reflex Latency', detail: 'Non-blocking C++ loop' },
            { val: '99.2', suffix: '%', label: 'Avoidance Accuracy', detail: 'Filtered ultrasonic array' },
            { val: '30', suffix: ' Hz', label: 'Telemetry Rate', detail: 'Live Bluetooth frames' },
            { val: '100', suffix: '%', label: 'Instant Override', detail: 'Manual fail-safe switch' },
        ],
        capabilities: [
            {
                title: 'Ultrasonic Obstacle Avoidance',
                desc: 'Continuous multi-angle distance sweeps with filtered echo detection and automated rerouting decisions.',
                tag: 'Autonomy',
            },
            {
                title: 'Bluetooth Telemetry Link',
                desc: 'Framed serial protocol streaming speed, heading, mode status, and sensor readings in real time.',
                tag: 'IoT Protocol',
            },
            {
                title: 'Java Desktop Controller',
                desc: 'Dedicated multi-threaded Java Swing console for precision directional control and instant mode switching.',
                tag: 'Command UI',
            },
            {
                title: 'Real-Time Sensor Graphing',
                desc: 'Live visual plots tracking proximity readings and steering vectors for diagnostics and classroom analysis.',
                tag: 'Diagnostics',
            },
            {
                title: 'Emergency Fail-Safe Stop',
                desc: 'Watchdog heartbeat automatically halts drive motors if Bluetooth link drops during manual override.',
                tag: 'Safety',
            },
            {
                title: 'Modular Firmware Architecture',
                desc: 'Cleanly separated C++ driver modules enabling easy addition of line-following or IMU sensors.',
                tag: 'Embedded',
            },
        ],
        tech: ['Arduino', 'C++', 'Java Swing', 'Bluetooth Serial'],
        architectureStack: [
            {
                layer: 'Embedded Firmware',
                items: [
                    { name: 'Arduino & C++', role: 'Non-blocking motor PWM & ultrasonic avoidance state machine' },
                    { name: 'Hardware Drivers', role: 'H-Bridge motor controller & HC-SR04 sensor interface' },
                ],
            },
            {
                layer: 'Telemetry Transport',
                items: [
                    { name: 'Bluetooth Serial (HC-05)', role: 'Bidirectional wireless command & telemetry bridge' },
                    { name: 'Framed Packet Protocol', role: 'Checksum-validated control & sensor payloads' },
                ],
            },
            {
                layer: 'Desktop Control Suite',
                items: [
                    { name: 'Java SE & Swing', role: 'Multi-threaded operator UI & live sensor visualizer' },
                ],
            },
        ],
        features: [
            'Ultrasonic Obstacle Avoidance',
            'Bluetooth Telemetry',
            'Java Desktop Controller',
            'Real-time Sensor Graphing',
        ],
        images: [
            'https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1535378273068-9bb67d5beacd?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Autonomous obstacle-avoiding hardware chassis with ultrasonic array',
            'Embedded C++ sensor loop & precision PWM motor control',
            'Real-time robotics telemetry and desktop command interface',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'airnet',
        slug: 'airnet',
        protocolCode: 'PRJ_STR_04',
        title: 'AIRNET',
        category: 'Entertainment Portal',
        client: 'MediaStream LLC',
        industry: 'Digital Media & OTT Streaming',
        duration: '5 Months',
        role: 'Web Architecture & Streaming Pipeline',
        status: 'Production',
        year: '2024',
        icon: PlayCircle,
        summary:
            'High-throughput OTT streaming and creator marketplace enabling independent filmmakers to monetize Movies & TV Shows with adaptive bitrate playback.',
        overview:
            'A high-performance Java web platform designed for streaming multimedia content. AIRNET allows content creators to monetize their videos while providing users with a buffer-free, subscription-based viewing experience with adaptive bitrate streaming.',
        overviewParagraphs: [
            'MediaStream LLC envisioned a dual-sided entertainment ecosystem where independent studios could publish and sell Movies & TV Shows directly while viewers enjoyed cinema-grade playback on any bandwidth.',
            'Callisto engineered AIRNET on a scalable Java EE backend integrated with AWS S3 media storage, signed streaming URLs, flexible subscription & pay-per-title entitlements, and an intuitive creator analytics studio.',
        ],
        challenge: {
            headline: 'Buffer-Free Video Delivery & Piracy-Resistant Creator Monetization',
            summary:
                'Direct video hosting saturated origin servers during premiere nights, exposed raw media links to unauthorized sharing, and lacked automated creator revenue splitting.',
            points: [
                'Single-resolution video files caused constant rebuffering for mobile viewers on variable connections.',
                'Unprotected media URLs risked unauthorized hotlinking and revenue leakage for independent creators.',
                'Complex entitlement rules (subscriptions, rentals, and purchases) required airtight access checks before every stream.',
            ],
        },
        solution: {
            headline: 'Adaptive Bitrate Cloud Pipeline & Tokenized Entitlement Gateway',
            summary:
                'We decoupled media storage onto AWS S3 with multi-bitrate streaming manifests, short-lived signed access tokens, and an automated Java EE entitlement & billing ledger.',
            points: [
                'Implemented adaptive bitrate delivery that dynamically adjusts resolution to viewer bandwidth for smooth playback.',
                'Secured every stream behind time-bound signed URLs verified against active user purchases and subscriptions.',
                'Delivered a Creator Studio portal tracking views, watch time, title sales, and automated payout statements.',
            ],
        },
        metrics: [
            { val: '99.9', suffix: '%', label: 'Stream Reliability', detail: 'Cloud-backed delivery' },
            { val: '65', suffix: '%', label: 'Less Buffering', detail: 'Adaptive bitrate switching' },
            { val: '100', suffix: '%', label: 'Signed Streams', detail: 'Zero exposed raw URLs' },
            { val: '4K', suffix: '', label: 'Playback Ready', detail: 'Multi-tier video profiles' },
        ],
        capabilities: [
            {
                title: 'Adaptive Bitrate Streaming',
                desc: 'Smooth quality transitions across varying network speeds to eliminate playback stalls on desktop and mobile.',
                tag: 'Streaming',
            },
            {
                title: 'Creator Monetization Tools',
                desc: 'Self-service title publishing, pricing controls, audience analytics, and transparent revenue reporting.',
                tag: 'Creator Studio',
            },
            {
                title: 'Subscription & Pay-Per-Title',
                desc: 'Hybrid monetization supporting monthly tiers alongside individual movie purchases and rentals.',
                tag: 'Billing Core',
            },
            {
                title: 'Cloud Video Hosting (AWS S3)',
                desc: 'Durable object storage paired with signed, expiring delivery URLs to safeguard premium content.',
                tag: 'Cloud Media',
            },
            {
                title: 'Personalized Discovery Catalog',
                desc: 'Genre curation, watchlists, resume-from-last-second tracking, and instant title search.',
                tag: 'Viewer UX',
            },
            {
                title: 'Content Moderation & Admin',
                desc: 'Review workflow for creator submissions, DRM/access policy management, and user support tools.',
                tag: 'Governance',
            },
        ],
        tech: ['Java EE', 'HTML5/CSS3', 'JavaScript', 'MySQL', 'AWS S3'],
        architectureStack: [
            {
                layer: 'Frontend & Player',
                items: [
                    { name: 'HTML5 / CSS3 & Bootstrap', role: 'Cinema-dark responsive OTT interface' },
                    { name: 'JavaScript', role: 'Adaptive video player controls & resume sync' },
                ],
            },
            {
                layer: 'Backend & Entitlements',
                items: [
                    { name: 'Java EE', role: 'Entitlement verification, creator portal & billing logic' },
                ],
            },
            {
                layer: 'Media & Data',
                items: [
                    { name: 'AWS S3', role: 'Scalable cloud video storage & signed playback URLs' },
                    { name: 'MySQL', role: 'Catalog metadata, user libraries & transaction ledgers' },
                ],
            },
        ],
        features: [
            'Adaptive Bitrate Streaming',
            'Creator Monetization Tools',
            'Subscription Management',
            'Cloud Video Hosting (AWS)',
        ],
        images: [
            'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Cinema-inspired OTT catalog built for creators and viewers',
            'Buffer-free adaptive streaming across screens and networks',
            'Creator monetization and subscription management suite',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'mega-market-pos',
        slug: 'mega-market-pos',
        protocolCode: 'PRJ_POS_05',
        title: 'Mega Market POS',
        category: 'Retail Management',
        client: 'Mega Supermarkets',
        industry: 'High-Volume Retail & Grocery',
        duration: '6 Months',
        role: 'Enterprise Desktop & Reporting Engineering',
        status: 'Production',
        year: '2024',
        icon: Store,
        summary:
            'Offline-first Java desktop Point-of-Sale suite powering multi-lane supermarket checkouts, barcode scanning, real-time stock control, and automated financial reports.',
        overview:
            'A robust, offline-first Java desktop application engineered for high-traffic supermarket checkouts. The system handles complex inventory logic, multi-currency payments, barcode scanner integration, and generates dynamic daily sales reports.',
        overviewParagraphs: [
            'Mega Supermarkets faced long checkout queues, frequent cashier slowdowns during internet hiccups, and manual end-of-day stock reconciliation across thousands of fast-moving grocery SKUs.',
            'Callisto engineered Mega Market POS as a blazing-fast, keyboard-first Java SE & Swing desktop platform with direct USB barcode scanner and thermal receipt printer support, instant stock deduction, and JasperReports + JFreeChart management analytics.',
        ],
        challenge: {
            headline: 'Zero-Lag Checkout Speed & Uninterrupted Offline Resilience',
            summary:
                'Cloud-only web POS terminals stalled whenever store broadband flickered, halting checkout lanes during peak weekend rush hours and delaying shift reconciliations.',
            points: [
                'Internet drops brought web-based billing counters to a complete standstill during rush hours.',
                'Slow item lookups and mouse-heavy interfaces lengthened average customer checkout times.',
                'Store managers spent hours manually compiling daily profit margins, supplier dues, and expiry alerts.',
            ],
        },
        solution: {
            headline: 'Offline-First JVM Core with Hardware Integration & Instant BI',
            summary:
                'We built a multi-threaded Java desktop POS backed by a local MySQL database with keyboard shortcuts, instant barcode lookups, and one-click JasperReports financial exports.',
            points: [
                'Engineered an offline-first local MySQL persistence architecture so checkout lanes run at full speed regardless of internet state.',
                'Designed a keyboard-driven cashier workflow with instant barcode scan lookup and split cash/card tender handling.',
                'Integrated JasperReports and JFreeChart to auto-generate shift closings, low-stock alerts, and live revenue visuals.',
            ],
        },
        metrics: [
            { val: '55', suffix: '%', label: 'Faster Checkout', detail: 'Keyboard + barcode UX' },
            { val: '100', suffix: '%', label: 'Offline Uptime', detail: 'Zero internet dependency' },
            { val: '15k', suffix: '+', label: 'SKUs Indexed', detail: 'Sub-10ms barcode lookup' },
            { val: '1', suffix: '-Click', label: 'Shift Reports', detail: 'Automated JasperReports' },
        ],
        capabilities: [
            {
                title: 'Offline-First Architecture',
                desc: 'Full checkout, return, and inventory continuity even during complete network outages with safe recovery.',
                tag: 'Reliability',
            },
            {
                title: 'Barcode & Thermal Printer Integration',
                desc: 'Plug-and-play USB barcode scanning and high-speed thermal receipt printing with custom branding.',
                tag: 'POS Hardware',
            },
            {
                title: 'Dynamic Report Generation',
                desc: 'Automated daily sales summaries, cashier shift audits, GST/tax breakdowns, and printable JasperReports PDFs.',
                tag: 'BI & Reporting',
            },
            {
                title: 'Multi-Tier Access Control',
                desc: 'Granular Cashier, Supervisor, and Manager permissions protecting price overrides, voids, and cost data.',
                tag: 'Governance',
            },
            {
                title: 'Real-Time Inventory & GRN',
                desc: 'Live stock levels, supplier Goods Received Notes (GRN), batch expiry alerts, and reorder thresholds.',
                tag: 'Stock Control',
            },
            {
                title: 'Visual Sales Analytics',
                desc: 'Interactive JFreeChart trend graphs comparing hourly peak traffic, top SKUs, and category margins.',
                tag: 'Analytics',
            },
        ],
        tech: ['Java SE', 'Java Swing', 'MySQL', 'JasperReports', 'JFreeChart'],
        architectureStack: [
            {
                layer: 'Desktop Application',
                items: [
                    { name: 'Java SE', role: 'Multi-threaded billing engine & hardware I/O' },
                    { name: 'Java Swing', role: 'High-speed, keyboard-optimized cashier UI' },
                ],
            },
            {
                layer: 'Database & Persistence',
                items: [
                    { name: 'MySQL', role: 'Local ACID ledger for invoices, stock, and shifts' },
                ],
            },
            {
                layer: 'Reporting & Visualization',
                items: [
                    { name: 'JasperReports', role: 'Thermal receipts & exportable financial statements' },
                    { name: 'JFreeChart', role: 'Live revenue, margin, and inventory charts' },
                ],
            },
        ],
        features: [
            'Offline-First Architecture',
            'Barcode Scanner Integration',
            'Dynamic Report Generation',
            'Multi-Tier Access Control',
        ],
        images: [
            'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'High-speed retail billing workflow for peak supermarket lanes',
            'Real-time inventory control, barcode scanning & stock alerts',
            'Executive shift reconciliation and automated financial analytics',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'nexway',
        slug: 'nexway',
        protocolCode: 'PRJ_MOB_06',
        title: 'NexWay',
        category: 'Ride-Hailing System',
        client: 'Transit Solutions',
        industry: 'On-Demand Mobility & Logistics',
        duration: '8 Months',
        role: 'Android Apps & Spring Boot Backend',
        status: 'Production',
        year: '2024',
        icon: MapPin,
        summary:
            'On-demand Android ride-hailing ecosystem with dual Driver & Passenger apps, live GPS telemetry, intelligent dispatch matchmaking, and dynamic fare calculation.',
        overview:
            'An on-demand transportation platform featuring dedicated apps for drivers and passengers. The system relies on a Spring Boot backend and Google Maps APIs to provide real-time driver tracking, route optimization, and fare estimation algorithms.',
        overviewParagraphs: [
            'Transit Solutions needed a dependable regional ride-hailing platform capable of coordinating hundreds of concurrent drivers and riders with accurate ETAs, transparent upfront pricing, and seamless trip state management.',
            'Callisto architected NexWay with dedicated native Java Android apps for Drivers and Passengers connected to a scalable Spring Boot microservices core, Firebase Realtime sync, and Google Maps Directions & Distance Matrix APIs.',
        ],
        challenge: {
            headline: 'Accurate Live GPS Dispatch & Fair Dynamic Pricing in Real Time',
            summary:
                'Naive polling drained driver phones, mismatched distant vehicles during peak demand, and produced inaccurate fare estimates when routes encountered heavy urban traffic.',
            points: [
                'Continuous unthrottled GPS updates overheated driver devices and inflated Google Maps API usage costs.',
                'Race conditions occurred when multiple nearby drivers tapped accept on the same trip request simultaneously.',
                'Static per-kilometer pricing failed to reflect traffic congestion, wait times, and multi-stop routes.',
            ],
        },
        solution: {
            headline: 'Geo-Indexed Spring Boot Dispatch & Adaptive Telemetry Engine',
            summary:
                'We engineered an atomic dispatch-lock service in Spring Boot paired with battery-aware Firebase location streaming and traffic-aware Google Maps route estimation.',
            points: [
                'Built a geo-proximity dispatch engine with atomic trip locks ensuring each ride is assigned cleanly to a single driver.',
                'Implemented adaptive GPS sampling intervals (high frequency during active trips, low power while idle) to cut battery drain.',
                'Created a transparent fare engine combining base rates, live traffic duration, distance matrices, and in-app wallet settlement.',
            ],
        },
        metrics: [
            { val: '<3', suffix: 's', label: 'Match Speed', detail: 'Geo-proximity dispatch' },
            { val: '99.9', suffix: '%', label: 'Trip Accuracy', detail: 'Live GPS & route lock' },
            { val: '35', suffix: '%', label: 'Lower Battery Use', detail: 'Adaptive GPS polling' },
            { val: '2', suffix: ' Apps', label: 'Dual Ecosystem', detail: 'Driver + Passenger native' },
        ],
        capabilities: [
            {
                title: 'Live GPS Tracking',
                desc: 'Real-time vehicle marker interpolation, turn-by-turn route polylines, and live ETA updates for passengers.',
                tag: 'Geolocation',
            },
            {
                title: 'Dynamic Fare Calculation',
                desc: 'Upfront transparent fare quotes factoring distance, live traffic duration, vehicle class, and surge rules.',
                tag: 'Pricing Engine',
            },
            {
                title: 'Driver/Passenger Matchmaking',
                desc: 'Nearest-driver dispatch queue with atomic accept locking, timeout fallback, and rating prioritization.',
                tag: 'Dispatch Core',
            },
            {
                title: 'In-App Wallet System',
                desc: 'Cashless trip settlement, driver earnings ledger, instant trip receipts, and commission accounting.',
                tag: 'FinTech',
            },
            {
                title: 'Trip Safety & SOS Sharing',
                desc: 'Shareable live trip links, driver verification badges, and two-way post-trip rating accountability.',
                tag: 'Safety',
            },
            {
                title: 'Fleet Operations Console',
                desc: 'Live city heatmaps, driver onboarding verification, fare rule tuning, and dispute resolution tools.',
                tag: 'Admin Ops',
            },
        ],
        tech: ['Java Android', 'Spring Boot', 'Firebase', 'Google Maps API'],
        architectureStack: [
            {
                layer: 'Mobile Clients',
                items: [
                    { name: 'Java Android SDK', role: 'Dedicated native Driver & Passenger applications' },
                    { name: 'Google Maps API', role: 'Live routing, geocoding, and traffic-aware ETAs' },
                ],
            },
            {
                layer: 'Backend & Dispatch',
                items: [
                    { name: 'Java Spring Boot', role: 'Atomic dispatch locking, fare engine & wallet ledger' },
                ],
            },
            {
                layer: 'Realtime Sync',
                items: [
                    { name: 'Firebase', role: 'Live driver coordinates, trip states & push alerts' },
                ],
            },
        ],
        features: [
            'Live GPS Tracking',
            'Dynamic Fare Calculation',
            'Driver/Passenger Matchmaking',
            'In-App Wallet System',
        ],
        images: [
            'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1556122071-e404be74749f?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Real-time urban mobility & intelligent driver dispatch',
            'Precision route optimization powered by Google Maps APIs',
            'Dual native Android apps for seamless driver and rider journeys',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'cbc-banking-system',
        slug: 'cbc-banking-system',
        protocolCode: 'PRJ_FIN_07',
        title: 'CBC Banking System',
        category: 'Enterprise Finance',
        client: 'Commercial Bank Corp',
        industry: 'Core Banking & Financial Services',
        duration: '12 Months',
        role: 'Core Banking Architecture & Biometric Security',
        status: 'Production',
        year: '2024',
        icon: Landmark,
        summary:
            'Military-grade desktop core banking suite automating branch teller operations, loan underwriting, encrypted ledgers, and biometric fingerprint authorization.',
        overview:
            'A highly secure, end-to-end desktop banking solution managing teller operations, loan processing, and customer accounts. A standout feature is the integration of biometric fingerprint scanners for strict employee attendance and transaction authorization.',
        overviewParagraphs: [
            'Commercial Bank Corp required a modernized branch banking core capable of unifying customer deposits, teller cash drawers, multi-stage loan approvals, and executive regulatory reporting under airtight cryptographic controls.',
            'Callisto architected the CBC Banking System on an encrypted Java Core & MySQL ledger integrated directly with hardware biometric fingerprint scanners—enforcing dual-custody transaction sign-off, tamper-evident audit trails, and instant JasperReports compliance reporting.',
        ],
        challenge: {
            headline: 'Eliminating Credential Sharing & Slow Paper-Heavy Branch Operations',
            summary:
                'Legacy password-only teller workstations carried high insider-access risk, while manual loan amortization schedules and end-of-day branch balancing took hours of error-prone staff work.',
            points: [
                'Shared workstation credentials weakened non-repudiation for high-value teller approvals and overrides.',
                'Disconnected loan origination spreadsheets caused calculation inconsistencies and delayed approvals.',
                'Compliance officers lacked real-time, immutable audit logs tracing every ledger mutation to an authenticated officer.',
            ],
        },
        solution: {
            headline: 'Biometric-Enforced Encrypted Ledger & Automated Loan Engine',
            summary:
                'We engineered a double-entry Java Core banking platform protected by AES-256 encryption, hardware biometric verification, and immutable transaction audit trails.',
            points: [
                'Integrated native Biometric Fingerprint SDK verification for staff clock-in and high-value supervisor approvals.',
                'Built an ACID-enforced double-entry MySQL ledger with AES-256 encryption for sensitive customer PII and balances.',
                'Automated loan underwriting, EMI amortization schedules, interest accruals, and regulatory JasperReports exports.',
            ],
        },
        metrics: [
            { val: 'AES-256', suffix: '', label: 'Data Protection', detail: 'Encrypted core ledger' },
            { val: '100', suffix: '%', label: 'Audit Traceability', detail: 'Biometric non-repudiation' },
            { val: '70', suffix: '%', label: 'Faster Loan Ops', detail: 'Automated underwriting' },
            { val: '0', suffix: '', label: 'Ledger Drift', detail: 'Strict double-entry ACID' },
        ],
        capabilities: [
            {
                title: 'Biometric Authentication',
                desc: 'Hardware fingerprint scanner integration enforcing verified staff attendance and dual-custody approvals.',
                tag: 'Biometrics',
            },
            {
                title: 'AES-256 Data Encryption',
                desc: 'Field-level and storage encryption safeguarding customer identities, account records, and financial logs.',
                tag: 'Cryptography',
            },
            {
                title: 'Automated Loan Processing',
                desc: 'End-to-end credit workflow covering eligibility scoring, EMI schedules, collateral tracking, and disbursements.',
                tag: 'Lending Core',
            },
            {
                title: 'Immutable Audit Trail Logging',
                desc: 'Chronological tamper-evident logs capturing operator identity, terminal ID, and before/after ledger states.',
                tag: 'Compliance',
            },
            {
                title: 'Teller & Cash Vault Operations',
                desc: 'Real-time deposits, withdrawals, fund transfers, and automated end-of-day branch cash reconciliation.',
                tag: 'Branch Ops',
            },
            {
                title: 'Regulatory Reporting Suite',
                desc: 'One-click JasperReports & JFreeChart executive dashboards for liquidity, NPA tracking, and audits.',
                tag: 'Financial BI',
            },
        ],
        tech: ['Java Core', 'Swing', 'MySQL (Encrypted)', 'Biometric SDK', 'JasperReports'],
        architectureStack: [
            {
                layer: 'Core Banking Application',
                items: [
                    { name: 'Java Core & Swing', role: 'Double-entry ledger engine & branch teller workstation' },
                    { name: 'Biometric SDK', role: 'Hardware fingerprint enrollment & authorization bridge' },
                ],
            },
            {
                layer: 'Security & Storage',
                items: [
                    { name: 'MySQL (Encrypted)', role: 'ACID financial ledger with AES-256 protection' },
                    { name: 'Audit Engine', role: 'Immutable event logging & role-based dual custody' },
                ],
            },
            {
                layer: 'Compliance & Analytics',
                items: [
                    { name: 'JasperReports & JFreeChart', role: 'Automated regulatory statements & branch KPIs' },
                ],
            },
        ],
        features: [
            'Biometric Authentication',
            'AES-256 Data Encryption',
            'Automated Loan Processing',
            'Audit Trail Logging',
        ],
        images: [
            'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1616803140344-6682afb13cda?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Enterprise core banking operations with encrypted financial ledgers',
            'Streamlined teller workflows and automated loan underwriting',
            'Biometric authorization and compliance-ready audit governance',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
    {
        id: 'pinkie',
        slug: 'pinkie',
        protocolCode: 'PRJ_LUX_08',
        title: 'Pinkie',
        category: 'Luxury E-Commerce',
        client: 'Pinkie Jewelers',
        industry: 'Fine Jewelry & Luxury Retail',
        duration: '3 Months',
        role: 'Luxury Web Platform & ORM Architecture',
        status: 'Production',
        year: '2024',
        icon: Gem,
        summary:
            'Bespoke luxury jewelry e-commerce platform combining editorial visual presentation, precision multi-attribute gem filtering, and encrypted checkout on Java & Hibernate.',
        overview:
            'An elegant, visually driven e-commerce platform built specifically for a premium jewelry brand. Built on a robust Java and Hibernate backend, it ensures smooth product filtering, high-resolution image handling, and secure, encrypted checkouts.',
        overviewParagraphs: [
            'Pinkie Jewelers wanted an online flagship worthy of their handcrafted collections—delivering crisp, zoomable high-resolution photography without sacrificing page speed or checkout trust.',
            'Callisto engineered Pinkie on a cleanly structured Java & Hibernate ORM backend with MySQL persistence, multi-attribute jewelry discovery (metal karat, gemstone cut, occasion, price), personalized wishlists, and a refined admin merchandising suite.',
        ],
        challenge: {
            headline: 'Balancing Ultra-High-Resolution Luxury Imagery with Fast Load Times',
            summary:
                'Generic e-commerce templates diluted the luxury brand feel, struggled with heavy macro jewelry photography, and lacked fine-grained filtering for karats, stones, and custom sizing.',
            points: [
                'Unoptimized high-res product galleries caused sluggish page loads on mobile shoppers\' devices.',
                'Buyers needed instant filtering across complex jewelry attributes like gold purity, stone type, and collection.',
                'High-ticket luxury orders demanded rock-solid checkout security, order verification, and white-glove tracking.',
            ],
        },
        solution: {
            headline: 'Hibernate ORM Catalog Engine & Editorial Luxury Storefront',
            summary:
                'We built a bespoke Java & Hibernate commerce engine featuring responsive progressive image delivery, instant attribute filtering, persistent wishlists, and encrypted checkout.',
            points: [
                'Modeled flexible jewelry attribute hierarchies in Hibernate + MySQL for instant filtering across collections and purities.',
                'Implemented lazy-loaded progressive media galleries preserving razor-sharp detail with fast first-contentful paint.',
                'Delivered an intuitive admin merchandising panel for live collection launches, pricing updates, and order fulfillment.',
            ],
        },
        metrics: [
            { val: '1.2', suffix: 's', label: 'Page Load Speed', detail: 'Optimized luxury media' },
            { val: '38', suffix: '%', label: 'Higher Engagement', detail: 'Editorial UX & wishlists' },
            { val: '100', suffix: '%', label: 'Encrypted Checkout', detail: 'TLS 1.3 protected flow' },
            { val: '24/7', suffix: '', label: 'Global Storefront', detail: 'Always-on flagship' },
        ],
        capabilities: [
            {
                title: 'Advanced Product Filtering',
                desc: 'Precision multi-facet filtering by gemstone, metal karat, collection, weight, and price tier.',
                tag: 'Discovery',
            },
            {
                title: 'Secure Checkout Gateway',
                desc: 'Encrypted high-value payment workflow with instant order verification and branded digital invoices.',
                tag: 'Checkout',
            },
            {
                title: 'Wishlist & Curation',
                desc: 'Persistent personal jewelry wishlists allowing shoppers to save, compare, and share favorite pieces.',
                tag: 'Personalization',
            },
            {
                title: 'Admin Order Management',
                desc: 'Streamlined back-office console for catalog curation, inventory updates, and white-glove shipping stages.',
                tag: 'Merchandising',
            },
            {
                title: 'High-Resolution Gallery Engine',
                desc: 'Crisp macro imagery with progressive loading so craftsmanship shines on desktop and mobile alike.',
                tag: 'Visual UX',
            },
            {
                title: 'Hibernate ORM Data Layer',
                desc: 'Clean, maintainable entity mapping ensuring transactional integrity across catalog and order lifecycles.',
                tag: 'Architecture',
            },
        ],
        tech: ['Java', 'Hibernate', 'MySQL', 'Bootstrap', 'JavaScript'],
        architectureStack: [
            {
                layer: 'Storefront UI',
                items: [
                    { name: 'Bootstrap & Custom CSS', role: 'Editorial responsive luxury presentation' },
                    { name: 'JavaScript', role: 'Interactive gallery zoom, wishlists & dynamic filters' },
                ],
            },
            {
                layer: 'Backend & ORM',
                items: [
                    { name: 'Java', role: 'Secure commerce services & order workflow engine' },
                    { name: 'Hibernate ORM', role: 'Type-safe domain modeling & query optimization' },
                ],
            },
            {
                layer: 'Database',
                items: [
                    { name: 'MySQL', role: 'Transactional catalog, customer & order persistence' },
                ],
            },
        ],
        features: [
            'Advanced Product Filtering',
            'Secure Checkout Gateway',
            'Wishlist Functionality',
            'Admin Order Management',
        ],
        images: [
            'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200',
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1200',
        ],
        galleryCaptions: [
            'Bespoke luxury jewelry flagship crafted for Pinkie Jewelers',
            'High-resolution macro product showcase with instant filtering',
            'Refined checkout experience and curated wishlist journeys',
        ],
        accentColor: 'from-red-600 to-orange-500',
    },
];

export const projectsById = Object.fromEntries(
    projectsData.map((project) => [project.id, project])
);

const FALLBACK_PROJECT = {
    id: 'unknown',
    slug: 'unknown',
    protocolCode: 'PRJ_SYS_00',
    title: 'Project Not Found',
    category: 'Portfolio',
    client: 'Callisto Client',
    industry: 'Software Engineering',
    duration: 'N/A',
    role: 'Full-Stack Engineering',
    status: 'Deployed',
    year: '2024',
    icon: Terminal,
    summary: 'The requested project case study could not be located. Return to Featured Work to explore our portfolio.',
    overview: 'The requested project details could not be loaded. Please return to the portfolio.',
    overviewParagraphs: [
        'The requested project details could not be loaded. Please return to Featured Work to browse all Callisto case studies.',
    ],
    challenge: {
        headline: 'Case Study Unavailable',
        summary: 'No matching project slug was found in the registry.',
        points: [],
    },
    solution: {
        headline: 'Explore Active Case Studies',
        summary: 'Select any featured project below or return to the main portfolio.',
        points: [],
    },
    metrics: [],
    capabilities: [],
    tech: [],
    architectureStack: [],
    features: [],
    images: [
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
    ],
    galleryCaptions: ['Callisto Software Solution Portfolio'],
    accentColor: 'from-red-600 to-orange-500',
};

export function getProjectById(id) {
    return projectsById[id] || FALLBACK_PROJECT;
}

export function getRelatedProjects(currentId, count = 3) {
    const currentIndex = projectsData.findIndex((p) => p.id === currentId);
    if (currentIndex === -1) return projectsData.slice(0, count);

    const related = [];
    for (let offset = 1; offset <= count && offset < projectsData.length; offset += 1) {
        related.push(projectsData[(currentIndex + offset) % projectsData.length]);
    }
    return related;
}
