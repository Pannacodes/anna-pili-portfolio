import type { Project } from "../../types/project";

const membershipQuery = `// Only returns the group if the user is a member
Group.findOne({ _id: groupId, members: req.payload._id })`;

export const mycircle: Project = {
  slug: "mycircle",
  title: "MyCircle",
  summary:
    "A full-stack application providing a shared space for households, couples and friends to organise everyday tasks and activities. Features authentication, group management and collaborative functionality.",
  cardImage: "/images/projects/mycircle/card.png",
  eyebrow: "Case study · Full-stack web app",
  overview:
    "MyCircle is a full-stack web application where households, couples and groups of friends share tasks, activities and a shopping list in a private space. I built it with the MERN stack while learning web development.",
  technologies: [
    "JavaScript",
    "React",
    "Vite",
    "React Router",
    "Axios",
    "Tailwind CSS",
    "FullCalendar",
    "Node.js",
    "Express",
    "MongoDB",
    "Mongoose",
    "JWT",
    "bcrypt",
  ],
  liveUrl: "https://mycircle-ten.vercel.app/login",
  codeLinks: [
    {
      label: "Frontend code",
      href: "https://github.com/Pannacodes/MyCircle-client",
    },
    {
      label: "Backend code",
      href: "https://github.com/Pannacodes/MyCircle-server",
    },
  ],
  heroImage: {
    src: "/images/projects/mycircle/hero.png",
    alt: "The MyCircle dashboard showing the shared calendar",
    label: "Hero screenshot: dashboard with the calendar (desktop)",
  },

  sections: [
    {
      title: "The context",
      blocks: [
        {
          type: "lead",
          text: "Shared plans, tasks and errands often end up scattered across chats, notes and apps. MyCircle brings them into one private place, shared only with the people in a group: a household, a couple or friends.",
        },
        {
          type: "text",
          tone: "muted",
          text: "My goal was to build a complete full-stack application, with accounts, a database, an API and an interface working together, around real logic: who belongs to which group and who may do what.",
        },
      ],
    },

    {
      title: "Designing the experience",
      blocks: [
        {
          type: "lead",
          text: "Everything in MyCircle belongs to a private group and is visible only to its members. Each group switches on just the modules it needs.",
        },
        {
          type: "terms",
          label: "Modules",
          columns: 3,
          items: [
            {
              term: "Tasks",
              description: "Assignee, due date and a completed state.",
            },
            {
              term: "Activities",
              description:
                "Category, date and location. Members can join or leave.",
            },
            {
              term: "Shopping",
              description: "A shared list with items to check off.",
            },
          ],
        },
        {
          type: "terms",
          label: "Experience",
          columns: 2,
          items: [
            {
              term: "Adaptive navigation",
              description:
                "A navbar for the account, plus a group sidebar that shows only the enabled modules.",
            },
            {
              term: "One dashboard",
              description:
                "A single calendar of what’s coming up across all of a user’s groups.",
            },
            {
              term: "Easy to scan",
              description: "Search, filters and empty states on the lists.",
            },
            {
              term: "Light and dark mode",
              description: "Both themes are supported.",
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
          text: "MyCircle uses the MERN stack. The React app talks to a REST API built with Express, which reads and writes data in MongoDB through Mongoose.",
        },
        {
          type: "architecture",
          layers: [
            {
              name: "Frontend",
              technologies: [
                "JavaScript",
                "React",
                "Vite",
                "Tailwind CSS",
                "React Router",
                "Axios",
                "FullCalendar",
              ],
              notes: [
                "Pages keep their own state",
                "Axios adds the JWT to each request",
              ],
            },
            {
              name: "Backend API",
              technologies: ["Node.js", "Express", "JWT", "bcrypt"],
              notes: [
                "`verifyToken` checks the JWT",
                "`verifyGroupOwner` guards owner routes",
                "Route handlers query the database",
              ],
            },
            {
              name: "Database",
              technologies: ["MongoDB", "Mongoose"],
              notes: [
                "User, Group, Task, Activity, Shopping",
                "Items point to a group",
              ],
            },
          ],
          connections: ["REST requests, JSON responses", "Mongoose queries"],
          caption:
            "Requests flow left to right; responses travel back the same way.",
        },
        {
          type: "callout",
          text: "Key idea: every task, activity and shopping item stores the group it belongs to, and each group lists its owners and members. Privacy comes down to one question: is this user a member of the item’s group?",
        },
        {
          type: "text",
          tone: "note",
          text: "The route handlers sit directly in the route files; I did not use a separate controller layer.",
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
              title: "Accounts and private groups",
              whatItDoes:
                "People sign up, log in and create groups. The creator becomes the first owner and can add people by email.",
              howItWorks:
                "Passwords are checked against a strength rule and hashed with `bcrypt`. Login returns a 7-day JWT that the app keeps in `localStorage` and verifies on every page load. Deleting a group also deletes its items, since MongoDB doesn’t cascade deletes.",
            },
            {
              title: "Owners and members",
              whatItDoes:
                "Owners manage the group: they edit its details, manage members and turn modules off. Members use its content, and anyone can leave.",
              howItWorks:
                "A group stores two arrays of user references, `owners` and `members`, and the creator starts in both. Separate endpoints promote, remove and leave, and an `isOwner` check decides which controls the interface shows.",
              image: {
                src: "/images/projects/mycircle/group-settings.png",
                alt: "The group settings page",
                label: "Screenshot: group settings with members and owners",
              },
            },
            {
              title: "Modular groups",
              whatItDoes:
                "Each group turns on only the modules it needs, and the sidebar shows just those.",
              howItWorks:
                "The group stores an `enabledModules` array of fixed names. Endpoints add or remove a module, and the layout filters its sidebar links against that array.",
              image: {
                src: "/images/projects/mycircle/dashboard.png",
                alt: "The dashboard calendar",
                label: "Screenshot: dashboard calendar with tasks and activities",
              },
            },
          ],
        },
        {
          type: "text",
          tone: "note",
          text: "A smaller touch: activities have participants who can join or leave with one click.",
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
              title: "From one owner to several",
              summary:
                "My first `Group` model stored a single owner. I changed it to an `owners` array, which suits couples or households where several people manage things. That meant new endpoints to promote, remove and leave, and a rule for when the last owner leaves: a remaining member is promoted at random. It’s a simple rule, and it doesn’t cover an empty group.",
              learned:
                "One data-model change ripples through the API and the UI. Next time I’d plan edge cases first, and let owners pick a successor.",
            },
            {
              title: "Authentication and authorisation",
              summary:
                "`verifyToken` checks who is calling by verifying the JWT. `verifyGroupOwner` then returns a 403 unless the user is an owner. For member access, the check lives in the query itself, so non-members simply get a 404:",
              code: membershipQuery,
              note: "The interface hides owner controls only for convenience. The real enforcement is on the server.",
              limitation:
                "The checks are copied by hand into each handler and aren’t consistent: the shopping routes skip the membership check, and enabling a module needs a login but not ownership. There are no automated tests either, so I wouldn’t call the app secure.",
              learned:
                "Authentication and authorisation are different problems, and authorisation belongs on the server for every route. Shared middleware would make missed checks less likely.",
            },
            {
              title: "Keeping navigation in sync",
              summary:
                "The sidebar lives in the layout, but modules change on the settings page, and the two don’t share state. After a change, the settings page dispatches a custom event, `mycircle:group-updated`. The layout listens for it and refetches the enabled modules.",
              learned:
                "It avoids a state library, but the link is hidden. In a larger app I’d move the group data into a shared context.",
            },
            {
              title: "Frontend decisions",
              summary: "I kept the frontend deliberately simple:",
              points: [
                {
                  term: "Styling",
                  description:
                    "Tailwind CSS with a few custom components, such as a shared `Button`, and colour tokens in CSS.",
                },
                {
                  term: "State",
                  description:
                    "One auth context plus local `useState`. Every page fetches in `useEffect` and tracks loading and error state.",
                },
                {
                  term: "Login check",
                  description:
                    "A “Verifying your circle…” screen avoids a flash of the login page for returning users.",
                },
              ],
              learned: "Plain React state was enough for an app of this size.",
            },
          ],
        },
      ],
    },

    {
      title: "Outcome and learnings",
      blocks: [
        {
          // Numbers taken from the code: models, modules, roles, repositories
          type: "stats",
          items: [
            { value: "5", label: "data models" },
            { value: "3", label: "group modules" },
            { value: "2", label: "group roles" },
            { value: "2", label: "repositories" },
          ],
        },
        {
          type: "text",
          text: "MyCircle is a full-stack app where people create private groups, switch on the modules they need and manage shared tasks, activities and a shopping list, with a dashboard calendar tying the dates together. It’s a learning project: it has no automated tests and isn’t production-ready, but it covers the full path from database to interface.",
        },
        {
          type: "learnings",
          skills: [
            "Data modelling with MongoDB and Mongoose",
            "REST APIs with Express and JWT authentication",
            "React routing, state and forms with Axios",
            "Custom UI with Tailwind CSS and FullCalendar",
            "Reviewing my own code critically",
          ],
          improvements: [
            "Consistent permissions: add the shopping membership check and a shared `verifyGroupMember` middleware",
            "Automated tests for authentication and permissions",
            "Let owners choose a successor when they leave",
            "Filter by group on the server, not in the browser",
            "Store the token in an `httpOnly` cookie",
          ],
        },
      ],
    },
  ],
};
