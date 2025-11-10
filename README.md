# QGIM Client PC Web

Modern React application built with React 19, TypeScript, Vite, and a comprehensive modern stack.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool with SWC
- **React Router v7+** - Routing with data APIs
- **TanStack Query v5** - Server state management
- **Zustand** - Client state management
- **React Hook Form + Zod** - Forms and validation
- **Ky** - HTTP client
- **Tailwind CSS + shadcn/ui** - Styling and UI components
- **Lucide React** - Icons
- **Motion (Framer Motion)** - Animations
- **TanStack Table v8** - Tables
- **React Virtuoso** - Virtualization
- **dnd-kit** - Drag and drop
- **react-i18next** - Internationalization
- **date-fns** - Date utilities
- **Recharts** - Charts
- **react-dropzone** - File uploads
- **ESLint + Prettier** - Code quality

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy environment file:

```bash
cp .env.example .env
```

4. Start development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── components/        # Shared components
│   ├── ui/           # shadcn/ui components
│   └── layouts/      # Layout components
├── features/         # Feature modules (feature-sliced)
├── hooks/            # Custom hooks
├── lib/              # Libraries & utilities
├── router/           # Routing configuration
├── services/         # API services
├── store/            # State management (Zustand)
├── styles/           # Global styles
├── types/            # TypeScript types
└── main.tsx          # Entry point
```

## Adding shadcn/ui Components

Install components using the shadcn CLI:

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add dialog
# ... etc
```

## Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `eslint.config.js` - ESLint configuration (Flat Config)
- `prettier.config.js` - Prettier configuration
- `components.json` - shadcn/ui configuration

## Environment Variables

See `.env.example` for available environment variables.

## License

MIT
