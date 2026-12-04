import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// DOM tests exercise the fallback for browsers without a canvas context.
vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

// Polyfill for IntersectionObserver (jsdom does not implement it)
window.IntersectionObserver = window.IntersectionObserver || class {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  readonly root = null;
  readonly rootMargin = "0px";
  readonly scrollMargin = "0px";
  readonly thresholds = [0];
  takeRecords = () => [];
};

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
