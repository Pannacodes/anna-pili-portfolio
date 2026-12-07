import type { Project } from "../../types/project";

const categoryCode = `// European AQI → a word, a sentence and a colour
if (aqi < 20) return { label: "Good", ... };
if (aqi < 40) return { label: "Fair", ... };
// … up to "Extremely poor" above 100`;

export const placepulse: Project = {
  slug: "placepulse",
  title: "PlacePulse",
  summary:
    "A community-driven platform for discovering and sharing local environmental information. Features interactive location management, CRUD functionality and real-time air quality data through API integration.",
  cardImage: "/images/projects/placepulse/card.png",
  eyebrow: "Case study · React web app",
  overview:
    "PlacePulse shows the air quality of places people care about, in a way that reads like a weather app: a clear word first, the numbers only if you want them. People add a place and their connection to it, and the app fetches live air quality and weather for its location.",
  technologies: [
    "JavaScript",
    "React",
    "Vite",
    "Tailwind CSS",
    "React Router",
    "Axios",
    "Node.js",
    "JSON Server",
    "Open-Meteo API",
  ],
  liveUrl: "https://place-pulse-snowy.vercel.app/",
  codeLinks: [
    {
      label: "Frontend code",
      href: "https://github.com/Pannacodes/PlacePulse-client",
    },
    {
      label: "Backend code",
      href: "https://github.com/Pannacodes/PlacePulse-server",
    },
  ],

  sections: [
    {
      title: "The context",
      blocks: [
        {
          type: "lead",
          text: "Everyone checks the weather, but few people check the air. Air quality data is public, yet it usually comes as indexes, units and pollutant names that mean little to most people.",
        },
        {
          type: "text",
          tone: "muted",
          text: "My goal was an accessible air quality app that feels as intuitive as a weather app, tied to places people actually care about: where they live, grew up, travel or simply love.",
        },
      ],
    },

    {
      title: "Designing the experience",
      blocks: [
        {
          type: "lead",
          text: "Every place pairs a personal story with live environmental data. The data is written for people first and specialists second.",
        },
        {
          type: "terms",
          label: "Principles",
          columns: 2,
          items: [
            {
              term: "Words before numbers",
              description:
                "“Good” or “Poor” comes first, large; the index value sits underneath.",
            },
            {
              term: "Details on demand",
              description:
                "Pollutant levels stay hidden until you ask for “More details”.",
            },
            {
              term: "Explain the jargon",
              description:
                "An ⓘ next to each pollutant says what it is and how it affects health.",
            },
            {
              term: "Context and sources",
              description:
                "The home page explains air pollution and links the EEA, WHO and Open-Meteo.",
            },
          ],
        },
      ],
    },

    {
      title: "Application architecture",
      blocks: [
        {
          type: "text",
          text: "PlacePulse is a React app with client-side routing. Places are stored by a small JSON Server API, and live environmental data comes straight from Open-Meteo’s free APIs. The two flows below show how they work together.",
        },
        {
          type: "architecture",
          label: "Adding a place",
          layers: [
            {
              name: "Add form",
              technologies: [
                "JavaScript",
                "React",
                "Vite",
                "Tailwind CSS",
                "React Router",
                "Axios",
              ],
              notes: ["The user types a place name, not coordinates"],
            },
            {
              name: "Open-Meteo Geocoding",
              notes: ["Finds the place", "Returns its name, country and coordinates"],
            },
            {
              name: "Places API",
              technologies: ["Node.js", "JSON Server"],
              notes: ["`POST /places` saves the place in `db.json`"],
            },
          ],
          connections: ["place name", "place + coordinates"],
        },
        {
          type: "architecture",
          label: "Opening a place",
          layers: [
            {
              name: "Places API",
              notes: ["`GET /places/:id` returns the saved place and its coordinates"],
            },
            {
              name: "Open-Meteo Air Quality + Forecast",
              notes: [
                "Current AQI, PM2.5, PM10, NO₂, ozone and UV",
                "Current temperature and humidity",
              ],
            },
            {
              name: "Place page",
              notes: [
                "Values become words, a gauge and cards",
                "Each source has its own loading and error state",
              ],
            },
          ],
          connections: ["coordinates", "current values"],
          caption:
            "Every request is sent from the browser: the Places API and Open-Meteo never talk to each other.",
        },
        {
          type: "callout",
          text: "Key idea: coordinates are the link. A typed place name is turned into latitude and longitude once, when the place is added. They are stored with the place, so every visit can ask Open-Meteo for live data directly.",
        },
        {
          type: "text",
          tone: "note",
          text: "There is no backend code of my own: JSON Server creates the CRUD routes from a single JSON file.",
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
              title: "Air quality at a glance",
              whatItDoes:
                "Each place shows one word for its air, such as “Fair”, with a plain sentence and a coloured gauge, like a forecast.",
              howItWorks:
                "`getAqiCategory` maps the European AQI to the six European Environment Agency bands, each with a label, description and colour. The gauge marker is the AQI as a percentage, clamped to 0–100.",
            },
            {
              title: "Pollutant details on demand",
              whatItDoes:
                "“More details” opens PM2.5, PM10, NO₂ and ozone, each with its own rating, its value in μg/m³ and an ⓘ explanation.",
              howItWorks:
                "`getPollutantCategory` grades each pollutant against its own EEA thresholds, since the same number means different things for different pollutants. A `showDetails` state toggles the section.",
            },
            {
              title: "Adding a place by name",
              whatItDoes:
                "People type a place name, not coordinates. If the name isn’t found, they’re asked to check the spelling.",
              howItWorks:
                "On submit, the name goes to the Open-Meteo Geocoding API. The first result’s name, country and coordinates are combined with the form fields and saved with a `POST` to the Places API.",
            },
          ],
        },
        {
          type: "text",
          tone: "note",
          text: "A smaller touch: the places list combines a text search with connection and country filters; the country options are built from the saved places with `new Set`.",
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
              title: "Turning data into words",
              summary:
                "Open-Meteo returns raw numbers. To make them readable, I encoded the EEA categories as simple threshold functions that return a label, a sentence and a colour:",
              code: categoryCode,
              note: "The colour always comes with a word, so the rating doesn’t depend on colour alone.",
              learned:
                "Making data accessible is mostly a design job: choosing the categories, the wording and what to hide took more thought than fetching the data.",
            },
            {
              title: "Three APIs, loaded independently",
              summary:
                "A place page depends on three requests: the place itself, then air quality and weather for its coordinates. Each source has its own loading and error state, so a slow or failed request shows its own message instead of breaking the page.",
              limitation:
                "The UV index comes from the air quality response, so the weather card waits for both. If air quality fails, the weather is hidden even when it loaded.",
              learned:
                "Splitting state per data source makes partial failures manageable, but dependencies between sources need handling too.",
            },
            {
              title: "JSON Server as the backend",
              summary:
                "I used JSON Server so I could focus on the frontend: it turns `db.json` into a full REST API for places in a few lines. Editing a place updates the name, connection and story with a `PATCH`; the location stays fixed, because changing it would mean geocoding it again.",
              limitation:
                "There are no accounts, so anyone can edit or delete any place; deleting only asks for a confirmation. All data lives in one JSON file.",
              learned:
                "A mock API is a fast way to build and test a real interface. A public app needs a real database and ownership rules.",
            },
            {
              title: "Frontend decisions",
              summary: "I kept the frontend simple and readable:",
              points: [
                {
                  term: "Styling",
                  description:
                    "Tailwind CSS with colour tokens as CSS variables, so dark mode only redefines the variables.",
                },
                {
                  term: "State",
                  description:
                    "Local `useState` in each page, with `useEffect` for fetching. No global state was needed.",
                },
                {
                  term: "Feedback",
                  description:
                    "Loading spinners, error messages and an empty state when no place matches the filters.",
                },
              ],
              learned:
                "Small, page-level state kept each screen easy to follow.",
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
            { value: "3", label: "Open-Meteo APIs" },
            { value: "4", label: "pollutants explained" },
            { value: "6", label: "air quality levels" },
            { value: "8", label: "days from first to last commit" },
          ],
        },
        {
          type: "text",
          text: "PlacePulse lets people share places that matter to them and see their current air quality and weather in plain language. It’s a learning project built in a week: the backend is a mock API and there are no accounts or tests, but it shows how public environmental data can be made approachable.",
        },
        {
          type: "learnings",
          skills: [
            "Integrating and combining several external APIs",
            "Turning raw data into plain-language categories",
            "CRUD flows with React Router, forms and Axios",
            "Loading, error and empty states",
            "Theming with Tailwind CSS and CSS variables",
          ],
          improvements: [
            "Show the weather even when the air quality request fails",
            "Let people choose between places with the same name when geocoding, e.g. several “Valencia”s",
            "Remember the light/dark choice and follow the system setting",
            "A real database and accounts, so only contributors can edit their places",
          ],
        },
      ],
    },
  ],
};
