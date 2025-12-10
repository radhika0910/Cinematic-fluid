'use client';

import { useState } from 'react';

export type ColorTheme = 'pink' | 'peacock' | 'lilac' | 'yellow' | 'sunset';

export interface ColorPalette {
  r: number;
  g: number;
  b: number;
}

export const colorThemes: Record<ColorTheme, ColorPalette[]> = {
  pink: [
    { r: 0xfd / 255, g: 0xd1 / 255, b: 0xd9 / 255 }, // Light pink #fdd1d9
    { r: 0xf5 / 255, g: 0x75 / 255, b: 0xa5 / 255 }, // Medium pink #f575a5
    { r: 0xde / 255, g: 0x1d / 255, b: 0x8d / 255 }, // Hot pink #de1d8d
    { r: 0x9f / 255, g: 0x0e / 255, b: 0x7f / 255 }, // Purple #9f0e7f
    { r: 0x6a / 255, g: 0x05 / 255, b: 0x68 / 255 }, // Deep purple #6a0568
  ],
  peacock: [
    { r: 0xa0 / 255, g: 0xe7 / 255, b: 0xe5 / 255 }, // Light teal #a0e7e5
    { r: 0x56 / 255, g: 0xc5 / 255, b: 0xc2 / 255 }, // Teal #56c5c2
    { r: 0x00 / 255, g: 0x99 / 255, b: 0x99 / 255 }, // Peacock green #009999
    { r: 0x00 / 255, g: 0x6b / 255, b: 0x7f / 255 }, // Deep teal #006b7f
    { r: 0x00 / 255, g: 0x4d / 255, b: 0x5c / 255 }, // Dark peacock #004d5c
  ],
  lilac: [
    { r: 0xe6 / 255, g: 0xd7 / 255, b: 0xff / 255 }, // Light lilac #e6d7ff
    { r: 0xc9 / 255, g: 0xa9 / 255, b: 0xff / 255 }, // Lilac #c9a9ff
    { r: 0x9d / 255, g: 0x7a / 255, b: 0xea / 255 }, // Purple lilac #9d7aea
    { r: 0x7b / 255, g: 0x5a / 255, b: 0xc7 / 255 }, // Deep lilac #7b5ac7
    { r: 0x5a / 255, g: 0x3d / 255, b: 0x9a / 255 }, // Dark purple #5a3d9a
  ],
  yellow: [
    { r: 0xff / 255, g: 0xf9 / 255, b: 0xc4 / 255 }, // Light yellow #fff9c4
    { r: 0xff / 255, g: 0xeb / 255, b: 0x3b / 255 }, // Bright yellow #ffeb3b
    { r: 0xff / 255, g: 0xc1 / 255, b: 0x07 / 255 }, // Amber #ffc107
    { r: 0xff / 255, g: 0x98 / 255, b: 0x00 / 255 }, // Orange #ff9800
    { r: 0xf5 / 255, g: 0x7c / 255, b: 0x00 / 255 }, // Deep orange #f57c00
  ],
  sunset: [
    { r: 0xff / 255, g: 0xd1 / 255, b: 0xdc / 255 }, // Light coral #ffd1dc
    { r: 0xff / 255, g: 0x8a / 255, b: 0x80 / 255 }, // Coral #ff8a80
    { r: 0xff / 255, g: 0x5c / 255, b: 0x5c / 255 }, // Red #ff5c5c
    { r: 0xe9 / 255, g: 0x4b / 255, b: 0x3c / 255 }, // Burnt orange #e94b3c
    { r: 0xc6 / 255, g: 0x28 / 255, b: 0x28 / 255 }, // Deep red #c62828
  ],
};

interface ThemeSwitcherProps {
  currentTheme: ColorTheme;
  onThemeChange: (theme: ColorTheme) => void;
}

export default function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  const themes: { name: ColorTheme; label: string; color: string }[] = [
    { name: 'pink', label: 'Pink', color: 'bg-pink-500' },
    { name: 'peacock', label: 'Peacock', color: 'bg-teal-500' },
    { name: 'lilac', label: 'Lilac', color: 'bg-purple-400' },
    { name: 'yellow', label: 'Yellow', color: 'bg-yellow-400' },
    { name: 'sunset', label: 'Sunset', color: 'bg-orange-500' },
  ];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3 flex gap-3 shadow-lg border border-white/20">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => onThemeChange(theme.name)}
            className={`
              px-4 py-2 rounded-full font-medium transition-all duration-300
              ${currentTheme === theme.name 
                ? 'bg-white text-black scale-105 shadow-md' 
                : 'bg-white/20 text-white hover:bg-white/30 hover:scale-105'
              }
            `}
            aria-label={`Switch to ${theme.label} theme`}
          >
            <span className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${theme.color}`}></span>
              {theme.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
