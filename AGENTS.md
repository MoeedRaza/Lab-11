# Repository Guidelines

## Project Structure & Module Organization

The storefront keeps its HTML entry pages and product artwork at the root. React pages, reusable components, and hooks live in `src/`, with shared styling in `style.css` and browser-side API helpers in `store.js`. The active ASP.NET Core API and PostgreSQL store live in `backend/dotnet/`. The earlier NestJS implementation remains in `backend/src`, and `backend/server.js` is a legacy Express implementation. Manual checks are documented in `TEST_CASES.md`.

## Build, Test, and Development Commands

Run the storefront API from `backend/dotnet/`:

- `dotnet build` compiles the ASP.NET Core API.
- `dotnet run --urls http://localhost:3000` runs it on the port expected by `store.js`.

The NestJS project has separate npm scripts in `backend/package.json`; it is not the backend currently documented for the storefront.

From the repository root, install frontend dependencies with `npm ci` and serve the storefront at `http://localhost:5500` with `npm run dev`. Run `npm run build` to compile the storefront. Use `TEST_CASES.md` for the documented API and browser checks.

## Coding Style & Naming Conventions

Follow the existing TypeScript style: two-space indentation, single-quoted strings, semicolons, and feature-specific NestJS modules, controllers, and services. Use PascalCase for classes and interfaces, camelCase for methods and variables, and descriptive lowercase feature directories. Keep browser JavaScript and CSS consistent with neighboring code; use kebab-case for CSS classes and IDs.

## Testing Guidelines

Build the .NET backend after C# changes with `dotnet build`. For behavior changes, start the API and frontend and exercise the affected route and page using `TEST_CASES.md` as a starting point. Verify error cases as well as successful requests. Use a separate test database when a clean state is needed.

## Commit & Pull Request Guidelines

Git history currently contains only an initial commit, so no established message convention is available. Use short, imperative commit subjects, optionally scoped (for example, `backend: validate cart quantity`). Pull requests should explain the change and its manual verification, link relevant issues when available, and include screenshots for visible storefront changes.

## Configuration

The frontend expects the API at `http://localhost:3000` in `store.js`. Keep generated output, dependencies, local environment files, and runtime data out of commits; `.gitignore` already excludes these paths.
