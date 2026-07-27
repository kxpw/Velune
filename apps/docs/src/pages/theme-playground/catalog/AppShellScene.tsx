import { useState } from "react";
import { Bell, Plus, Share2 } from "lucide-react";
import {
  Alert,
  Badge,
  Box,
  Breadcrumb,
  Button,
  Dialog,
  Flex,
  Input,
  Kbd,
  Popover,
  Tag,
  Text,
  toast,
  Tooltip,
  type ThemeContrastLevel,
} from "velune/react";
import { Scene, type SceneOverlayProps } from "./Scene";

export function AppShellScene({
  contrast,
  overlayProps,
}: {
  contrast: ThemeContrastLevel;
  overlayProps: SceneOverlayProps;
}) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Scene
      id="app-shell"
      title="App shell"
      description="Page chrome with breadcrumbs, badges, and actions that open Dialog, Popover, and Toast."
    >
      <Box className="bg-gs-canvas">
        <Flex
          align="center"
          gap="2"
          className="h-gs-12 border-b border-gs-border-default px-gs-4"
        >
          <Breadcrumb>
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
            <Breadcrumb.Item>Release Q3</Breadcrumb.Item>
          </Breadcrumb>
        </Flex>

        <Box className="border-b border-gs-border-default px-gs-4 py-gs-3">
          <Flex align="center" justify="between" gap="3" wrap>
            <Box>
              <Flex align="center" gap="2" wrap>
                <Text as="h3" size="xl" weight="medium">
                  Release Q3
                </Text>
                <Badge tone="success" dot aria-label="Healthy" />
                <Badge count={3} />
                <Tag tone="primary" size="sm">
                  In progress
                </Tag>
              </Flex>
              <Text size="sm" tone="muted" className="mt-gs-1">
                Open search with <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>
              </Text>
            </Box>
            <Flex align="center" gap="2" wrap>
              <Tooltip portal={false}>
                <Tooltip.Trigger>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Notifications"
                    onClick={() =>
                      toast.promise(
                        new Promise((resolve) => {
                          window.setTimeout(resolve, 700);
                        }),
                        {
                          loading: "Checking inbox…",
                          success: "You're all caught up",
                          error: "Could not refresh",
                        },
                      )
                    }
                  >
                    <Button.Leading>
                      <Bell size={16} />
                    </Button.Leading>
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>Notifications</Tooltip.Content>
              </Tooltip>
              <Popover portal={false}>
                <Popover.Trigger>
                  <Button type="button" variant="secondary" size="sm">
                    <Button.Leading>
                      <Share2 size={15} />
                    </Button.Leading>
                    Share
                  </Button>
                </Popover.Trigger>
                <Popover.Content>
                  <Text size="sm">
                    Anyone with the link can view this board.
                  </Text>
                </Popover.Content>
              </Popover>
              <Button
                type="button"
                size="sm"
                onClick={() => setModalOpen(true)}
              >
                <Button.Leading>
                  <Plus size={15} />
                </Button.Leading>
                Rename
              </Button>
            </Flex>
          </Flex>
        </Box>

        <Box className="p-gs-4">
          <Alert tone="info" closable>
            <Alert.Title>Theme applied across the shell</Alert.Title>
            <Alert.Description>
              Header actions, navigation, and toasts share WCAG {contrast}{" "}
              semantic tokens.
            </Alert.Description>
            <Alert.Action>
              <Button type="button" size="sm" variant="secondary">
                View tokens
              </Button>
            </Alert.Action>
          </Alert>
        </Box>
      </Box>

      <Dialog open={modalOpen} onOpenChange={setModalOpen} {...overlayProps}>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Rename project</Dialog.Title>
            <Dialog.Description>
              Choose a clear name your team will recognize.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>
            <Input defaultValue="Release Q3" fullWidth clearable>
              <Input.Label>Project name</Input.Label>
              <Input.Description>
                Shown in breadcrumbs and search.
              </Input.Description>
            </Input>
          </Dialog.Body>
          <Dialog.Footer>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="button" onClick={() => setModalOpen(false)}>
              Save
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </Scene>
  );
}
