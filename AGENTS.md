# AGENTS.md - Development Guidelines

## Build & Development Commands

- `pnpm dev` - Start development server (port 3004)
- `pnpm build` - Build for production
- `pnpm check` - Run prettier and eslint with auto-fix
- `pnpm format` - Run prettier formatting

No test commands are currently configured in this project.

## Code Style Guidelines

### Imports & Organization
- Import statements from `@/` for local imports (path alias configured in tsconfig)
- Group imports: external dependencies first, then local imports
- Use ES6 module syntax (`import`/`export`)

### Types & Type Safety
- Strict TypeScript mode enabled (`strict: true`, `strictNullChecks: true`)
- Always provide explicit return types for functions
- Use `type` for type declarations, `interface` for objects when extending
- Define context types inline (e.g., `interface MyRouterContext`)
- Enforce `noUnusedLocals` and `noUnusedParameters` - remove all unused code

### Naming Conventions
- PascalCase for React components, interfaces, and types
- camelCase for functions, variables, and properties
- Use descriptive names for context providers (e.g., `AppConvexProvider`)

### React & Component Patterns
- Use functional components with hooks
- Co-locate route components with route files (TanStack Router pattern)
- Export `Route` object for route definitions (TanStack Router requirement)
- Use destructuring for props with TypeScript types

### Error Handling
- Use try-catch for async operations in Convex functions
- Validate data with Convex's schema validation (`v.string()`, `v.boolean()`, etc.)
- Always include error boundaries for React components when handling async operations

### Formatting & Linting
- ESLint with TanStack Query plugin (`@tanstack/eslint-plugin-query`)
- Prettier for code formatting (run via `pnpm check`)
- Target: ES2022, JSX: react-jsx

### Project Structure
- `/src/routes/` - TanStack Router route definitions
- `/src/integrations/` - Provider integrations (Convex, TanStack Query)
- `/convex/` - Backend functions and schema definitions
