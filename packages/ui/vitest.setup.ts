import '@testing-library/jest-dom/vitest';

// jsdom has no ResizeObserver; Radix popper (DropdownMenu) needs one.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;
