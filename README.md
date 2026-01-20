# Drizzle Neon Postgres Next.js Todo App

A modern, full-stack todo application built with Next.js 16, TypeScript, Drizzle ORM, and Neon PostgreSQL. This project demonstrates server-side rendering, server actions, and database integration with a clean, responsive UI using Tailwind CSS.

## 🚀 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL (hosted on Neon)
- **ORM**: Drizzle ORM
- **Package Manager**: pnpm
- **Deployment**: Ready for Vercel/Netlify

## ✨ Features

- ✅ Add new todos with a simple form
- 📝 View all todos in a clean list
- 🗄️ Persistent storage with PostgreSQL
- 🔄 Server-side rendering and data fetching
- 🎨 Responsive design with Tailwind CSS
- ⚡ Server Actions for form handling
- 🔧 TypeScript for type safety

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- pnpm package manager (`npm install -g pnpm`)
- A Neon PostgreSQL database account

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd drizzle-neon-postgres-next-ts
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="your-neon-database-connection-string"
   ```
   Get your connection string from [Neon Console](https://console.neon.tech/).

4. **Set up the database:**
   ```bash
   # Generate and run migrations
   pnpm drizzle-kit migrate
   ```

## 🚀 Running the Application

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page with todos
├── components/
│   ├── add-todo.tsx         # Form to add new todos
│   └── todo-list.tsx        # Display list of todos
├── actions/
│   └── todo-actions.ts      # Server actions for todo operations
└── db/
    └── drizzle/
        ├── drizzle.ts       # Database connection
        ├── schema.ts        # Database schema
        └── migrations/      # Database migrations
```

## 🗄️ Database Schema

The application uses a simple `todo` table:

```sql
CREATE TABLE todo (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    done BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

## 🚀 Deployment

This app is ready to deploy on Vercel:

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Add your `DATABASE_URL` environment variable in Vercel dashboard
4. Deploy!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
