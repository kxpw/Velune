export type TemplateSourceName =
  | "loginTemplateSource"
  | "sidebarTemplateSource";

const templateSourceCache: Partial<Record<TemplateSourceName, string>> = {};

export async function loadTemplateSource(
  name: TemplateSourceName,
): Promise<string> {
  if (templateSourceCache[name]) {
    return templateSourceCache[name];
  }

  try {
    const module = await import("./template-source");
    templateSourceCache[name] = module[name];
    return module[name];
  } catch {
    return "";
  }
}
