'use client';

import { useState, useEffect } from 'react';
import CustomSplashCursor from './components/custom-splash-cursor';
import { ColorTheme, colorThemes } from './components/theme-switcher';

export default function Home() {
  const [currentTheme, setCurrentTheme] = useState<ColorTheme>('pink');
  const [key, setKey] = useState(0);

  // Force remount when theme changes
  useEffect(() => {
    setKey((prev) => prev + 1);
  }, [currentTheme]);

  const themes: { name: ColorTheme; bgColor: string }[] = [
    { name: 'pink', bgColor: '#de1d8d' },
    { name: 'peacock', bgColor: '#00aaaa' },
    { name: 'lilac', bgColor: '#9d7aea' },
    { name: 'yellow', bgColor: '#ffeb3b' },
    { name: 'sunset', bgColor: '#ff5c5c' },
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <CustomSplashCursor
        key={key}
        colors={colorThemes[currentTheme]}
        containerClassName="w-full h-full"
        SIM_RESOLUTION={128}
        DYE_RESOLUTION={1440}
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        TRANSPARENT={false}
      >
        <div className="flex flex-col items-center justify-start w-full h-full pt-[100px] gap-10">
          {/* Code Rads Text with blur background */}
          <div className="px-10 py-6 rounded-2xl bg-white/10 backdrop-blur-md">
            <h1 style={{ color: '#ffffff' }} className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider select-none">
              CODE RADS
            </h1>
          </div>
          
          {/* Theme Switcher - Small Color Circles */}
          <div className="flex gap-16">
            {themes.map((theme) => (
              <button
                key={theme.name}
                onClick={() => setCurrentTheme(theme.name)}
                className={`rounded-full transition-all duration-300 hover:scale-125 ${
                  currentTheme === theme.name 
                    ? 'ring-1 ring-white ring-offset-2 ring-offset-black scale-110' 
                    : 'hover:ring-1 hover:ring-white/50'
                }`}
                style={{ 
                  backgroundColor: theme.bgColor,
                  width: '28px',
                  height: '28px'
                }}
                aria-label={`Switch to ${theme.name} theme`}
              />
            ))}
          </div>
        </div>
      </CustomSplashCursor>
    </div>
  );
}
