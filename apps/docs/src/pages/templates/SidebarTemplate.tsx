import { Box, Sidebar } from "velune/react";
import { PageHeader } from "../../shared/DocsContent";
import { SidebarDashboard } from "./SidebarDashboard";
import { SidebarWorkspaceNavigation } from "./SidebarWorkspaceNavigation";
import { TemplateShowcase } from "./TemplateShowcase";

function SidebarTemplatePreview() {
  return (
    <Sidebar.Provider enableKeyboardShortcut={false} className="min-h-155">
      <SidebarWorkspaceNavigation />
      <SidebarDashboard />
    </Sidebar.Provider>
  );
}

export function SidebarTemplate() {
  return (
    <>
      <PageHeader
        eyebrow="Templates / Product patterns"
        title="Sidebar"
        description="Persistent product navigation with workspace and account context."
      />
      <Box as="section" aria-label="Sidebar template" className="mt-gs-8">
        <TemplateShowcase
          sourceName="sidebarTemplateSource"
          previewClassName="relative min-h-155 min-w-gs-0 overflow-auto"
        >
          <SidebarTemplatePreview />
        </TemplateShowcase>
      </Box>
    </>
  );
}
