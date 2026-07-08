import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));

afterEach(() => {
  cleanup();
});
