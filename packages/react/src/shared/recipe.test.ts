import { describe, expect, it } from "vitest";
import type { RecipeVariantProps } from "./recipe";
import { createRecipe } from "./recipe";

describe("createRecipe", () => {
  it("returns the base classes when no variants are defined", () => {
    const recipe = createRecipe({ base: "gs-widget gs-widget-inline" });
    expect(recipe()).toBe("gs-widget gs-widget-inline");
    expect(recipe({})).toBe("gs-widget gs-widget-inline");
  });

  it("supports string arrays for base and variant classes", () => {
    const recipe = createRecipe({
      base: ["gs-widget", "gs-widget-inline"],
      variants: {
        tone: { info: ["gs-tone-info", "gs-surface-info-subtle"] },
      },
    });
    expect(recipe({ tone: "info" })).toBe(
      "gs-widget gs-widget-inline gs-tone-info gs-surface-info-subtle",
    );
  });

  it("appends the classes of the selected variant", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        size: { sm: "gs-size-sm", md: "gs-size-md" },
        tone: { info: "gs-tone-info", error: "gs-tone-error" },
      },
    });
    expect(recipe({ size: "sm", tone: "error" })).toBe(
      "gs-widget gs-size-sm gs-tone-error",
    );
  });

  it("omits variant groups without a selection or default", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        size: { sm: "gs-size-sm", md: "gs-size-md" },
      },
    });
    expect(recipe()).toBe("gs-widget");
    expect(recipe({})).toBe("gs-widget");
  });

  it("applies defaultVariants when a prop is omitted", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        size: { sm: "gs-size-sm", md: "gs-size-md" },
      },
      defaultVariants: { size: "md" },
    });
    expect(recipe()).toBe("gs-widget gs-size-md");
    expect(recipe({ size: "sm" })).toBe("gs-widget gs-size-sm");
  });

  it("falls back to defaultVariants when a prop is explicitly undefined", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        size: { sm: "gs-size-sm", md: "gs-size-md" },
      },
      defaultVariants: { size: "md" },
    });
    expect(recipe({ size: undefined })).toBe("gs-widget gs-size-md");
  });

  it("supports boolean variants via true/false keys", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        fullWidth: { true: "gs-width-full", false: "gs-width-auto" },
        disabled: { true: "gs-disabled" },
      },
      defaultVariants: { fullWidth: false },
    });
    expect(recipe()).toBe("gs-widget gs-width-auto");
    expect(recipe({ fullWidth: true })).toBe("gs-widget gs-width-full");
    expect(recipe({ disabled: true })).toBe(
      "gs-widget gs-width-auto gs-disabled",
    );
    expect(recipe({ disabled: false })).toBe("gs-widget gs-width-auto");
  });

  it("appends compoundVariants when every listed value matches", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        variant: { solid: "gs-variant-solid", outline: "gs-variant-outline" },
        tone: { info: "gs-tone-info", error: "gs-tone-error" },
      },
      compoundVariants: [
        {
          variant: "solid",
          tone: "error",
          className: "gs-compound-solid-error",
        },
        {
          variant: "outline",
          tone: "error",
          className: "gs-compound-outline-error",
        },
      ],
    });
    expect(recipe({ variant: "solid", tone: "error" })).toBe(
      "gs-widget gs-variant-solid gs-tone-error gs-compound-solid-error",
    );
    expect(recipe({ variant: "outline", tone: "error" })).toBe(
      "gs-widget gs-variant-outline gs-tone-error gs-compound-outline-error",
    );
    expect(recipe({ variant: "solid", tone: "info" })).toBe(
      "gs-widget gs-variant-solid gs-tone-info",
    );
  });

  it("matches compoundVariants against defaultVariants and booleans", () => {
    const recipe = createRecipe({
      variants: {
        size: { sm: "gs-size-sm", md: "gs-size-md" },
        iconOnly: { true: "gs-icon-only" },
      },
      compoundVariants: [
        { size: "md", iconOnly: true, className: "gs-size-icon-md" },
      ],
      defaultVariants: { size: "md" },
    });
    expect(recipe({ iconOnly: true })).toBe(
      "gs-size-md gs-icon-only gs-size-icon-md",
    );
    expect(recipe({ size: "sm", iconOnly: true })).toBe(
      "gs-size-sm gs-icon-only",
    );
  });

  it("ignores props that are not defined as variants", () => {
    const recipe = createRecipe({
      base: "gs-widget",
      variants: {
        size: { sm: "gs-size-sm" },
      },
    });
    const props = { size: "sm", unknown: "value" } as { size: "sm" };
    expect(recipe(props)).toBe("gs-widget gs-size-sm");
  });

  it("infers the props type from the variants definition", () => {
    const recipe = createRecipe({
      variants: {
        size: { sm: "gs-size-sm", md: "gs-size-md" },
        fullWidth: { true: "gs-width-full" },
      },
    });
    type Props = RecipeVariantProps<typeof recipe>;
    const accepted: Props = { size: "sm", fullWidth: true };
    expect(recipe(accepted)).toBe("gs-size-sm gs-width-full");

    // @ts-expect-error unknown variant values are rejected
    recipe({ size: "xl" });
    // @ts-expect-error unknown variant groups are rejected
    void ({ tone: "info" } satisfies Props);
  });
});
