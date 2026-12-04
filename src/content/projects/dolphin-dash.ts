import type { Project } from "../../types/project";

export const dolphinDash: Project = {
  slug: "dolphin-dash",
  title: "Dolphin Dash",
  summary:
    "An interactive browser-based game where players guide a dolphin through the ocean, collecting fish while avoiding marine pollution. Features custom game mechanics, collision detection, scoring, animations and sound effects.",
  cardImage: "/images/projects/dolphin-dash/card.png",
  eyebrow: "Project · Browser game",
  overview:
    "Dolphin Dash is a browser-based game that combines simple gameplay with an environmental message. Developed using HTML, CSS and JavaScript, the game invites players to guide a dolphin through a polluted ocean, collecting fish while avoiding environmental hazards. I built the interactive experience around familiar game mechanics, exploring how frontend development, animation and user interaction can be used to communicate an environmental theme in an engaging way.",
  technologies: ["HTML & CSS", "JavaScript"],

  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "lead",
          text: "The project explores how a simple interactive game can communicate an environmental theme. Through familiar game mechanics, players navigate an ocean environment while encountering the pollution that threatens marine life.",
        },
      ],
    },
    {
      title: "Shaping the product",
      blocks: [
        {
          type: "text",
          text: "I developed the game using JavaScript, building the movement mechanics, collectible items, collision detection and scoring system. CSS animations and sound effects add feedback to the gameplay and make the experience more engaging.",
        },
      ],
    },
    {
      title: "Outcome",
      blocks: [
        {
          type: "text",
          text: "The result is a playable browser game combining interactive mechanics with an environmental theme. Developing Dolphin Dash strengthened my JavaScript fundamentals and gave me the opportunity to explore game logic, animation and user interaction.",
        },
      ],
    },
  ],
};
