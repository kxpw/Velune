import { LoginTemplate } from "./LoginTemplate";
import { SidebarTemplate } from "./SidebarTemplate";
import { TemplateWorkspace } from "./TemplateWorkspace";

export function TemplatesPage() {
  return (
    <TemplateWorkspace>
      <LoginTemplate />
    </TemplateWorkspace>
  );
}

export function SidebarTemplatePage() {
  return (
    <TemplateWorkspace>
      <SidebarTemplate />
    </TemplateWorkspace>
  );
}
