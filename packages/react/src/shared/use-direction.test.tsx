// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { useDirection, type Direction } from "./use-direction";

function Probe({ dir }: { dir?: Direction }) {
  const [resolved, dirRef] = useDirection(dir);
  return (
    <div ref={dirRef} data-testid="probe" data-resolved={resolved}>
      probe
    </div>
  );
}

function resolvedDirection(
  ui: Parameters<typeof render>[0],
  host?: HTMLElement,
) {
  const view = render(ui, host ? { container: host } : undefined);
  const resolved = (
    view.container.querySelector("[data-testid=probe]") as HTMLElement | null
  )?.dataset.resolved;
  view.unmount();
  return resolved;
}

describe("useDirection", () => {
  it("prefers an explicit dir prop", () => {
    expect(resolvedDirection(<Probe dir="rtl" />)).toBe("rtl");
  });

  it("detects rtl from an ancestor when no prop is given", () => {
    const host = document.createElement("div");
    host.setAttribute("dir", "rtl");
    document.body.appendChild(host);
    expect(resolvedDirection(<Probe />, host)).toBe("rtl");
    host.remove();
  });

  it("falls back to ltr with no directional context", () => {
    expect(resolvedDirection(<Probe />)).toBe("ltr");
  });
});
