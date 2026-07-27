// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Slider } from "./Slider";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Slider a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Slider.displayName).toBe("Slider");
  });

  it("has no axe violations for single and range sliders", async () => {
    const { container } = render(
      <>
        <Slider defaultValue={30} aria-label="Volume" />
        <Slider defaultValue={[20, 80]}>
          <Slider.Label>Price range</Slider.Label>
          <Slider.Output />
        </Slider>
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("names the slider from its composed label", () => {
    render(
      <Slider defaultValue={30}>
        <Slider.Label>Brightness</Slider.Label>
      </Slider>,
    );

    expect(screen.getByRole("slider", { name: "Brightness" })).toBeTruthy();
  });

  it("supports aria-label for label-less usage", () => {
    render(<Slider defaultValue={30} aria-label="Volume" />);

    expect(screen.getByRole("slider", { name: "Volume" })).toBeTruthy();
  });

  it("gives range thumbs distinct names from a shared aria-label", () => {
    render(<Slider defaultValue={[20, 80]} aria-label="Price range" />);

    expect(
      screen.getByRole("slider", { name: "Price range minimum" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("slider", { name: "Price range maximum" }),
    ).toBeTruthy();
  });

  it("gives range thumbs distinct names from Slider.Label", () => {
    render(
      <Slider defaultValue={[20, 80]}>
        <Slider.Label>Price range</Slider.Label>
      </Slider>,
    );

    expect(
      screen.getByRole("slider", { name: "Price range minimum" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("slider", { name: "Price range maximum" }),
    ).toBeTruthy();
  });

  it("lets thumbLabels localize the distinguishing part of each name", () => {
    render(
      <Slider
        defaultValue={[20, 80]}
        aria-label="价格"
        thumbLabels={["最低", "最高"]}
      />,
    );

    expect(screen.getByRole("slider", { name: "价格 最低" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "价格 最高" })).toBeTruthy();
  });

  it("exposes vertical orientation", () => {
    render(
      <Slider defaultValue={30} orientation="vertical" aria-label="Zoom" />,
    );

    expect(
      document.querySelector(".gs-slider")!.getAttribute("data-orientation"),
    ).toBe("vertical");
    expect(screen.getByRole("slider").getAttribute("aria-orientation")).toBe(
      "vertical",
    );
  });
});
