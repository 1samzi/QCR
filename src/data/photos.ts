import type { StaticImageData } from "next/image";
import group from "@/assets/photos/group.jpg";
import jumpHit from "@/assets/photos/jump-hit.jpg";
import legislatureRally from "@/assets/photos/legislature-rally.jpg";
import parkPickup from "@/assets/photos/park-pickup.jpg";
import parkRally from "@/assets/photos/park-rally.jpg";
import qcrBall from "@/assets/photos/qcr-ball.jpg";
import summerRally from "@/assets/photos/summer-rally.jpg";
import tournamentRally from "@/assets/photos/tournament-rally.jpg";

/** `position` is the CSS object-position that keeps the subject in frame when cropped. */
export type Photo = { src: StaticImageData; alt: string; position: string };

// Club photos. To swap one, replace the file in src/assets/photos and update its alt text.
export const photos = {
  summerRally: { src: summerRally, alt: "Four players mid-rally around a roundnet set on a sunny day in the park", position: "60% 78%" },
  group: { src: group, alt: "Around forty club members posing together on the grass with a roundnet net", position: "50% 38%" },
  tournamentRally: { src: tournamentRally, alt: "Players diving for the ball at an outdoor tournament, with volleyball nets behind", position: "50% 55%" },
  parkRally: { src: parkRally, alt: "Four players watching the ball during a pickup game in the park", position: "50% 72%" },
  parkPickup: { src: parkPickup, alt: "Several roundnet games being played across a park lawn", position: "50% 66%" },
  legislatureRally: { src: legislatureRally, alt: "Roundnet game on the lawn of the Saskatchewan Legislative Building in Regina", position: "50% 65%" },
  jumpHit: { src: jumpHit, alt: "Player in mid-air hitting the ball down towards the net", position: "50% 52%" },
  qcrBall: { src: qcrBall, alt: "Ball marked QCR resting on a yellow Spikeball net in the grass", position: "50% 52%" },
} satisfies Record<string, Photo>;
