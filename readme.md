# Interactive 3D Product Viewer

A browser-based 3D product viewer built with Three.js featuring interactive camera controls, real-time lighting, and physically-based materials.

## Features

- Orbit, zoom, and pan controls with smooth damping
- Physically-based rendering with metalness, clearcoat, and reflectivity
- Three-point lighting setup (main, fill, rim)
- Real-time shadow casting
- Auto-rotation with pause on interaction
- Responsive canvas that adapts to any screen size

## Tech Stack

- Three.js
- JavaScript (ES Modules)
- Vite

## Running Locally
```bash
npm install
npm run dev
```


## Concepts Demonstrated

- WebGL rendering pipeline (scene, camera, renderer)
- PerspectiveCamera and OrbitControls
- MeshPhysicalMaterial for realistic surface rendering
- Shadow mapping with PCFSoftShadowMap
- requestAnimationFrame loop for real-time rendering
