// Club events. Newest first. Edit freely.
import { photos, type Photo } from "./photos";

export type ClubEvent = {
  id: string;
  title: string;
  when: string;
  status: "upcoming" | "wrapped";
  summary: string;
  photo: Photo;
};

export const events: ClubEvent[] = [
  {
    id: "szn4-spikefest-2027",
    title: "SZN 4 + SpikeFest 2027",
    when: "Spring 2027",
    status: "upcoming",
    summary: "Season 4 starts May/June 2027, with SpikeFest 2027 to follow. Dates to be announced on Instagram.",
    photo: photos.qcrBall,
  },
  {
    id: "szn3",
    title: "SZN 3 wrapped",
    when: "2026 season",
    status: "wrapped",
    summary: "Season 3 is in the books. Thanks to everyone who came out for weekly pickup at Kiwanis Park.",
    photo: photos.parkRally,
  },
  {
    id: "spikefest-2026",
    title: "SpikeFest 2026",
    when: "Summer 2026",
    status: "wrapped",
    summary: "Our SpikeFest tournament, run together with Prairie Grass VB. TODO: add results.",
    photo: photos.tournamentRally,
  },
];
