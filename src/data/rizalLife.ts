export type LifeEvent = {
  year: string;
  event: string;
};

export type LifeChapter = {
  id: string;
  short: string;
  era: string;
  title: string;
  summary: string;
  events: LifeEvent[];
  quote: string;
};

// The four chapters map to the four angles of the 3D bust —
// view 0 (front) opens the first, and so on around the turntable.
export const lifeChapters: LifeChapter[] = [
  {
    id: "beginnings",
    short: "Beginnings",
    era: "1861 — 1882",
    title: "Beginnings in Calamba",
    summary:
      "From a prosperous home in Calamba to the Jesuits' Ateneo, Rizal's brilliance was clear before he left for Spain in 1882.",
    events: [
      {
        year: "June 19, 1861",
        event:
          "Born in Calamba, Laguna, seventh of eleven children of Francisco Mercado Rizal and Teodora Alonso Realonda.",
      },
      {
        year: "1872 — 1877",
        event:
          "Studied at the Ateneo Municipal de Manila, graduating with highest honors and five medals.",
      },
      {
        year: "1882",
        event:
          "Left secretly for Spain to escape the friars' persecution and continue his studies.",
      },
    ],
    quote: "“The youth is the hope of our future.”",
  },
  {
    id: "propaganda",
    short: "Propaganda",
    era: "1882 — 1887",
    title: "The Propaganda Movement",
    summary:
      "In Spain, Rizal joined the ilustrados campaigning for reform and published Noli Me Tangere, a novel that exposed colonial injustice.",
    events: [
      {
        year: "1884 — 1885",
        event:
          "Earned licentiates in Medicine and in Philosophy & Letters at the Universidad Central de Madrid.",
      },
      {
        year: "1887",
        event:
          "Published Noli Me Tangere in Berlin, exposing the abuses of the friars and colonial society.",
      },
      {
        year: "1887",
        event:
          "Returned to Calamba and practiced ophthalmology, operating on his mother's failing eyesight.",
      },
    ],
    quote: "“It is a useless life that is not consecrated to a great ideal.”",
  },
  {
    id: "dapitan",
    short: "Exile",
    era: "1892 — 1896",
    title: "Exile in Dapitan",
    summary:
      "For founding La Liga Filipina, Rizal was exiled to Dapitan, where he spent four years serving his countrymen through medicine and teaching.",
    events: [
      {
        year: "July 3, 1892",
        event:
          "Founded La Liga Filipina in Manila, then was arrested just days later.",
      },
      {
        year: "July 17, 1892",
        event:
          "Exiled to Dapitan, Mindanao, where he remained for four years under Spanish guard.",
      },
      {
        year: "In Dapitan",
        event:
          "Practiced medicine, taught local children, and carried out scientific and agricultural projects.",
      },
    ],
    quote:
      "“I want to show those who deny us patriotism that we know how to die for our duty and our convictions.”",
  },
  {
    id: "martyrdom",
    short: "Martyrdom",
    era: "1896",
    title: "Arrest, Trial & Martyrdom",
    summary:
      "Recalled as the Katipunan rose, Rizal was tried for rebellion and executed at Bagumbayan, becoming a martyr to the revolution.",
    events: [
      {
        year: "August 1896",
        event:
          "The Katipunan uprising broke out; Rizal was arrested and imprisoned in Fort Santiago.",
      },
      {
        year: "December 29, 1896",
        event:
          "Wrote “Mi Último Adiós” (My Last Farewell) the night before his execution.",
      },
      {
        year: "December 30, 1896",
        event:
          "Executed by firing squad at Bagumbayan (Luneta) at age 35 — his martyrdom sparked the revolution.",
      },
    ],
    quote: "“I shall go where there are no slaves, no hangmen, no oppressors.”",
  },
];