"use client";

import { useSyncExternalStore } from "react";

type DeviceNavigator = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
  deviceMemory?: number;
};

const queries = ["(prefers-reduced-motion: reduce)", "(max-width: 759px)", "(pointer: coarse)", "(max-width: 1099px)"];

function subscribe(callback: () => void) {
  const media = queries.map((query) => window.matchMedia(query));
  media.forEach((query) => query.addEventListener("change", callback));
  const connection = (navigator as DeviceNavigator).connection;
  connection?.addEventListener("change", callback);
  return () => {
    media.forEach((query) => query.removeEventListener("change", callback));
    connection?.removeEventListener("change", callback);
  };
}

function snapshot() {
  if (window.matchMedia(queries[0]).matches) return "reduced";
  if (window.matchMedia(queries[1]).matches || window.matchMedia(queries[2]).matches) return "mobile";
  const device = navigator as DeviceNavigator;
  if (device.connection?.saveData || (device.deviceMemory !== undefined && device.deviceMemory < 4) ||
      (device.hardwareConcurrency > 0 && device.hardwareConcurrency < 4)) return "constrained";
  if (typeof window.WebGL2RenderingContext === "undefined") return "unavailable";
  return window.innerWidth < 1100 ? "tablet" : "desktop";
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

export function useLensPolicy() {
  return useSyncExternalStore(subscribe, snapshot, () => "static");
}

export function usePageVisible() {
  return useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => true);
}
