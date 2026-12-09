export interface TimelineLinkedProject {
  title: string;
  period: string;
  note?: string;
  slug: string;
}

export interface TimelineAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface TimelineRole {
  id: string;
  category: 'engineering' | 'training' | 'teaching' | 'community' | 'service';
  categoryLabel: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  statusLabel: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  metricsBadge?: string;
  linkedProjects?: TimelineLinkedProject[];
  action?: TimelineAction;
}

export interface TimelinePhase {
  id: string;
  phaseNumber: string;
  period: string;
  title: string;
  roles: TimelineRole[];
}

export const timelinePhases: TimelinePhase[] = [
  {
    id: 'phase-5',
    phaseNumber: 'Phase 05',
    period: 'Oct 2026 – Nov 2026',
    title: 'DevOps Internship (iVolve Technologies)',
    roles: [
      {
        id: 'ivolve-devops-trainee',
        category: 'engineering',
        categoryLabel: 'DevOps Internship',
        title: 'DevOps Trainee',
        organization: 'iVolve Technologies',
        period: 'Oct 2026 – Nov 2026',
        location: 'Internship | Remote | Cloud DevOps Accelerator Program',
        statusLabel: 'COMPLETED',
        summary:
          'Completed the Cloud DevOps Accelerator Program covering Kubernetes cluster operations, multi-stage container hardening, Jenkins & Argo CD GitOps pipelines, Ansible automation, and Prometheus/Grafana observability across 26 hands-on labs.',
        highlights: [
          'Built a 3-node Kubernetes cluster (kind, Calico) and deployed a Node.js & MySQL workload with a StatefulSet, ClusterIP Service, quotas, resource limits, and NetworkPolicy, monitored with Prometheus, Alertmanager, and Grafana.',
          'Containerized Java, Node.js, and Flask apps; reduced image size from 671 MB to 294 MB via multi-stage builds and drove Trivy HIGH/CRITICAL vulnerabilities from 2,343 to 0.',
          'Built Jenkins pipelines (build, Trivy scan gate, registry push, Kubernetes deploy), shared libraries with a dedicated build agent, and Argo CD GitOps with self-healing sync.',
          'Automated provisioning with Ansible (Docker, kubectl, Jenkins idempotent roles) and completed 26 hands-on labs with replayable scripts.',
        ],
        techStack: [
          'Kubernetes',
          'kind',
          'Calico',
          'Docker',
          'Jenkins',
          'Argo CD',
          'Trivy',
          'Ansible',
          'Prometheus',
          'Alertmanager',
          'Grafana',
        ],
        metricsBadge: '26 Hands-On Labs',
        action: {
          label: 'View 26 Labs Repo (iVolve-Tasks)',
          href: 'https://github.com/EslamNabawy/iVolve-Tasks',
          external: true,
        },
      },
    ],
  },
  {
    id: 'phase-4',
    phaseNumber: 'Phase 04',
    period: 'Jul 2026 – Oct 2026',
    title: 'NTI AIOps Engineer Track',
    roles: [
      {
        id: 'nti-aiops-track',
        category: 'training',
        categoryLabel: 'AIOps Training & Certification',
        title: 'AIOps Engineer Track (I021)',
        organization: 'National Telecommunication Institute (NTI)',
        period: 'Jul 2026 – Oct 2026',
        location: '420 Hours · Egypt',
        statusLabel: 'COMPLETED',
        summary:
          'Completed the 420-hour NTI AIOps Engineer Track covering AIOps platforms, Kubernetes and cloud observability, ML-based anomaly detection, and SRE practices.',
        highlights: [
          'Built and evaluated an AIOps graduation project (Sentinels) that injects Kubernetes faults via Chaos Mesh, collects OpenTelemetry telemetry, and evaluates ML anomaly detection and local LLM root cause analysis against ground truth.',
          'Published DevOps Library as a structured track-based reference covering Linux, Terraform, CI/CD, Kubernetes, Docker, and Ansible.',
          'Built FairMatch, an automated n8n cohort team-formation pipeline with lexicographic optimization and audit outputs.',
        ],
        techStack: [
          'Kubernetes',
          'Docker',
          'OpenTelemetry',
          'Prometheus',
          'Grafana',
          'Loki',
          'Tempo',
          'Chaos Mesh',
          'Python',
          'Ollama',
        ],
        metricsBadge: '420 Hours',
        linkedProjects: [
          {
            title: 'Sentinels',
            period: 'Sep – Oct 2026',
            note: 'NTI AIOps Graduation Project',
            slug: 'sentinels',
          },
          {
            title: 'DevOps Library',
            period: 'Aug – Sep 2026',
            note: 'DevOps learning hub',
            slug: 'devops-library',
          },
          {
            title: 'FairMatch',
            period: 'Sep 2026',
            note: 'Automated fair team formation pipeline',
            slug: 'fairmatch',
          },
        ],
      },
    ],
  },
  {
    id: 'phase-3',
    phaseNumber: 'Phase 03',
    period: 'Mar 2026 – Jul 2026',
    title: 'Independent Product & Systems Engineering',
    roles: [
      {
        id: 'independent-product-engineering',
        category: 'engineering',
        categoryLabel: 'Product & Systems Engineering',
        title: 'Independent Product & Systems Engineering',
        organization: 'Self-Directed Engineering',
        period: 'Mar 2026 – Jul 2026',
        location: 'Egypt',
        statusLabel: 'COMPLETED',
        summary:
          'Focused post-military engineering period dedicated to designing and building cross-platform desktop/mobile products and AI automation workflows.',
        highlights: [
          'Architected Rain P2P Messenger across Android and Windows with Riverpod state, local Drift SQLite persistence, realtime signaling, and WebRTC data/media channels.',
          'Engineered Brox, an offline-first Flutter desktop workspace operations system with Hive persistence, role-gated workflows, and Windows release packaging.',
          'Built Omnichannel AI Support using n8n, Supabase conversation memory, multi-provider LLM routing, and validation gates across WhatsApp and Telegram.',
        ],
        techStack: ['Flutter', 'Dart', 'WebRTC', 'Riverpod', 'Drift', 'Hive', 'n8n', 'Supabase'],
        linkedProjects: [
          {
            title: 'Rain P2P Messenger',
            period: 'Mar 2026 – Present',
            slug: 'rain-p2p-messenger',
          },
          {
            title: 'Brox',
            period: 'Apr 2026 – Present',
            slug: 'brox',
          },
          {
            title: 'Omnichannel AI Support',
            period: 'May – Jun 2026',
            slug: 'ai-workflow-automation',
          },
        ],
      },
    ],
  },
  {
    id: 'phase-2',
    phaseNumber: 'Phase 02',
    period: 'Jan 2025 – Mar 2026',
    title: 'Military Service',
    roles: [
      {
        id: 'military-service',
        category: 'service',
        categoryLabel: 'National Service',
        title: 'Military Service',
        organization: 'Egyptian Armed Forces',
        period: 'Jan 2025 – Mar 2026',
        location: 'Egypt',
        statusLabel: 'COMPLETED',
        summary: 'Completed mandatory national military service in the Egyptian Armed Forces.',
        highlights: [
          'Completed full service term prior to transitioning back into full-time systems engineering and the NTI AIOps Engineer Track.',
        ],
        techStack: [],
      },
    ],
  },
  {
    id: 'phase-1',
    phaseNumber: 'Phase 01',
    period: '2020 – 2024',
    title: 'University, Leadership, Teaching & Freelance',
    roles: [
      {
        id: 'bachelor-computer-science',
        category: 'training',
        categoryLabel: 'Higher Education',
        title: 'Bachelor of Computer Science',
        organization: 'Akhbar El-Yom Academy',
        period: 'Oct 2020 – Jul 2024',
        location: '6th October City, Egypt',
        statusLabel: 'COMPLETED',
        summary:
          'Graduated with Grade 90.40%, ranked 9th in class. Delivered CampusSuit as graduation project with an Excellent grade.',
        highlights: [
          'Ranked 9th in class with a cumulative grade of 90.40%.',
          'Built CampusSuit as the graduation project (Excellent grade), covering cross-platform campus events, enrollment, and profile workflows.',
        ],
        techStack: ['Computer Science', 'Software Engineering', 'Flutter', 'REST APIs'],
        metricsBadge: '90.40% · Rank 9th',
        linkedProjects: [
          {
            title: 'CampusSuit',
            period: 'Graduation Project',
            note: 'Excellent grade',
            slug: 'campus-suit',
          },
        ],
      },
      {
        id: 'freelance-software-developer',
        category: 'engineering',
        categoryLabel: 'Freelance Engineering',
        title: 'Freelance Software Developer',
        organization: 'Self-Employed',
        period: 'Nov 2022 – 2023',
        location: 'Remote · Egypt',
        statusLabel: 'COMPLETED',
        summary:
          'Built cross-platform Flutter client mobile software, backend order handling, and loyalty features.',
        highlights: [
          'Delivered So She Picks: E-Commerce with responsive Flutter UI, backend order management, and customer loyalty points.',
        ],
        techStack: ['Flutter', 'Dart', 'REST APIs', 'Backend Services', 'Responsive UI'],
        linkedProjects: [
          {
            title: 'So She Picks: E-Commerce',
            period: '2022 – 2023',
            slug: 'so-she-picks-ecommerce',
          },
        ],
      },
      {
        id: 'gdsc-flutter-head',
        category: 'community',
        categoryLabel: 'Tech Leadership',
        title: 'Flutter Head — Google Developer Student Club (GDSC)',
        organization: 'Akhbar El-Yom Academy',
        period: 'Oct 2022 – Oct 2023',
        location: 'Akhbar El-Yom Academy',
        statusLabel: 'Completed Term',
        summary:
          'Led the Flutter team, delivered sessions on Flutter, architecture, and state management, and co-organized NextGen and Google I/O Extended events.',
        highlights: [
          'Delivered structured workshops on Flutter UI primitives, application architecture, and state management.',
          'Co-organized campus and community developer events including NextGen and Google I/O Extended.',
        ],
        techStack: ['Flutter', 'Dart', 'State Management', 'Technical Mentoring', 'Community Leadership'],
      },
      {
        id: 'programming-instructor',
        category: 'teaching',
        categoryLabel: 'Teaching & Instruction',
        title: 'Programming Instructor',
        organization: 'School Summer Training & Student Instruction',
        period: '2022 – Early 2023',
        location: 'Egypt',
        statusLabel: 'COMPLETED',
        summary:
          'Taught Scratch programming fundamentals to young students during a ~3-month school summer training program, and taught school-level curriculum subjects to younger students.',
        highlights: [
          'Introduced Scratch programming fundamentals and visual logic building to young students in a ~3-month school summer training program.',
          'Taught school-level curriculum subjects to younger students with clear, structured exercises.',
        ],
        techStack: ['Scratch', 'Programming Fundamentals', 'School Curriculum'],
      },
      {
        id: 'icpc-core-team',
        category: 'community',
        categoryLabel: 'Competitive Programming',
        title: 'ICPC Core Team Member',
        organization: 'Akhbar El-Yom Academy',
        period: 'Jun 2020 – Oct 2023',
        location: 'Akhbar El-Yom Academy',
        statusLabel: 'Completed Term',
        summary:
          'Organized university programming contests and coached participants in data structures and algorithms.',
        highlights: [
          'Coordinated university-level programming contests and practice sessions.',
          'Coached student participants in foundational data structures and algorithmic problem solving.',
        ],
        techStack: ['C++', 'Data Structures', 'Algorithms', 'Competitive Programming'],
      },
    ],
  },
];

export const timelineRoles: TimelineRole[] = timelinePhases.flatMap((phase) => phase.roles);
