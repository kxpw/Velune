import { type ReactNode } from "react";
import {
  AspectRatio,
  Box,
  Button,
  Card,
  Container,
  Separator,
  Flex,
  Grid,
  ScrollArea,
  Stack,
  Tag,
  Text,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";

export function getLayoutExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "aspect-ratio:media":
      return (
        <AspectRatio ratio="16/9" className="w-full max-w-md">
          <Box className="grid size-full place-items-center bg-gs-surface-mist text-gs-text-secondary">
            Preview
          </Box>
        </AspectRatio>
      );
    case "box:semantic":
      return (
        <Box as="section" padding="4" className="rounded-gs-sm bg-gs-surface">
          <Text weight="medium">Project summary</Text>
        </Box>
      );
    case "box:spacing":
      return <Box padding="5">Token-aware content</Box>;
    case "box:responsive":
      return (
        <Box
          padding={{ base: "3", md: "6" }}
          display={{ base: "block", md: "grid" }}
        >
          Responsive content
        </Box>
      );
    case "container:sizes":
      return (
        <Box className="grid w-full gap-gs-3">
          {[
            ["xs", "Extra-small content"],
            ["sm", "Small content"],
            ["md", "Medium content"],
            ["lg", "Large content"],
            ["xl", "Extra-large content"],
          ].map(([size, label]) => (
            <Container
              key={size}
              size={size as "xs" | "sm" | "md" | "lg" | "xl"}
              className="rounded-gs-sm bg-gs-surface py-gs-3"
            >
              {label}
            </Container>
          ))}
        </Box>
      );
    case "container:semantic":
      return (
        <Container size="md" role="region" aria-labelledby="overview-title">
          <Text id="overview-title" as="h2" weight="medium">
            Overview
          </Text>
        </Container>
      );
    case "container:responsive":
      return (
        <Container size={{ base: "sm", lg: "xl" }}>
          Content grows with the viewport.
        </Container>
      );
    case "separator:label":
      return (
        <Box className="w-full max-w-lg">
          <Separator>Or continue with</Separator>
        </Box>
      );
    case "separator:horizontal":
      return (
        <Box className="w-full max-w-lg">
          <Text>Account</Text>
          <Separator />
          <Text tone="muted">Security preferences</Text>
        </Box>
      );
    case "flex:wrap":
      return (
        <Flex gap="2" wrap>
          {["Design", "Engineering", "Operations"].map((label) => (
            <Tag key={label}>{label}</Tag>
          ))}
        </Flex>
      );
    case "flex:alignment":
      return (
        <Flex gap="3" align="center" justify="between" fullWidth>
          <Text weight="medium">Members</Text>
          <Button size="sm">Invite</Button>
        </Flex>
      );
    case "flex:responsive":
      return (
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={{ base: "2", md: "4" }}
        >
          <Button>Save</Button>
          <Button variant="secondary">Cancel</Button>
        </Flex>
      );
    case "grid:columns":
      return (
        <Grid columns={3} gap="3" className="w-full">
          {["One", "Two", "Three"].map((label) => (
            <Box
              key={label}
              padding="4"
              className="rounded-gs-sm bg-gs-surface"
            >
              {label}
            </Box>
          ))}
        </Grid>
      );
    case "grid:responsive":
      return (
        <Grid columns={4} gap="3" responsive className="w-full">
          {["Design", "Code", "Test", "Ship"].map((label) => (
            <Card key={label} variant="filled">
              <Card.Body>{label}</Card.Body>
            </Card>
          ))}
        </Grid>
      );
    case "scroll-area:vertical":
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
    case "stack:alignment":
      return (
        <Stack gap="3" align="center" fullWidth>
          <Text>Centered content</Text>
          <Button variant="secondary">Action</Button>
        </Stack>
      );
    case "stack:vertical":
      return (
        <Stack gap="3">
          <Text weight="medium">Profile</Text>
          <Text tone="muted">Account preferences</Text>
          <Button>Continue</Button>
        </Stack>
      );
    case "stack:separator":
      return (
        <Stack gap="3" divider={<Separator />}>
          <Text>Profile</Text>
          <Text>Billing</Text>
          <Text>Security</Text>
        </Stack>
      );
    case "stack:responsive":
      return (
        <Stack
          gap={{ base: "2", md: "4" }}
          reverse={{ base: false, lg: true }}
        >
          <Text>Primary content</Text>
          <Text tone="muted">Supporting content</Text>
        </Stack>
      );
    default:
      return null;
  }
}
