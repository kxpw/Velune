import type { ComponentApiReference } from "./api-reference";
import type { ComponentExample } from "./examples";
import { componentImport, componentsBySlug } from "./component-data";

export type ComponentDetailData = {
  entry: NonNullable<ReturnType<typeof componentsBySlug.get>>;
  code: string;
  examples: ComponentExample[];
  apiReference: ComponentApiReference;
};

const emptyApiReference: ComponentApiReference = {
  groups: [],
  aliases: [],
};

export async function loadComponentDetail(
  slug: string,
): Promise<ComponentDetailData | null> {
  const entry = componentsBySlug.get(slug);
  if (!entry) return null;

  try {
    const [examplesModule, apiModule] = await Promise.all([
      import("./examples"),
      import("./api-reference"),
    ]);

    return {
      entry,
      code: componentImport(entry),
      examples: examplesModule.getComponentExamples(entry),
      apiReference: await apiModule.getComponentApiReference(entry.slug),
    };
  } catch (error: unknown) {
    console.error(
      `[docs] Failed to load component detail for "${entry.slug}"`,
      error,
    );
    return {
      entry,
      code: componentImport(entry),
      examples: [],
      apiReference: emptyApiReference,
    };
  }
}
