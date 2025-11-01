// Type declarations for importing CSS files in TypeScript (Next.js)
// This prevents TypeScript errors for side-effect global CSS imports
declare module '*.css';
declare module '*.scss';
declare module '*.sass';

// Allow importing SVGs as React components if required
declare module '*.svg' {
  import * as React from 'react';
  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}
