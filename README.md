This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Shared Components

## Overview

This document identifies reusable UI components in the Taskly application. These components provide consistent UI elements and behaviors across different screens, making the application easier to maintain and extend.

## Shared Components

| # | Component | Description | Used In | Screenshot |
| --- | --- | --- | --- | --- |
| 1 | Navbar | Application top navigation bar | Dashboard, Projects, Tasks | View Component |
| 2 | Sidebar | Main application navigation | Dashboard, Projects, Tasks | View Component |
| 3 | Button | Reusable buttons for primary and secondary actions | Login, Projects, Tasks, Modals | View Component |
| 4 | Input | Standard input field for user data | Login, Add Project, Add Task | View Component |
| 5 | Modal | Reusable dialog for forms and confirmations | Projects, Tasks, Confirmation dialogs | View Component |

---

## Component Details

### 1. Navbar

Description:
The main navigation bar displayed at the top of the application.

Used In:

- Dashboard
- Projects
- Tasks

Why Reusable:
Provides consistent top-level navigation and shared application actions across screens.

Variants:

- Default navigation state
- Responsive navigation state


---

### 2. Sidebar

Description:
The main side navigation component used to navigate between application sections.

Used In:

- Dashboard
- Projects
- Tasks

Why Reusable:
Keeps navigation consistent and allows users to access different application sections from a shared location.

Variants:

- Expanded sidebar
- Collapsed sidebar
- Active navigation item



---

### 3. Button

Description:
A reusable interactive component for triggering application actions.

Used In:

- Login
- Project management
- Task management
- Modal actions
Why Reusable:
Ensures consistent styling, interaction behavior, and accessibility across the application.

Variants:

- Primary
- Secondary
- Outline
- Disabled

---

### 4. Input

Description:
A reusable form element for collecting text and other user input.

Used In:

- Login forms
- Add Project forms
- Add Task forms
-Edit tasks forms

Why Reusable:
Maintains consistent input styling and behavior across different forms.

Variants:

- Default
- Focused
- Disabled
- Error



---

### 5. Modal

Description:
A reusable dialog component for displaying forms, additional information, and confirmation messages.

Used In:

- Confirmation dialogs

Why Reusable:
Provides a consistent dialog layout and interaction pattern without duplicating modal structures across screens.

Variants:

- Form modal
- Confirmation modal
- Information modal



