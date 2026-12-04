import type { Project } from "../../types/project";

export const placepulse: Project = {
  slug: "placepulse",
  title: "PlacePulse",
  summary:
    "A community-driven platform for discovering and sharing local environmental information. Features interactive location management, CRUD functionality and real-time air quality data through API integration.",
  cardImage: "/images/projects/placepulse/card.png",
  eyebrow: "Project · Frontend web app",
  overview:
    "PlacePulse is an interactive web application that connects places, people and environmental information. I developed the platform to let users discover, contribute and manage locations, while bringing environmental data into the experience through the Open-Meteo Air Quality API. Built with React, the application combines location-based content, CRUD functionality and external API integration to explore how community-shared places and environmental information can come together in one platform.",
  technologies: [
    "React",
    "React Router",
    "Axios",
    "JSON Server",
    "Open-Meteo API",
  ],

  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "lead",
          text: "Places are connected to the people who live there, have travelled there or simply feel attached to them. PlacePulse explores this connection by bringing together user-contributed locations and environmental information, offering a different way to discover places around the world.",
        },
      ],
    },
    {
      title: "Shaping the product",
      blocks: [
        {
          type: "text",
          text: "I focused on creating an interactive experience where users could explore, add, edit and manage locations. The application integrates the Open-Meteo Air Quality API to bring environmental data into the experience. React Router and Axios support navigation and communication with the data source.",
        },
      ],
    },
    {
      title: "Outcome",
      blocks: [
        {
          type: "text",
          text: "The result is a location-sharing application combining CRUD functionality with external environmental data. This project helped me develop my understanding of API integration, application state and building multi-page experiences with React.",
        },
      ],
    },
  ],
};
