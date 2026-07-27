import { type CSSProperties } from "react";
import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  type ThemeContrastLevel,
} from "velune/react";
import { type PlaygroundMode } from "../playground-config";
import { overlayThemeProps } from "./Scene";
import { AppShellScene } from "./AppShellScene";
import { OnboardingScene } from "./OnboardingScene";
import { MembersScene } from "./MembersScene";
import { ProjectScene } from "./ProjectScene";
import { SettingsScene } from "./SettingsScene";
import { StatesScene } from "./StatesScene";

const SCENE_SECTIONS = [
  { id: "app-shell", title: "App shell" },
  { id: "onboarding", title: "Onboarding" },
  { id: "members", title: "Members" },
  { id: "project", title: "Project" },
  { id: "settings", title: "Settings" },
  { id: "states", title: "States" },
] as const;

export function ThemePlaygroundCatalog({
  contrast,
  mode,
  previewStyle,
}: {
  contrast: ThemeContrastLevel;
  mode: PlaygroundMode;
  previewStyle: CSSProperties | undefined;
}) {
  const overlayProps = overlayThemeProps(mode, previewStyle);

  return (
    <Stack gap="8" data-testid="theme-playground-catalog">
      <Box>
        <Text as="h2" size="xl" weight="medium" className="tracking-tight">
          Component catalog
        </Text>
        <Text as="p" size="sm" tone="muted" className="mt-gs-1 max-w-prose">
          Realistic product blocks wired to the current Velune compound-slot
          APIs—searchable Select, Checkbox.Group, closable Alert, and more.
        </Text>
        <Flex gap="2" wrap className="mt-gs-4" aria-label="Scene sections">
          {SCENE_SECTIONS.map((section) => (
            <Button
              key={section.id}
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                document
                  .getElementById(section.id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {section.title}
            </Button>
          ))}
        </Flex>
      </Box>

      <AppShellScene contrast={contrast} overlayProps={overlayProps} />
      <OnboardingScene />
      <MembersScene overlayProps={overlayProps} />
      <ProjectScene />
      <SettingsScene />
      <StatesScene contrast={contrast} />
    </Stack>
  );
}
