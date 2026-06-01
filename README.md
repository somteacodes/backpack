# Backpack — QS Web Dashboard

A demo of the job review screen for Backpack, showing how office staff review submitted jobs, check automatically
calculated costs, and approve or reject work for billing.

Built with React 19, Vite, Tailwind CSS v4, and TanStack Router.

## What it does

- Shows a job detail screen with daily logs, materials, plant, and vehicle info
- Calculates costs live as you edit quantities and rates
- Lets you approve a job (locks costs) or reject it (requires a reason)
- Flags overlapping time entries across jobs

## Running locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.

## Running tests

```bash
npm test
```

## Building for production

```bash
npm run build
npm run preview
```
