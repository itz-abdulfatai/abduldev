import React from "react";
import { useNavigate } from "react-router-dom";

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export const LegalLayout: React.FC<LegalLayoutProps> = ({
  title,
  lastUpdated,
  children,
}) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-300 font-sans selection:bg-[#2962FF] selection:text-white">
      {/* Simple Header */}
      <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors"
          >
            <i className="bx  bx-arrow-left text-[16px]"></i>
            Back to Home
          </button>
          <div className="font-bold text-white">
            REVENUE<span className="text-[#2962FF]">ENGINE</span>.
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-12 border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-gray-500 text-sm">Last Updated: {lastUpdated}</p>
        </header>

        {/* Prose Content Styling */}
        <div className="space-y-8 text-lg leading-relaxed text-gray-400">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center text-xs text-gray-600">
        <p>© {new Date().getFullYear()} Revenue Engine. All rights reserved.</p>
      </footer>
    </div>
  );
};
