"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const iv = setInterval(callback, 1000);
  return () => clearInterval(iv);
}

const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => 0;

export default function LocalTime() {
  const seconds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const time = seconds
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(seconds * 1000))
    : "--:--";

  return (
    <span suppressHydrationWarning>
      {time} <span className="tz">DHAKA</span>
    </span>
  );
}
