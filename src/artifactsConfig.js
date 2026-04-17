import React from 'react';

const UnityCheatsheet = React.lazy(() => import('./components/artifacts/UnityCheatsheet'));
const BlenderCheatsheet = React.lazy(() => import('./components/artifacts/BlenderCheatsheet'));
const PhotoshopCheatsheet = React.lazy(() => import('./components/artifacts/PhotoshopCheatsheet'));
const ProjectArchitect = React.lazy(() => import('./components/artifacts/ProjectArchitect'));
const ColorLab = React.lazy(() => import('./components/artifacts/ColorLab'));
const DeepWorkTracker = React.lazy(() => import('./components/artifacts/DeepWorkTracker'));

export const ARTIFACTS_LIST = [
  {
    id: 'unity-shortcuts',
    title: "Unity 6.3 Cheatsheet",
    fileName: 'UnityCheatsheet.jsx',
    component: UnityCheatsheet
  },
  {
    id: 'blender-shortcuts',
    title: "Blender 5.0 Master Guide",
    fileName: 'BlenderCheatsheet.jsx',
    component: BlenderCheatsheet
  },
  {
    id: 'photoshop-shortcuts',
    title: "Photoshop 2026 Pro",
    fileName: 'PhotoshopCheatsheet.jsx',
    component: PhotoshopCheatsheet
  },
  {
    id: 'project-architect',
    title: "Project Architect",
    fileName: 'ProjectArchitect.jsx',
    component: ProjectArchitect
  },
  {
    id: 'color-lab',
    title: "Color Lab & Palette",
    fileName: 'ColorLab.jsx',
    component: ColorLab
  },
  {
    id: 'deep-work',
    title: "Deep Work Protocol",
    fileName: 'DeepWorkTracker.jsx',
    component: DeepWorkTracker
  }
];