import type { ComponentEntry } from "../component-data";
import type { ComponentExample, ExampleSpec } from "./types";
import { foundationsExampleSpecs } from "./foundations";
import { inputsExampleSpecs } from "./inputs";
import { navigationExampleSpecs } from "./navigation";
import { feedbackExampleSpecs } from "./feedback";
import { overlaysExampleSpecs } from "./overlays";
import { dataDisplayExampleSpecs } from "./data-display";
import { layoutExampleSpecs } from "./layout";

export type { ComponentExample } from "./types";

const specs: Record<string, ExampleSpec[]> = {
  ...foundationsExampleSpecs,
  ...inputsExampleSpecs,
  ...navigationExampleSpecs,
  ...feedbackExampleSpecs,
  ...overlaysExampleSpecs,
  ...dataDisplayExampleSpecs,
  ...layoutExampleSpecs,
};


export function getComponentExamples(
  entry: ComponentEntry,
): ComponentExample[] {
  const importName = entry.importName ?? entry.name.replaceAll(" ", "");
  return (specs[entry.slug] ?? []).map(
    ({
      body,
      imports = [],
      externalImports,
      reactImports = [],
      setup,
      complete = false,
      ...example
    }) => {
      const primaryImports = importName.split(",").map((name) => name.trim());
      const names = Array.from(new Set([...primaryImports, ...imports]));
      const componentName = `${toPascalCase(entry.slug)}${toPascalCase(
        example.id,
      )}Example`;
      const componentCode = complete
        ? body
        : `export function ${componentName}() {
${setup ? `${indent(setup, 2)}\n\n` : ""}  return (
    <>
${indent(body, 6)}
    </>
  );
}`;
      return {
        ...example,
        code: `${
          reactImports.length > 0
            ? `import { ${Array.from(new Set(reactImports)).join(", ")} } from "react";\n`
            : ""
        }import { ${names.join(", ")} } from "velune/react";${
          externalImports ? `\n${externalImports}` : ""
        }\n\n${componentCode}`,
      };
    },
  );
}

function indent(value: string, spaces: number): string {
  const prefix = " ".repeat(spaces);
  return value
    .split("\n")
    .map((line) => `${prefix}${line}`)
    .join("\n");
}

function toPascalCase(value: string): string {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join("");
}

export const documentedComponentSlugs = Object.keys(specs);
