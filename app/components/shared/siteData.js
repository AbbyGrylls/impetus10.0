import { Home, Info, Calendar, Images, Handshake, Users, Briefcase } from "lucide-react";

// Facts about the fest used around the site. Edit them here.

// IST. The 9:00 opening time is an assumption: change it if needed.
export const FEST_START = "2027-02-13T09:00:00+05:30";
export const FEST_DAYS = 3;

// Every page of the site: used by the navbar and the footer.
export const LINKS = [
  ["Home", "/", Home], ["About", "/about", Info], ["Events", "/events", Calendar], ["Gallery", "/gallery", Images],
  ["Sponsors", "/sponsors", Handshake], ["Teams", "/teams", Users], ["IAM", "/iam", Briefcase],
];

// The footer hides or replaces these two until they are filled in.
// Main coordinators for 10.0, e.g. { name: "Full Name", phone: "+91 00000 00000" }
export const COORDINATORS = [];

// Real profile pages, e.g. ["Instagram", "https://www.instagram.com/your-page"]
export const SOCIALS = [];
