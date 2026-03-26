# Pearson Specter Litt - Command Center

This is a dashboard I built for a legal technology platform. It helps law firms keep track of their foreclosure cases and ensures that no one misses a deadline. The main challenge here was making the forms dynamic so they could change based on the task type and who is looking at them.

## Features

- **Dynamic Forms**: Instead of hardcoding every form, I built a system that reads a JSON schema and builds the form automatically. This way, if a new legal step is added, we do not have to write any new code.
- **Conditional Fields**: Fields show or hide themselves based on what you have already typed. For example, if you mark a property as "Delinquent," it will ask for the amount automatically.
- **Role-based Views**: Since different people (Processors vs. Attorneys) have different levels of authority, the form automatically hides certain sections or buttons based on the user's role.
- **Task Queue**: A simple, prioritized list with filters so you can quickly see what needs attention first (based on deadlines or money at risk).

## Technology I used

- **Next.js 15**: For the overall framework and API routes.
- **Tailwind CSS**: For all the styling. I went for a clean, professional look with some "glass" effects on the headers.
- **React Hook Form**: This was helpful for the dynamic forms. I am using a hook to handle all the visibility logic without making the page slow.
- **UI Components**: For the base parts like buttons and inputs.

## Setup

1. Install everything:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Check for errors:

```bash
npm run lint
npm run build
```

The application will be running at `http://localhost:3000`. You can use the toggle in the top right to switch between "Processor" and "Attorney" roles to see how the forms change.
