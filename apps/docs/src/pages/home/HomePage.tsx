import { Box } from "velune/react";
import { ComponentLibrary } from "./ComponentLibrary";
import { HomeHero } from "./HomeHero";
import { SystemFacts } from "./SystemFacts";

export function HomePage() {
  return (
    <Box className="overflow-x-clip">
      <HomeHero />
      <SystemFacts />
      <ComponentLibrary />
    </Box>
  );
}
