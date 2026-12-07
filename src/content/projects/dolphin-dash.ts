import type { Project } from "../../types/project";

const teardownCode = `// gameOver(): stop everything that runs on a timer
clearInterval(gameIntervalId);
clearInterval(fishSpawnIntervalId);
clearInterval(pollutionSpawnIntervalId);
clearInterval(mantaSpawnIntervalId);`;

export const dolphinDash: Project = {
  slug: "dolphin-dash",
  title: "Dolphin Dash",
  summary:
    "An interactive browser-based game where players guide a dolphin through the ocean, collecting fish while avoiding marine pollution. Features custom game mechanics, collision detection, scoring, animations and sound effects.",
  cardImage: "/images/projects/dolphin-dash/card.png",
  eyebrow: "Case study · Browser game",
  overview:
    "Dolphin Dash is a pixel-art arcade game with an ocean message: guide a dolphin, catch fish and dodge plastic bottles. I built it in one week with plain HTML, CSS and JavaScript: no frameworks, no backend.",
  technologies: ["JavaScript", "HTML & CSS"],
  liveUrl: "https://pannacodes.github.io/Dolphin-mini-game/",
  codeLinks: [
    {
      label: "Game code",
      href: "https://github.com/Pannacodes/Dolphin-mini-game",
    },
  ],

  sections: [
    {
      title: "The context",
      blocks: [
        {
          type: "lead",
          text: "Plastic pollution is a serious topic, but a game can make it approachable. Dolphin Dash puts you in the water as a dolphin, where the bottles are the danger.",
        },
        {
          type: "text",
          tone: "muted",
          text: "My goal was a complete, playable game in one week, written in plain JavaScript, so that every part of it, from the game loop to the collisions, was code I understood and wrote myself.",
        },
      ],
    },

    {
      title: "Designing the game",
      blocks: [
        {
          type: "lead",
          text: "The rules fit in one line: collect fish, avoid pollution. Everything else is there to make that line feel good to play.",
        },
        {
          type: "terms",
          label: "Rules",
          columns: 3,
          items: [
            {
              term: "Fish · +1",
              description: "Slow fish drift in from the right.",
            },
            {
              term: "Fast fish · +2",
              description: "Appear once you reach 5 points. Faster and worth double.",
            },
            {
              term: "Bottle · −1 life",
              description: "You start with two lives; losing both ends the game.",
            },
          ],
        },
        {
          type: "terms",
          label: "Experience",
          columns: 2,
          items: [
            {
              term: "Three screens",
              description:
                "Start, game and game over, switched without reloading the page.",
            },
            {
              term: "Readable at a glance",
              description:
                "A legend in the header shows what each item is worth; lives are hearts.",
            },
            {
              term: "Sound with a switch",
              description:
                "Music, a splash and dolphin calls, with one button to mute them all.",
            },
            {
              term: "A message at the end",
              description:
                "The game over screen shows your score and a short video on ocean plastic.",
            },
          ],
        },
      ],
    },

    {
      title: "How the game works",
      blocks: [
        {
          type: "text",
          text: "Each thing in the water is a JavaScript class that owns an `<img>` element. One loop moves them all, about 60 times a second, and separate timers keep adding new ones.",
        },
        {
          type: "terms",
          label: "Code structure",
          columns: 3,
          items: [
            {
              term: "`main.js`",
              description:
                "Game state, screens, the loop, spawning, collisions and sound.",
            },
            {
              term: "`Dolphin`",
              description: "The player. Moves only up and down.",
            },
            {
              term: "`Fish`",
              description: "Two variants with different speeds and points.",
            },
            {
              term: "`Pollution`",
              description: "A bottle that tilts and bobs as it drifts.",
            },
            {
              term: "`Manta`",
              description:
                "Decoration only: crosses the screen every 10 seconds.",
            },
          ],
        },
        {
          type: "architecture",
          label: "One frame of the game loop",
          layers: [
            {
              name: "Move",
              notes: [
                "Scroll the background",
                "Move every fish, bottle and manta",
              ],
            },
            {
              name: "Check collisions",
              notes: [
                "Fish caught: add points",
                "Bottle hit: lose a life",
              ],
            },
            {
              name: "Clean up",
              notes: [
                "Remove anything that left the screen",
                "From the page and from its array",
              ],
            },
          ],
          connections: ["new positions", "hits handled"],
          caption:
            "The loop runs with `setInterval` every ~16 ms. Other timers add a fish every 1.2 s, a bottle every 2.2 s and a manta every 10 s.",
        },
        {
          type: "callout",
          text: "Key idea: the dolphin never swims forward. It only moves up and down; the background and everything in the water move left, which creates the feeling of swimming.",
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
              title: "Catching and colliding",
              whatItDoes:
                "Touching a fish adds to the score. Touching a bottle plays a splash and takes away a heart.",
              howItWorks:
                "One `checkCollision` function compares two rectangles and is reused for fish and bottles. On a hit, the item’s `<img>` is removed from the page and from its array, and the score or hearts are redrawn.",
            },
            {
              title: "A game that gets harder",
              whatItDoes:
                "Once you have 5 points, faster fish worth 2 points start to appear, with a happy dolphin sound when you catch one.",
              howItWorks:
                "Each new fish checks `score >= 5` and a 30% chance. A fast fish gets a different sprite, speed 5 instead of 2, and 2 points.",
            },
            {
              title: "A living ocean",
              whatItDoes:
                "The sea scrolls endlessly, bottles drift unevenly, and a manta ray sometimes glides past in the background.",
              howItWorks:
                "The loop shifts the game box’s `backgroundPositionX`; a repeating background makes it endless. Bottles get a random tilt and a sine-wave bob. The manta picks a random side and is mirrored with `scaleX(-1)` when it swims right.",
            },
          ],
        },
        {
          type: "text",
          tone: "note",
          text: "A smaller touch: the sound button mutes all four audio elements at once and swaps its own pixel-art icon.",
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
              title: "Changing the obstacle mid-project",
              summary:
                "The obstacle was meant to be a fishing net. Animating it turned out to be too complex for the time I had, so I switched to plastic bottles, which kept the message and fit the deadline.",
              learned:
                "Next time I’d plan before coding, with a quick wireframe or Figma mockup, to have a clearer direction from the start.",
            },
            {
              title: "Restarting without reloading",
              summary:
                "Restart had to bring the game back to a clean state. Game over stops every timer; restart removes every element from the page, empties the arrays and resets the score and background before starting again:",
              code: teardownCode,
              limitation:
                "The video on the game over screen isn’t fully stopped, so its sound can keep playing after a restart.",
              learned:
                "Every start needs a matching clean-up. Anything left running keeps working invisibly in the background.",
            },
            {
              title: "Timers and background tabs",
              summary:
                "The game runs on `setInterval`. Browsers slow timers down in background tabs: the ~16 ms loop barely runs, while the slower spawn timers carry on almost as before. New fish and bottles keep arriving but hardly move, so they pile up on the right.",
              limitation:
                "This is still unresolved: switching tabs mid-game breaks the round.",
              learned:
                "`requestAnimationFrame` pauses with the tab, and movement based on elapsed time stays consistent. Pausing on `visibilitychange` would be a simpler fix.",
            },
            {
              title: "Frontend decisions",
              summary: "I kept the technical approach simple:",
              points: [
                {
                  term: "Rendering",
                  description:
                    "Every item is an `<img>` positioned with CSS, not drawn on a canvas. Animated GIFs give the sprites their movement for free.",
                },
                {
                  term: "Layout",
                  description:
                    "The game box keeps a 2:1 `aspect-ratio`, and text sizes scale with `clamp()`.",
                },
                {
                  term: "Style",
                  description:
                    "Pixel art and the Press Start 2P font for a retro arcade feel.",
                },
              ],
              learned:
                "DOM elements were an easy way to start. For many more moving objects, a canvas would scale better.",
            },
          ],
        },
      ],
    },

    {
      title: "Outcome and learnings",
      blocks: [
        {
          // Numbers taken from the code and the commit history
          type: "stats",
          items: [
            { value: "4", label: "game classes" },
            { value: "3", label: "screens" },
            { value: "2", label: "kinds of fish" },
            { value: "7", label: "days from first to last commit" },
          ],
        },
        {
          type: "text",
          text: "Dolphin Dash is a complete arcade game with scoring, lives, sound and a message about ocean plastic, built in a week with plain JavaScript. It has known bugs and only works with a keyboard, but every core mechanic is my own code.",
        },
        {
          type: "text",
          tone: "note",
          text: "I used AI to brainstorm ideas, ask questions while learning, help debug and generate some pixel-art sprites. The game logic (loop, spawning, collisions and game state) I wrote myself.",
        },
        {
          type: "learnings",
          skills: [
            "Game loops and timers in JavaScript",
            "Object-oriented code with ES6 classes",
            "Collision detection",
            "DOM manipulation and screen states",
            "Audio, animation and responsive CSS",
          ],
          improvements: [
            "Touch controls, so the game can be played on phones",
            "Fix the background-tab bug with `requestAnimationFrame` and time-based movement",
            "Smooth movement by tracking held keys instead of 20 px jumps per key press",
            "Stop the game over video properly on restart",
            "Save a high score with `localStorage`",
          ],
        },
      ],
    },
  ],
};
