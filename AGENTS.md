# Agent Guidelines for getintheq.space

## Build/Test/Lint Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run check` - TypeScript type check
- `npm run db:push` - Push database schema changes
- **Testing**: No test framework currently configured

## Code Style Guidelines
- **Language**: TypeScript with strict mode enabled
- **Framework**: Next.js 14 with App Router
- **Imports**: Use path aliases `@/*` for app/, `@/components/*`, `@/lib/*`, `@/hooks/*`, `@shared/*`
- **Components**: Use React.forwardRef for UI components, export both component and variants using CVA
- **Styling**: Tailwind CSS with CSS variables, use `cn()` utility from `@/lib/utils` for className merging
- **Types**: Export type definitions alongside schemas, use Zod for validation with drizzle-zod
- **Database**: Drizzle ORM with PostgreSQL, schemas in `shared/schema.ts`
- **State**: React Query for server state, React hooks for local state
- **File naming**: kebab-case for files, PascalCase for components
- **Error handling**: Return NextResponse.json with appropriate status codes in API routes
- **Async/await**: Prefer over promises, handle errors with try/catch in API routes

## Architecture
- App Router structure: `app/` contains pages, components, and API routes
- Shared types/schemas in `shared/` directory
- UI components follow shadcn/ui patterns with variants and forwardRef
- Database operations use Drizzle ORM with typed schemas