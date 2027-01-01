// Everything on the IAM page that changes from year to year. Edit it here.

// IST, 9 AM to 6 PM
export const IAM_START = "2027-02-14T09:00:00+05:30";
export const IAM_END = "2027-02-14T18:00:00+05:30";

// Behind the title. A still for now: put the real clip in public/iam and write its name here,
// e.g. "/iam/hero.gif". An .mp4 or .webm works too and is far lighter than a GIF.
export const HERO_MEDIA = "/iam/hero-still.webp";

// An empty value shows "TBA"
export const STATS = [
  { value: "9", label: "Hours" },
  { value: "8+", label: "Speakers" },
  { value: "", label: "Attendees" },
];

// Leave a field empty until it is known: the card shows a placeholder for it.
// Photos go in public/iam/speakers, e.g. photo: "/iam/speakers/full-name.webp" (square works best)
export type Speaker = { name: string; role: string; photo: string };
const empty = (count: number): Speaker[] => Array.from({ length: count }, () => ({ name: "", role: "", photo: "" }));

export const SPEAKERS: Speaker[] = empty(8);
export const PAST_SPEAKERS: Speaker[] = empty(8);

export const INDUSTRY = [
  ["Innovative solutions", "Addressing technical challenges through collaborative projects and expert consultancy services."],
  ["Research excellence", "Showcasing practical solutions with in-depth studies and research publications by esteemed academicians."],
  ["Streamlined hiring", "Implementing innovative and time-efficient strategies to optimize the hiring process."],
  ["Collaborative engagement", "Fostering active interactions between industries and scholars to collectively tackle challenges."],
  ["Networking opportunities", "Building valuable connections with distinguished delegates from various industries and research institutes."],
];
export const INSTITUTION = [
  ["Strategic networking", "Engage with key industry officials and HR leaders, fostering connections that drive impactful collaborations."],
  ["Hiring trends insight", "Access cutting-edge knowledge on foundational principles and emerging trends in campus recruitment."],
  ["Technical excellence", "Witness demonstrations of exceptional technical prowess and success stories that highlight institutional achievements."],
  ["Future-ready engineers", "Partner with institutions dedicated to shaping industry-ready engineers for seamless recruitment integration."],
  ["Synergistic ecosystem", "Contribute to cultivating a collaborative ecosystem that benefits students, academic institutions, and corporate stakeholders alike."],
];

// Files in public/iam/gallery, in the order they are shown
export const PHOTOS = [
  { src: "/iam/gallery/panel.webp", alt: "The panel on stage" },
  { src: "/iam/gallery/keynote.webp", alt: "A guest speaker at the podium" },
  { src: "/iam/gallery/audience.webp", alt: "Students listening in the audience" },
  { src: "/iam/gallery/felicitation.webp", alt: "Felicitation of a guest" },
  { src: "/iam/gallery/address.webp", alt: "An address from the podium" },
  { src: "/iam/gallery/auditorium.webp", alt: "The auditorium before the meet" },
];
