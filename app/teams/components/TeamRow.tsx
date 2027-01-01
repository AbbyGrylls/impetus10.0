"use client";

import type { TeamMember } from "../data/teamsData";
import TeamCard from "./TeamCard";

interface TeamRowProps {
  members: TeamMember[];
}

export default function TeamRow({ members }: TeamRowProps) {
  if (members.length === 0) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 w-full">
      {members.map((person, idx) => (
        <TeamCard key={`${person.name}-${idx}`} person={person} />
      ))}
    </div>
  );
}
