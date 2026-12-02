export type ProjectLink = {
  labelKey: "play" | "appstore" | "web" | "github" | "other";
  label: string;
  href: string;
};

export type ProjectMeta = {
  id: string;
  slug: string;
  number: string;
  technologies: string[];
  links: ProjectLink[];
  images: Array<{ src: string; alt: string; placeholder?: boolean }>;
  accent: string;
  featured?: boolean;
};

export const projects: ProjectMeta[] = [
  {
    id: "home-healers",
    slug: "home-healers",
    number: "01",
    technologies: [
      "Flutter",
      "Dart",
      "Bloc",
      "Clean Architecture",
      "REST APIs",
      "Firebase",
      "Node.js",
    ],
    links: [
      {
        labelKey: "play",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.home.healers.app",
      },
      {
        labelKey: "appstore",
        label: "App Store",
        href: "https://apps.apple.com/us/app/home-healers/id6756982513",
      },
    ],
    images: [
      {
        src: "/images/projects/home-healers/screen-1.svg",
        alt: "Home Healers booking placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/home-healers/screen-2.svg",
        alt: "Home Healers specialists placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/home-healers/screen-3.svg",
        alt: "Home Healers reports placeholder screen",
        placeholder: true,
      },
    ],
    accent: "#2DD4BF",
  },
  {
    id: "moqata3a",
    slug: "moqata3a",
    number: "02",
    technologies: ["Flutter", "Dart", "REST APIs", "Firebase"],
    links: [
      {
        labelKey: "play",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.akram.scanner.free",
      },
    ],
    images: [
      {
        src: "/images/projects/moqata3a/screen-1.svg",
        alt: "Moqata3a scanner placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/moqata3a/screen-2.svg",
        alt: "Moqata3a product result placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/moqata3a/screen-3.svg",
        alt: "Moqata3a alternatives placeholder screen",
        placeholder: true,
      },
    ],
    accent: "#B6FF5C",
    featured: true,
  },
  {
    id: "contech",
    slug: "contech",
    number: "03",
    technologies: ["Flutter", "Dart", "Socket", "IoT"],
    links: [],
    images: [
      {
        src: "/images/projects/contech/screen-1.svg",
        alt: "Contech dashboard placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/contech/screen-2.svg",
        alt: "Contech device control placeholder screen",
        placeholder: true,
      },
    ],
    accent: "#60A5FA",
  },
  {
    id: "shafie",
    slug: "shafie",
    number: "04",
    technologies: ["Flutter", "Dart", "Agora SDK", "Clean Architecture"],
    links: [],
    images: [
      {
        src: "/images/projects/shafie/screen-1.svg",
        alt: "Shafie home placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/shafie/screen-2.svg",
        alt: "Shafie audio session placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/shafie/screen-3.svg",
        alt: "Shafie progress placeholder screen",
        placeholder: true,
      },
    ],
    accent: "#34D399",
  },
  {
    id: "pharmygo",
    slug: "pharmygo",
    number: "05",
    technologies: ["Flutter", "MVVM", "Laravel", "Google Maps"],
    links: [],
    images: [
      {
        src: "/images/projects/pharmygo/screen-1.svg",
        alt: "PharmyGo map discovery placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/pharmygo/screen-2.svg",
        alt: "PharmyGo chat placeholder screen",
        placeholder: true,
      },
    ],
    accent: "#F472B6",
  },
  {
    id: "seizure-prediction",
    slug: "seizure-prediction",
    number: "06",
    technologies: ["Flutter", "fl_chart", "OneSignal", "AI integration"],
    links: [],
    images: [
      {
        src: "/images/projects/seizure-prediction/screen-1.svg",
        alt: "Seizure prediction EEG chart placeholder screen",
        placeholder: true,
      },
      {
        src: "/images/projects/seizure-prediction/screen-2.svg",
        alt: "Seizure prediction alerts placeholder screen",
        placeholder: true,
      },
    ],
    accent: "#A78BFA",
  },
];

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev?: ProjectMeta;
  next?: ProjectMeta;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
