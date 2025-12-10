'use client';

import { useMemo } from 'react';
import SplashCursor from './splash-cursor';

export interface ColorPalette {
  r: number;
  g: number;
  b: number;
}

interface CustomSplashCursorProps {
  colors: ColorPalette[];
  containerClassName?: string;
  children?: React.ReactNode;
  SIM_RESOLUTION?: number;
  DYE_RESOLUTION?: number;
  DENSITY_DISSIPATION?: number;
  VELOCITY_DISSIPATION?: number;
  PRESSURE?: number;
  CURL?: number;
  SPLAT_RADIUS?: number;
  SPLAT_FORCE?: number;
  TRANSPARENT?: boolean;
}

export default function CustomSplashCursor({
  colors,
  containerClassName,
  children,
  SIM_RESOLUTION,
  DYE_RESOLUTION,
  DENSITY_DISSIPATION,
  VELOCITY_DISSIPATION,
  PRESSURE,
  CURL,
  SPLAT_RADIUS,
  SPLAT_FORCE,
  TRANSPARENT,
}: CustomSplashCursorProps) {
  // Inject custom colors into the component by monkey-patching Math.random temporarily
  const enhancedChildren = useMemo(() => {
    // Store colors globally for access within SplashCursor
    if (typeof window !== 'undefined') {
      (window as any).__splashCursorColors = colors;
    }
    return children;
  }, [colors, children]);

  return (
    <SplashCursor
      containerClassName={containerClassName}
      usePrimaryColors={true}
      SIM_RESOLUTION={SIM_RESOLUTION}
      DYE_RESOLUTION={DYE_RESOLUTION}
      DENSITY_DISSIPATION={DENSITY_DISSIPATION}
      VELOCITY_DISSIPATION={VELOCITY_DISSIPATION}
      PRESSURE={PRESSURE}
      CURL={CURL}
      SPLAT_RADIUS={SPLAT_RADIUS}
      SPLAT_FORCE={SPLAT_FORCE}
      TRANSPARENT={TRANSPARENT}
    >
      {enhancedChildren}
    </SplashCursor>
  );
}
