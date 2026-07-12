import { useState, useLayoutEffect } from "react";
import TopContent from "./TopContent.jsx";
import MainContent from "./MainContent.jsx";
import PrintHeader from "./PrintHeader.jsx";

export default function App() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("jeffmsmith-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("jeffmsmith-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <>
      {/* Screen: full header with image, name, title, and icons */}
      <div className="print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <TopContent onToggle={() => setDark((d) => !d)} isDark={dark} />
        </div>
      </div>

      {/* Print-only: header image + name + title (no icons) */}
      <div className="hidden print:block">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <PrintHeader />
        </div>
      </div>

      {/* Always visible: MainContent */}
      <div className="print:bg-white print:text-[#1a1a2e]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mt-6 sm:mt-10">
            <MainContent />
          </div>
        </div>
      </div>
    </>
  );
}
