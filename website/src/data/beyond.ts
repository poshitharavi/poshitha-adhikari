/**
 * Beyond the code, "Off the desk / AFK": who Poshitha is away from the keyboard. The hobbies are
 * the owner's own list (2026-12-11): football, badminton, the gym, travelling and hiking, bikes,
 * dogs, gaming and Marvel's Multiverse Saga. The lines are DRAFT (owner to review); Marvel is named
 * in words only, never with its logos or characters.
 *
 * `image` is a PLACEHOLDER (picsum, a fixed random photo per card) until the owner sends a photo
 * for every hobby. `icon` picks the line icon in `components/afk-icons.tsx`.
 */
export type Hobby = {
  readonly id: string;
  readonly name: string;
  readonly line: string;
  readonly icon: "football" | "badminton" | "gym" | "hiking" | "bike" | "dog" | "gaming" | "multiverse";
  readonly image: string;
};

const photo = (seed: string) => `https://picsum.photos/seed/afk-${seed}/600/750`;

export const beyond = {
  script: "Off the desk",
  heading: "AFK",
  intro: "Away from the keyboard: what keeps Poshitha going.",
  hint: { mouse: "Point at a card", touch: "Tap a card" },
  hobbies: [
    { id: "football", name: "Football", line: "A team player off the screen too.", icon: "football", image: photo("football") },
    { id: "badminton", name: "Badminton", line: "Quick feet, friendly rivalry.", icon: "badminton", image: photo("badminton") },
    { id: "gym", name: "Gym", line: "Discipline, one rep at a time.", icon: "gym", image: photo("gym") },
    { id: "hiking", name: "Travel and hiking", line: "New places, long trails.", icon: "hiking", image: photo("hiking") },
    { id: "bikes", name: "Bikes", line: "Two wheels, open road.", icon: "bike", image: photo("bikes") },
    { id: "dogs", name: "Dogs", line: "A dog person, through and through.", icon: "dog", image: photo("dogs") },
    { id: "gaming", name: "Gaming", line: "Where AFK comes from.", icon: "gaming", image: photo("gaming") },
    { id: "multiverse", name: "Multiverse", line: "Marvel fan, deep in the Multiverse Saga.", icon: "multiverse", image: photo("multiverse") },
  ],
} as const satisfies {
  script: string;
  heading: string;
  intro: string;
  hint: { mouse: string; touch: string };
  hobbies: readonly Hobby[];
};
