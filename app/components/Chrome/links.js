import { Home, Info, Calendar, Handshake, Users, Briefcase } from "lucide-react";

// Every page of the site: used by the navbar and the footer.
// Add Gallery here once app/gallery exists.
export const LINKS = [
  ["Home", "/", Home], ["About", "/about", Info], ["Events", "/events", Calendar],
  ["Sponsors", "/sponsors", Handshake], ["Teams", "/teams", Users], ["IAM", "/iam", Briefcase],
];
