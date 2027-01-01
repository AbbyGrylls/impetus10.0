import SpeakerGrid, { type Speaker } from "./SpeakerGrid";

// e.g. { name: "Full Name", role: "Designation, Organisation", photo: "/iam/speakers/full-name.webp" }
const SPEAKERS: Speaker[] = [{}, {}, {}, {}, {}, {}, {}, {}];

export default function Speakers() {
  return <SpeakerGrid id="speakers" title="Speakers" note="The line-up for 2027 is being finalised. Names appear here as they are confirmed." pending="To be announced" speakers={SPEAKERS} />;
}
