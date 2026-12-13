# MoneyTrack – Personal Finance Tracker

## 1. Project Overview

MoneyTrack is a modern personal finance tracking web application built with Angular. Its purpose is to help users monitor their income, expenses, transactions and overall financial activity through a clean and responsive user interface.

The application uses a dark visual theme with green accents to provide a clear and organized financial overview.

## 2. Features

- **Dashboard:** Overview of total balance, income and expenses.
- **Transactions:** View and filter transactions by income and expenses.
- **Statistics:** Visual representation of financial activity and monthly statistics.
- **Login and Registration:** User interface for authentication.
- **Add Transaction:** Form for adding new income or expense records.
- **Reusable Components:** Shared components for cards, transaction lists, navigation and filtering.
- **Responsive Design:** Layout adapted for different screen sizes.

## 3. Technologies Used

- Angular 22
- TypeScript
- HTML5
- CSS3
- Angular Material
- Font Awesome
- Node.js
- npm

## 4. Project Structure

The application is organized into pages and reusable components.

```text
src/
└── app/
    ├── components/
    │   ├── footer/
    │   ├── filter-bar/
    │   ├── header/
    │   ├── sidebar/
    │   ├── stat-card/
    │   ├── summary-card/
    │   ├── transaction-item/
    │   └── transaction-list/
    │
    ├── pages/
    │   ├── dashboard/
    │   ├── login/
    │   ├── register/
    │   ├── statistics/
    │   └── transactions/
    │
    └── app.routes.ts
```

## 5. Installation and Setup

To run the project locally:

1. Clone or download the project.
2. Open the project folder in Visual Studio Code.
3. Open the integrated terminal.
4. Install the dependencies:

```bash
npm install
```

5. Start the development server:

```bash
ng serve --open
```

6. Open the application at:

`http://localhost:4200/`

The application automatically reloads when source files are modified.

## 6. Development Commands

Build the project:

```bash
ng build
```

Run unit tests:

```bash
ng