import type { Project } from "../../types/project";

export const treasureHunt: Project = {
  slug: "treasure-hunt",
  title: "Treasure Hunt",
  summary:
    "An interactive, personalised treasure hunt built as a web application. Combines storytelling, clues and interactive challenges to create an engaging digital experience.",
  cardImage: "/images/projects/treasure-hunt/card.png",
  eyebrow: "Project · Interactive web experience",
  overview:
    "Treasure Hunt is a personalised, interactive web experience built around a sequence of story-led clues and challenges. I developed the experience using React, JavaScript and CSS, creating a guided journey that encourages users to explore, solve clues and progress through different stages. The project explores how frontend development and interactive storytelling can be combined to create a more engaging and personal experience than a traditional website.",
  technologies: ["React", "JavaScript", "CSS"],

  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "lead",
          text: "The idea was to create a more personal digital experience, using storytelling and interactive clues to guide someone through a sequence of challenges. Rather than simply presenting information, the experience encourages users to actively take part.",
        },
      ],
    },
    {
      title: "Shaping the product",
      blocks: [
        {
          type: "text",
          text: "I used React, JavaScript and CSS to bring the experience to life, combining story-led content with interactive challenges. The structure guides users through the different stages of the hunt, connecting each clue to the next part of the experience.",
        },
      ],
    },
    {
      title: "Outcome",
      blocks: [
        {
          type: "text",
          text: "The result is a personalised browser-based experience that combines storytelling and interaction. This project gave me an opportunity to explore how frontend development can be used to create something engaging beyond a traditional website.",
        },
      ],
    },
  ],
};
