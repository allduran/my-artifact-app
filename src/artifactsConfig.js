import React from 'react';

const UnityCheatsheet = React.lazy(() => import('./components/artifacts/UnityCheatsheet'));
const BlenderCheatsheet = React.lazy(() => import('./components/artifacts/BlenderCheatsheet'));
const PhotoshopCheatsheet = React.lazy(() => import('./components/artifacts/PhotoshopCheatsheet'));
const ProjectArchitect = React.lazy(() => import('./components/artifacts/ProjectArchitect'));
const ColorLab = React.lazy(() => import('./components/artifacts/ColorLab'));
const DeepWorkTracker = React.lazy(() => import('./components/artifacts/DeepWorkTracker'));
const AspectRatioCalculator = React.lazy(() => import('./components/artifacts/AspectRatioCalculator'));
const BoilerplateGenerator = React.lazy(() => import('./components/artifacts/BoilerplateGenerator'));
const VisualLightingRefPro = React.lazy(() => import('./components/artifacts/VisualLightingRefPro'));
const LoreAssetGenerator = React.lazy(() => import('./components/artifacts/LoreAssetGenerator'));

export const ARTIFACTS_LIST = [
  { id: 'unity-shortcuts', title: "Unity 6.3 Cheatsheet", fileName: 'UnityCheatsheet.jsx', component: UnityCheatsheet, category: 'GUIAS' },
  { id: 'blender-shortcuts', title: "Blender 5.0 Master Guide", fileName: 'BlenderCheatsheet.jsx', component: BlenderCheatsheet, category: 'GUIAS' },
  { id: 'photoshop-shortcuts', title: "Photoshop 2026 Pro", fileName: 'PhotoshopCheatsheet.jsx', component: PhotoshopCheatsheet, category: 'GUIAS' },
  { id: 'project-architect', title: "Project Architect", fileName: 'ProjectArchitect.jsx', component: ProjectArchitect, category: 'DEV' },
  { id: 'color-lab', title: "Color Lab & Palette", fileName: 'ColorLab.jsx', component: ColorLab, category: 'DISEÑO' },
  { id: 'deep-work', title: "Deep Work Protocol", fileName: 'DeepWorkTracker.jsx', component: DeepWorkTracker, category: 'PRODUCTIVIDAD' },
  { id: 'aspect-ratio-calculator', title: "Aspect Ratio Calculator", fileName: 'AspectRatioCalculator.jsx', component: AspectRatioCalculator, category: 'DISEÑO' },
  { id: 'boilerplate-generator', title: "Boilerplate Generator", fileName: 'BoilerplateGenerator.jsx', component: BoilerplateGenerator, category: 'DEV' },
  { id: 'visual-lighting-refpro', title: "Visual Lighting RefPro", fileName: 'VisualLightingRefPro.jsx', component: VisualLightingRefPro, category: 'DISEÑO' },
  { id: 'lore-asset-generator', title: "Lore Asset Generator", fileName: 'LoreAssetGenerator.jsx', component: LoreAssetGenerator, category: 'DEV' }
];