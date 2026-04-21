// HeaderLanguageSelector.tsx
import React, { useState, useRef, useEffect } from "react";
import { Globe } from 'lucide-react';

type Lang = {
  code: string;
  label: string;   // 사용자가 보는 이름
  native: string;  // 그 언어 자기 이름 (Deutsch, English 등)
};

const LANGS: Lang[] = [
  { code: "de", label: "German", native: "Deutsch" },
  { code: "en", label: "English", native: "English" },
  { code: "fr", label: "French", native: "Français" }
];

interface Props {
  currentLang?: string;                          // 현재 언어 코드 (없으면 de)
  onChange?: (langCode: string) => void;         // 실제 라우팅/i18n 변경 훅
}

export const HeaderLanguageSelector: React.FC<Props> = ({
  currentLang = "de",
  onChange
}) => {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const current = LANGS.find(l => l.code === currentLang) ?? LANGS[0];

  const toggle = () => setOpen(o => !o);

  const close = () => setOpen(false);

  const handleSelect = (code: string) => {
    if (code === currentLang) {
      close();
      return;
    }
    onChange?.(code);
    close();
    buttonRef.current?.focus();
  };

  // 바깥 클릭 닫기
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        !buttonRef.current?.contains(e.target as Node) &&
        !listRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // ESC 키로 닫기
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div className="lang-switcher" style={{color: "#fff"}}>
      <Globe />
      <button
        ref={buttonRef}
        type="button"
        className="lang-switcher__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="header-language-list"
        onClick={toggle}
      >
        <span className="lang-switcher__code">
          {current.code.toUpperCase()}
        </span>
        <span className="lang-switcher__native">
          {current.native}
        </span>
        <span className="lang-switcher__chevron" aria-hidden="true">
          ▾
        </span>
      </button>

      <ul
        ref={listRef}
        id="header-language-list"
        className={`lang-switcher__dropdown ${open ? "is-open" : ""}`}
        role="listbox"
        aria-label="Select language"
      >
        {LANGS.map(lang => (
          <li key={lang.code}>
            <button
              type="button"
              className={`lang-switcher__option ${
                lang.code === currentLang ? "is-active" : ""
              }`}
              role="option"
              aria-selected={lang.code === currentLang}
              onClick={() => handleSelect(lang.code)}
            >
              <span className="lang-switcher__option-code">
                {lang.code.toUpperCase()}
              </span>
              <span className="lang-switcher__option-native">
                {lang.native}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};