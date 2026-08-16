export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  type: string;
  href: string;
  page: number;
  marginalia: string;
  preview?: string;
  placeholder?: boolean;
};

export const site = {
  name: "Cedric Combate",
  subject: "Rizal",
  course: "BSIT3",
  section: "CS1A",
  tagline: "Projects made for our Rizal subject",
  heroNote:
    "A study of the life, works, and writings of José Rizal — compiled as a living manuscript of the work we made this term.",
  aboutIntro:
    "This portfolio gathers the projects I made for our Rizal subject. The course follows the life and works of José Rizal, reading his novels, essays, and poems as documents of their time — and of ours.",
  aboutBody:
    "Each entry here is one fold of that reading: annotated chapters, timelines, close readings, and research pages. They are separate from my other work — a distinct chapter in a personal portfolio, kept in its own voice.",
  aboutQuote:
    "He who does not know how to look back at where he came from will never get to his destination.",
  socials: [
    {
      label: "Email",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=cedriccombate00@gmail.com&su=Hello%20from%20your%20portfolio&body=Hi%20Cedric%2C%0A%0AI%27d%20like%20to%20get%20in%20touch%20about%20your%20Rizal%20portfolio.",
    },
    { label: "GitHub", href: "https://github.com/cgcombate" },
    { label: "Instagram", href: "https://instagram.com/" },
  ],
} as const;

export const projects: Project[] = [
  {
    id: "noli-companion",
    title: "University of Batangas Core Values & Attributes",
    shortDescription:
      "Compilation of Life Reflection with correlation with the UB Core Values and Attributes.",
    type: "Life Reflection",
    href: "https://ublc-rizal-first-web-portfolio.vercel.app/",
    page: 1,
    marginalia: "a novel by other means",
    preview: "/previews/noli-companion.png",
  },
  {
    id: "rizal-timeline",
    title: "The Life & Works of Rizal — Timeline",
    shortDescription:
      "An interactive timeline of Rizal’s life abroad and in exile, mapping his writing against the events that shaped it.",
    type: "Have yet to be discovered",
    href: "#",
    page: 2,
    marginalia: "from Calamba to the world",
    placeholder: true,
  },
  {
    id: "ultimo-adios",
    title: "Mi Último Adiós — A Close Reading",
    shortDescription:
      "A close reading of Rizal’s farewell poem, tracing its imagery, metre, and the letter it became to a nation.",
    type: "Have yet to be discovered",
    href: "#",
    page: 3,
    marginalia: "farewell, and an address",
    placeholder: true,
  },
  {
    id: "rizal-essays",
    title: "Filipino Identity in Rizal’s Essays",
    shortDescription:
      "A critical essay on how Rizal’s essays on the Philippines reframed identity against the colonial gaze.",
    type: "Have yet to be discovered",
    href: "#",
    page: 4,
    marginalia: "to the Filipinos, then and now",
    placeholder: true,
  },
  {
    id: "heroes-mentors",
    title: "Mentors & Heroes of Rizal",
    shortDescription:
      "A research page on the figures who shaped Rizal — from family and teachers to the propagandists who shared his fight.",
    type: "Have yet to be discovered",
    href: "#",
    page: 5,
    marginalia: "we are all made of others",
    placeholder: true,
  },
];
