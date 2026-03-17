"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-20 right-4 z-50 rounded-full border border-gold-soft bg-white p-3 text-violet-deep shadow-editorial hover:border-gold sm:bottom-6 sm:right-6 no-print"
      aria-label="Quay lại đầu trang"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
