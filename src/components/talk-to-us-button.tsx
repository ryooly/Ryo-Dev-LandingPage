import React from "react";
import { cn } from "@/lib/utils";

interface TalkToUsButtonProps {
  isActive: boolean;
  itemNumber?: string;
  onClick: () => void;
  className?: string;
}

export function TalkToUsButton({
  isActive,
  itemNumber = "01",
  onClick,
  className,
}: TalkToUsButtonProps) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      onClick={onClick}
      className={cn(
        "talk-to-us-btn",
        isActive && "is-active",
        className,
      )}
    >
      <span className="menu-marker" aria-hidden="true" />

      {/* Animated signal / audio wave icon */}
      <div className="talk-btn-icon" aria-hidden="true">
        <span className="wave-bar bar-1" />
        <span className="wave-bar bar-2" />
        <span className="wave-bar bar-3" />
      </div>

      <div className="talk-btn-content">
        <div className="talk-btn-header">
          <strong className="talk-btn-title">TALK TO US</strong>
          <span className="talk-btn-live-pill">
            <span className="live-dot" />
            AI VOICE
          </span>
        </div>
        <span className="talk-btn-sub">Interactive Voice Assistant</span>
      </div>

      <i aria-hidden="true">{itemNumber}</i>
    </button>
  );
}
