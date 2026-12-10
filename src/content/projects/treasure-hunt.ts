import type { Project } from "../../types/project";

const stepsCode = `const steps = [
  "start", "date", "coordinates", "map-place", "transition",
  "clue-0", "clue-1", "clue-2", "destination", "quiz", "activity",
];
const [step, setStep] = useState(0);`;

export const treasureHunt: Project = {
  slug: "treasure-hunt",
  title: "Treasure Hunt",
  summary:
    "An interactive, personalised treasure hunt built as a web application. Combines storytelling, clues and interactive challenges to create an engaging digital experience.",
  cardImage: "/images/projects/treasure-hunt/card.png",
  eyebrow: "Case study · Puzzle game",
  overview:
    "Treasure Hunt is a personalised puzzle game I built as a gift. A chain of clues (a date, coordinates, riddles and letter puzzles) leads step by step to the destination of a surprise trip.",
  technologies: ["JavaScript", "React", "Vite", "HTML & CSS"],
  liveUrl: "https://treasure-hunt-mocha-six.vercel.app",
  codeLinks: [
    {
      label: "Game code",
      href: "https://github.com/Pannacodes/treasure-hunt",
    },
  ],

  sections: [
    {
      title: "The context",
      blocks: [
        {
          type: "lead",
          text: "Instead of simply handing over a present, I wanted it to be discovered. The trip is only revealed at the end of a hunt built from personal memories and inside jokes.",
        },
        {
          type: "text",
          tone: "muted",
          text: "My goal was a small, polished React game for one player: fun to solve, never frustrating, and personal in every step.",
        },
      ],
    },

    {
      title: "Designing the hunt",
      blocks: [
        {
          type: "lead",
          text: "A good hunt feels like a story: each answer opens the next door, and the doors lead to one destination.",
        },
        {
          type: "terms",
          label: "Puzzle types",
          columns: 3,
          items: [
            {
              term: "Typed answers",
              description: "A date, coordinates, personal riddles and a short quiz.",
            },
            {
              term: "Tap puzzles",
              description:
                "Pick letters by their position, then unscramble them.",
            },
            {
              term: "Real-world lookups",
              description:
                "Some answers need a map search or an object at home.",
            },
          ],
        },
        {
          type: "terms",
          label: "Principles",
          columns: 2,
          items: [
            {
              term: "Every answer is used again",
              description:
                "Solutions feed later puzzles, so nothing feels like a dead end.",
            },
            {
              term: "Forgiving input",
              description:
                "Capitals, accents and small spelling differences don’t count as wrong.",
            },
            {
              term: "Help only when needed",
              description:
                "Hints appear after two wrong tries, never straight away.",
            },
            {
              term: "Always know where you are",
              description:
                "A progress bar and numbered “exhibits” show how far you’ve come.",
            },
          ],
        },
      ],
    },

    {
      title: "How the hunt works",
      blocks: [
        {
          type: "text",
          text: "There is no backend and no router. One React component holds the game state and the current step; each step shows one screen. The puzzles are chained, as the two flows below show.",
        },
        {
          type: "architecture",
          label: "Finding the number",
          layers: [
            {
              name: "A date",
              notes: ["A date that matters, typed as day, month and year"],
            },
            {
              name: "Coordinates",
              notes: ["The same digits, read as latitude and longitude"],
            },
            {
              name: "A place on the map",
              notes: [
                "Found with a map search",
                "The length of its name becomes the number N",
              ],
            },
          ],
          connections: ["its digits", "a pin on the map"],
        },
        {
          type: "architecture",
          label: "Finding the destination",
          layers: [
            {
              name: "Three riddles",
              notes: ["Personal questions, each with a one-word answer"],
            },
            {
              name: "Letter picking",
              notes: ["Tap the letters at positions N + an offset in each answer"],
            },
            {
              name: "Destination",
              notes: ["Unscramble the nine collected letters"],
            },
          ],
          connections: ["three answers", "nine letters"],
          caption:
            "After the destination come a short quiz about it, the number N one last time, and a final riddle that unlocks the gift.",
        },
        {
          type: "callout",
          text: "Key idea: every answer is the input to the next puzzle. Nothing can be solved out of order, and each step visibly brings the destination closer.",
        },
      ],
    },

    {
      title: "Core features and implementation",
      blocks: [
        {
          type: "features",
          items: [
            {
              title: "Forgiving answer checking",
              whatItDoes:
                "Answers are accepted however they’re typed: in capitals, without accents, with extra spaces or with a common misspelling.",
              howItWorks:
                "`normalize` trims, lowercases and strips accents with `normalize(\"NFD\")`. `matchesAny` compares the result with a list of accepted answers. Coordinates are accepted within ±0.3.",
            },
            {
              title: "Hints that wait",
              whatItDoes:
                "A wrong answer makes the screen shake. After two wrong tries, a “Show a hint” button appears; in the final step, the hints unlock one by one.",
              howItWorks:
                "`wrong()` sets a short `\"wrong\"` status, which adds a shake animation, and counts `attempts`. The `Hint` component only shows its button from the second attempt; the final step picks its hint from `attempts - 2`.",
            },
            {
              title: "Letter puzzles",
              whatItDoes:
                "Players pick letters out of their answers by position, then tap tiles to arrange them into the destination.",
              howItWorks:
                "Each riddle stores letter offsets; the positions to tap are N + offset, checked in order. The destination screen moves letters between a `bank` and an `arranged` array, and is solved when the arranged letters spell the destination.",
            },
          ],
        },
        {
          type: "text",
          tone: "note",
          text: "A smaller touch: the progress bar has one segment per step and tells screen readers “Step x of y”.",
        },
      ],
    },

    {
      title: "Technical decisions and challenges",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "A list of steps instead of routes",
              summary:
                "The hunt is strictly linear, so I modelled it as an ordered list of steps and an index, not as pages with URLs. Moving on is just adding one to the index, and no step can be reached early by typing a URL:",
              code: stepsCode,
              note: "Steps with two parts, like a riddle followed by letter picking, keep a small phase state of their own.",
              limitation:
                "Progress lives only in memory: refreshing the page starts the hunt again, and the browser’s back button leaves the game.",
              learned:
                "For a linear flow, a list of steps is simpler than routing. It also means state that matters has to be saved on purpose.",
            },
            {
              title: "Content separate from logic",
              summary:
                "All text, answers, hints and letter offsets live in one data file, `gameData.js`. The screens receive their content as props, so changing a riddle never means touching a component.",
              note: "When I came back to clean the project up, I renamed screens after their role instead of their content, e.g. `ChadEntry` became `MapPlace`.",
              limitation:
                "The letter offsets depend on the exact spelling of each answer, so the data file has to be edited carefully.",
              learned:
                "Separating content from logic made the code easier to read, and the game almost reusable for a different hunt.",
            },
            {
              title: "Frontend decisions",
              summary: "I kept the setup small:",
              points: [
                {
                  term: "State",
                  description:
                    "All game state sits in `App`; most screens just display data and report back through callbacks.",
                },
                {
                  term: "Styling",
                  description:
                    "Plain CSS grouped by screen, with layouts for phones under 700px and 430px.",
                },
                {
                  term: "Libraries",
                  description:
                    "Only React and Vite. Nothing else was needed.",
                },
              ],
              learned:
                "A game this size didn’t need more than React’s own state, though `App` grew to over a dozen pieces of it.",
            },
          ],
        },
      ],
    },

    {
      title: "Outcome and learnings",
      blocks: [
        {
          // Numbers taken from the code
          type: "stats",
          items: [
            { value: "11", label: "steps" },
            { value: "3", label: "personal riddles" },
            { value: "4", label: "progressive hints" },
            { value: "1", label: "file for all content" },
          ],
        },
        {
          type: "text",
          text: "Treasure Hunt turned a gift into an experience: a complete puzzle game that leads, one answer at a time, to a surprise trip. It was made for one player, so progress isn’t saved and the answers are in the code, but it shows how far a small React app can go with good structure.",
        },
        {
          type: "learnings",
          skills: [
            "Modelling a linear flow as state",
            "Separating content from logic",
            "Designing feedback: errors, hints and progress",
            "Interactive puzzles with React state",
            "Refactoring and documenting my own code",
          ],
          improvements: [
            "Save progress with `localStorage`, so a refresh doesn’t restart the hunt",
            "Replace the many `useState` calls in `App` with a `useReducer`",
            "Visible labels for the answer fields, not only placeholders",
            "Turn it into a template: a hunt anyone could create from a data file",
          ],
        },
      ],
    },
  ],
};
