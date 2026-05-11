# EasyBuild 3D

A startable BIM-lite MVP with three layers:

1. **2D CAD engine**: Konva floor plan canvas, wall drawing, snapping, dimensions, and room detection.
2. **3D engine**: Three.js visualization that extrudes 2D walls into 3D geometry.
3. **BIM layer**: Materials, wall costs, material summaries, and MVP PDF export.

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

> Note: IFC, RVT, and DWG exports are intentionally disabled in this MVP and marked as future BIM integrations.
