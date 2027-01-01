"use client";

import type { TeamMember } from "../data/teamsData";
import TeamCard from "./TeamCard";
import styles from "./Teams.module.css";

interface TeamRowProps {
  members: TeamMember[];
}

export default function TeamRow({ members }: TeamRowProps) {
  if (members.length === 0) return null;

  return (
    <ul className={styles.grid}>
      {members.map((person, idx) => (
        <TeamCard key={`${person.name}-${idx}`} person={person} />
      ))}
    </ul>
  );
}
