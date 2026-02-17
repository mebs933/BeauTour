# Portfolio

A Next.js + React Three Fiber portfolio site with a liminal glossy 3D UI concept.

## Features

- **3D Scene**: Built with `@react-three/fiber` and `@react-three/drei`.
- **Liminal Drift**: Subtle floating motion for UI elements using `useDrift` hook.
- **Responsive Layout**: Adapts between row (desktop) and stack (mobile) layouts.
- **Asset Management**: Automatic fallback to placeholders if GLB models are missing.
- **E2E Testing**: Playwright tests for critical user flows.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Adding Projects

To add a new project, edit `src/data/projects.ts`:

```typescript
export const projects: Project[] = [
  {
    id: "new-project",
    title: "New Project",
    description: "Description here.",
    image: "/projects/new-image.jpg",
    tech: ["React", "Three.js"],
  },
  // ...
];
```

Place the project image in `public/projects/`.

## Replacing Placeholders with GLB Models

The project uses a manifest system to map model names to files.

1. Place your `.glb` or `.gltf` files in `public/models/`.
2. Update `src/assets/manifest.ts` to match your filenames:

   ```typescript
   export const models = {
     navPill: "my_nav_pill.glb",
     title: "my_title.glb",
     card: "my_card.glb",
     toggle: "my_toggle.glb",
   };
   ```

3. The `Model` component will automatically load the file if it exists. If not, it renders a fallback placeholder mesh.

**Note:** `Environment` and `Text` components are currently commented out in `src/components/Experience.tsx` to ensure stability in environments without external network access (like some CI/sandboxes). Uncomment them to enable HDR lighting and 3D text.

## Testing

Run Playwright tests:

```bash
npx playwright test
```
