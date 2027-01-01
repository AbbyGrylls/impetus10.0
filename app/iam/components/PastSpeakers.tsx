import SpeakerGrid, { type Speaker } from "./SpeakerGrid";

// e.g. { name: "Full Name", role: "Designation, Organisation", photo: "/iam/speakers/full-name.webp", edition: "IMPETUS 9.0" }
const SPEAKERS: Speaker[] = [{}, {}, {}, {}, {}, {}, {}, {}];

export default function PastSpeakers() {
  return <SpeakerGrid id="past-speakers" title="Past speakers" note="Voices from previous editions of the meet." pending="Name to be added" speakers={SPEAKERS} />;
}
