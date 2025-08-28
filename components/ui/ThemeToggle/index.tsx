"use client";

import { useTheme } from "../ThemeProvider";
import { Button } from "../Button";

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);


export function ThemeToggle() {
  const { theme, setTheme, actualTheme } = useTheme();

  const cycleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const getIcon = () => {
    return actualTheme === 'light' ? <SunIcon /> : <MoonIcon />;
  };

  const getLabel = () => {
    return actualTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  };

  return (
    <div className="flex items-center justify-center">
      <Button
        variant="ghost"
        size="sm"
        onClick={cycleTheme}
        aria-label={getLabel()}
        className="h-9 w-9 p-0 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center justify-center"
      >
        {getIcon()}
      </Button>
    </div>
  );
}
