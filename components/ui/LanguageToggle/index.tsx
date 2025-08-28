"use client";

import { Button } from "../Button";
import { useLanguage } from "../LanguageProvider";

export function LanguageToggle() {
  const { lang, toggle } = useLanguage();

  const label = lang === "en" ? "EN" : "日本";
  const aria = lang === "en" ? "Switch to Japanese" : "英語に切り替え";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggle}
      aria-label={aria}
      className="h-9 w-10 p-0 font-semibold tracking-wide"
      title={aria}
    >
      {label}
    </Button>
  );
}
