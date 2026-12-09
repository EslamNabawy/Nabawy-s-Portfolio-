export interface TimelineRole {
  id: string;
  category: 'engineering' | 'teaching' | 'community';
  categoryLabel: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  statusLabel: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  metricsBadge: string;
}

export const timelineRoles: TimelineRole[] = [
  {
    id: 'nti-aiops-track',
    category: 'engineering',
    categoryLabel: 'AIOps Training & Certification',
    title: 'AIOps Engineer Track (I021)',
    organization: 'National Telecommunication Institute (NTI)',
    period: 'Jul 2026 — Present',
    location: '420 hours · Egypt',
    statusLabel: 'In Progress',
    summary:
      'Completing the 420-hour NTI AIOps Engineer Track while building an AIOps capstone that injects Kubernetes faults, collects resulting telemetry, and evaluates AI-generated root cause analysis against known ground truth.',
    highlights: [
      'AIOps platforms, Kubernetes and cloud observability, ML-based anomaly detection, and SRE practices.',
      'Capstone pipeline: fault injection, alert correlation, AI-driven investigation, and scored RCA evaluation.',
      'Runs the cluster, observability stack, and self-hosted Ollama models on a single WSL2 machine.',
      'Also covers communication, leadership, presentation, and project management modules.',
    ],
    techStack: ['Kubernetes', 'Docker', 'WSL2', 'Prometheus', 'Grafana', 'Python', 'Ollama', 'Chaos Engineering'],
    metricsBadge: '🛰 420-hour AIOps track',
  },
  {
    id: 'freelance-software-developer',
    category: 'engineering',
    categoryLabel: 'Engineering & Delivery',
    title: 'Freelance Software Developer',
    organization: 'Self-Employed / Client Work',
    period: 'Nov 2022 — Present',
    location: 'Remote · 6th October City, Egypt',
    statusLabel: 'Active',
    summary:
      'Designing, engineering, and shipping production-grade cross-platform Flutter applications, local storage engines, and automated AI backend workflows for client products.',
    highlights: [
      'Built and shipped 6+ desktop & mobile applications (Brox, Rain P2P, Silvator, So She Picks).',
      'Engineered offline-first architecture using Hive and Drift SQLite engines with role-gated admin workflows.',
      'Constructed automated AI backend pipelines with n8n, Supabase conversation memory, and safety gates.',
      'Managed end-to-end client release cycles, version packaging, and GitHub Actions CI/CD deployment workflows.',
    ],
    techStack: ['Flutter', 'Dart', 'BLoC', 'Riverpod', 'Hive', 'Drift', 'n8n', 'Supabase', 'GitHub Actions'],
    metricsBadge: '⚡ 6+ Production Products Shipped',
  },
  {
    id: 'programming-instructor',
    category: 'teaching',
    categoryLabel: 'Teaching & Mentoring',
    title: 'Programming Instructor',
    organization: 'Private Coaching & Academic Mentoring',
    period: 'Feb 2022 — Present',
    location: '6th October City, Egypt',
    statusLabel: 'Active Mentor',
    summary:
      'Designing structured computer science curricula for university and school students covering fundamentals, object-oriented design, data structures, algorithms, and mobile development.',
    highlights: [
      'Authored hands-on training modules in C++, Python, Dart, and object-oriented architecture patterns.',
      'Conducted weekly live code reviews, debugging workshops, and algorithm problem-solving sessions.',
      'Guided student capstone projects from software requirement specs to working mobile prototypes.',
    ],
    techStack: ['C++', 'Python', 'Dart', 'OOP', 'Data Structures', 'Algorithms', 'Software Design'],
    metricsBadge: '🎓 50+ Students Mentored',
  },
  {
    id: 'gdsc-flutter-head',
    category: 'community',
    categoryLabel: 'Tech Leadership',
    title: 'Flutter Head — Google Developer Student Club',
    organization: 'GDSC (Google Developer Student Club)',
    period: 'Oct 2022 — Oct 2023',
    location: 'Akhbar El-Yom Academy',
    statusLabel: 'Completed Term',
    summary:
      'Led the Flutter engineering track, organizing technical workshops, mentoring student developers, and co-hosting regional Google tech community events.',
    highlights: [
      'Organized and delivered a 6-week Flutter bootcamp covering UI primitives, state management, and API consumption.',
      'Co-organized regional tech community events including Google I/O Extended and NextGen developer meetups.',
      'Established student peer-review groups that built 4 open-source community app projects.',
    ],
    techStack: ['Flutter', 'Dart', 'Technical Mentoring', 'Public Speaking', 'Community Leadership'],
    metricsBadge: '🚀 80+ Campus Developers Trained',
  },
  {
    id: 'icpc-core-team',
    category: 'community',
    categoryLabel: 'Competitive Programming',
    title: 'ICPC Core Team Member',
    organization: 'International Collegiate Programming Contest',
    period: 'Jun 2020 — Oct 2023',
    location: 'Akhbar El-Yom Academy',
    statusLabel: 'Completed Term',
    summary:
      'Competed in algorithmic problem-solving contests while training university peers in graph theory, dynamic programming, and data structures.',
    highlights: [
      'Solved 300+ algorithmic problems across Codeforces, LeetCode, and competitive platforms.',
      'Organized mock problem-solving contests and taught graph traversal, greedy algorithms, and data structure optimizations.',
      'Helped prepare student teams for the Egyptian Collegiate Programming Contest (ECPC) qualifications.',
    ],
    techStack: ['C++', 'Algorithms', 'Graph Theory', 'Dynamic Programming', 'Competitive Math'],
    metricsBadge: '🏆 300+ Algorithmic Problems Solved',
  },
];
