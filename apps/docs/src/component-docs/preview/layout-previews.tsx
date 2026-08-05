import {
  AspectRatio,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  ScrollArea,
  Separator,
  Stack,
  Text,
} from "velune/react";
import type { ComponentEntry } from "../component-data";

export function getLayoutPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "aspect-ratio":
      return (
        <AspectRatio ratio="16/9" className="w-full max-w-md">
          <Box className="grid size-full place-items-center bg-gs-surface-mist text-gs-text-secondary">
            Preview
          </Box>
        </AspectRatio>
      );
    case "box":
      return (
        <Box
          as="section"
          padding="5"
          className="max-w-md rounded-gs-sm bg-gs-surface"
        >
          <Text weight="medium">Token-aware surface</Text>
          <Text size="sm" tone="muted" className="mt-gs-2">
            Spacing and element semantics are controlled through props.
          </Text>
        </Box>
      );
    case "container":
      return (
        <Container size="sm" className="rounded-gs-sm bg-gs-surface py-gs-5">
          <Text weight="medium">Constrained content</Text>
          <Text size="sm" tone="muted" className="mt-gs-2">
            Container keeps page content aligned at a predictable width.
          </Text>
        </Container>
      );
    case "separator":
      return (
        <Box className="w-full">
          <Text weight="medium">Account</Text>
          <Separator />
          <Text size="sm" tone="muted">
            Profile and security preferences.
          </Text>
        </Box>
      );
    case "flex":
      return (
        <Flex gap="3" align="center" justify="between" fullWidth wrap>
          <Text weight="medium">Workspace members</Text>
          <Flex gap="2">
            <Button size="sm" variant="secondary">
              Export
            </Button>
            <Button size="sm">Invite</Button>
          </Flex>
        </Flex>
      );
    case "grid":
      return (
        <Grid columns={3} gap="3" responsive className="w-full">
          {["Design", "Engineering", "Operations"].map((label) => (
            <Box
              key={label}
              padding="4"
              className="rounded-gs-sm bg-gs-surface"
            >
              <Text size="sm" weight="medium">
                {label}
              </Text>
            </Box>
          ))}
        </Grid>
      );
    case "scroll-area":
      return (
        <ScrollArea
          maxHeight={160}
          className="w-full max-w-md"
          aria-label="Activity updates"
        >
          <Box className="grid gap-gs-3 p-gs-3">
            {Array.from({ length: 8 }, (_, index) => (
              <Text key={index} size="sm">
                Activity update {index + 1}
              </Text>
            ))}
          </Box>
        </ScrollArea>
      );
    case "stack":
      return (
        <Stack gap="3" className="w-full max-w-sm">
          <Text weight="medium">Profile</Text>
          <Text size="sm" tone="muted">
            Vertical rhythm stays aligned to the global spacing scale.
          </Text>
          <Button>Continue</Button>
        </Stack>
      );
    default:
      return null;
  }
}
