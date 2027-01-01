import { Home, Info, Calendar, Images, Handshake, Users, Briefcase } from "lucide-react";

// Every page of the site: used by the navbar and the footer.
export const LINKS = [
  ["Home", "/", Home], ["About", "/about", Info], ["Events", "/events", Calendar], ["Gallery", "/gallery", Images],
  ["Sponsors", "/sponsors", Handshake], ["Teams", "/teams", Users], ["IAM", "/iam", Briefcase],
];
