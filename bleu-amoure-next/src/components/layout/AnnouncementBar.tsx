'use client'

import { LocalizedLink } from "@/lib/LocalizedLink";
import { ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const MESSAGES = [
  { text: "Free shipping on orders above ₹999", href: null },
  {
    text: "New Arrivals — Explore the Collection",
    href: "/collections/all?filter=new",
  },
  { text: "Complimentary gift packaging on all orders", href: "/gifting" },
  { text: "Handpicked jewelry, crafted with quiet luxury", href: null },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const visible = true;
  const [opacity, setOpacity] = useState(1);

  const rotate = useCallback(() => {
    setOpacity(0);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
      setOpacity(1);
    }, 300);
  }, []);

  useEffect(() => {
    const id = setInterval(rotate, 4500);
    return () => clearInterval(id);
  }, [rotate]);

  if (!visible) return null;

  const msg = MESSAGES[index];

  return (
    <div
      role="region"
      aria-label="Announcements"
      className="relative h-12 z-50 bg-navy-950 flex flex-col items-center justify-center gap-1.5 px-12 border-b border-gold-900"
    >
      {/* Message */}
      <div
        style={{ opacity, transition: "opacity 300ms ease" }}
        className="flex items-center gap-1.5 text-center"
      >
        {msg.href ? (
          <LocalizedLink
            href={msg.href}
            className="text-gold-300 hover:text-gold-200 text-[10px] font-sans font-medium tracking-[0.12em] transition-colors flex items-center gap-1"
          >
            {msg.text}
            <ChevronRight size={11} />
          </LocalizedLink>
        ) : (
          <span className="text-gold-300 text-[10px] font-sans font-medium tracking-[0.12em]">
            {msg.text}
          </span>
        )}
      </div>

      {/* Dot indicators */}
      <div className="absolute- bottom-2 left-1/2 -translate-x-1/2- flex gap-1">
        {MESSAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setOpacity(0);
              setTimeout(() => {
                setIndex(i);
                setOpacity(1);
              }, 150);
            }}
            aria-label={`Message ${i + 1}`}
            className="h-0.5 rounded-full bg-gold-500/30 hover:bg-gold-500/50 transition-all"
            style={{
              width: i === index ? "14px" : "4px",
              backgroundColor:
                i === index ? "rgb(201 168 76 / 0.7)" : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}
