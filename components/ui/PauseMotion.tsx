"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

/** True once the visitor has paused the scenes that move by themselves. */
export const isMotionPaused = () => document.documentElement.dataset.motion === "off";
export const MOTION_EVENT = "tm-motion";

/** Pause/play for a hero that moves on its own (WCAG 2.2.2). Hidden when the device asks for less motion. */
export default function PauseMotion() {
  const [paused, setPaused] = useState(false);
  useEffect(() => setPaused(isMotionPaused()), []);
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      className="pause-motion"
      aria-label={paused ? "Play the moving scene" : "Pause the moving scene"}
      onClick={() => {
        document.documentElement.dataset.motion = paused ? "on" : "off";
        setPaused(!paused);
        window.dispatchEvent(new Event(MOTION_EVENT));
      }}
    >
      <Icon size={16} aria-hidden />
    </button>
  );
}
