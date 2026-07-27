import { useMemo } from "react";
import {
  AspectRatio,
  Box,
  Button,
  Card,
  Flex,
  Grid,
  List,
  Progress,
  ReliefCard,
  ScrollArea,
  Stack,
  Tabs,
  Tag,
  Text,
  VirtualTable,
} from "velune/react";
import { Scene } from "./Scene";

const ACTIVITY_ROWS = Array.from({ length: 36 }, (_, index) => ({
  id: String(index + 1),
  event: [
    "Published release notes",
    "Approved design review",
    "Updated access policy",
    "Closed support ticket",
  ][index % 4]!,
  actor: ["Maya Chen", "Noah Williams", "Ari Morgan", "Sam Patel"][index % 4]!,
  when: `${(index % 12) + 1}h ago`,
}));

export function ProjectScene() {
  const activityColumns = useMemo(
    () => [
      { key: "event", title: "Event", dataIndex: "event", sortable: true },
      { key: "actor", title: "Actor", dataIndex: "actor" },
      { key: "when", title: "When", dataIndex: "when" },
    ],
    [],
  );

  return (
    <Scene
      id="project"
      title="Project overview"
      description="Tabs, metric Cards, Progress, AspectRatio, List, ReliefCard.Action, VirtualTable, and ScrollArea."
    >
      <Box className="p-gs-4 sm:p-gs-5">
        <Tabs defaultValue="overview" variant="underline">
          <Tabs.List aria-label="Project sections">
            <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
            <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
            <Tabs.Trigger value="files">Files</Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="overview" className="!pt-gs-4">
            <Grid columns={{ base: 1, md: 3 }} gap="3">
              {[
                ["Cycle progress", "68%", "On track"],
                ["Open reviews", "8", "3 due today"],
                ["Coverage", "92%", "Above target"],
              ].map(([label, value, detail]) => (
                <Card key={label} variant="filled" size="sm">
                  <Card.Header>
                    <Card.Title>{label}</Card.Title>
                  </Card.Header>
                  <Card.Body>
                    <Text as="p" size="2xl" weight="medium">
                      {value}
                    </Text>
                    <Text as="p" size="xs" tone="muted" className="mt-gs-1">
                      {detail}
                    </Text>
                  </Card.Body>
                </Card>
              ))}
            </Grid>

            <Grid columns={{ base: 1, lg: 2 }} gap="4" className="mt-gs-4">
              <Card variant="outlined">
                <Card.Header>
                  <Card.Title>Delivery health</Card.Title>
                  <Card.Action>
                    <Tag tone="success" size="sm">
                      Healthy
                    </Tag>
                  </Card.Action>
                </Card.Header>
                <Card.Body>
                  <Progress
                    value={68}
                    showValue
                    aria-label="Release progress"
                  />
                  <AspectRatio ratio="16/9" className="mt-gs-4">
                    <Box className="grid size-full place-items-center rounded-gs-xs bg-gs-surface-mist text-gs-sm text-gs-text-secondary">
                      Sprint burndown preview
                    </Box>
                  </AspectRatio>
                </Card.Body>
              </Card>

              <Card variant="elevated">
                <Card.Header>
                  <Card.Title>Recent activity</Card.Title>
                </Card.Header>
                <Card.Body>
                  <List>
                    <List.Item>
                      <List.Content>
                        <List.Title>Maya Chen</List.Title>
                        <List.Description>
                          Published the release notes
                        </List.Description>
                      </List.Content>
                    </List.Item>
                    <List.Item>
                      <List.Content>
                        <List.Title>Noah Williams</List.Title>
                        <List.Description>
                          Approved the design review
                        </List.Description>
                      </List.Content>
                    </List.Item>
                    <List.Item>
                      <List.Content>
                        <List.Title>Ari Morgan</List.Title>
                        <List.Description>
                          Updated workspace access
                        </List.Description>
                      </List.Content>
                    </List.Item>
                  </List>
                </Card.Body>
              </Card>
            </Grid>

            <ReliefCard className="mt-gs-4">
              <ReliefCard.Title as="h3">Ship checklist</ReliefCard.Title>
              <ReliefCard.Description>
                Docs, changelog, and support macros are ready for launch day.
              </ReliefCard.Description>
              <ReliefCard.Action>
                <Button type="button" size="sm">
                  Open checklist
                </Button>
              </ReliefCard.Action>
            </ReliefCard>
          </Tabs.Content>

          <Tabs.Content value="activity" className="!pt-gs-4">
            <VirtualTable
              scroll={{ y: 260 }}
              columns={activityColumns}
              dataSource={ACTIVITY_ROWS}
              rowKey="id"
              size="sm"
            >
              <VirtualTable.Caption>Project activity feed</VirtualTable.Caption>
            </VirtualTable>
          </Tabs.Content>

          <Tabs.Content value="files" className="!pt-gs-4">
            <ScrollArea maxHeight={200} aria-label="Project files">
              <Stack gap="2" className="p-gs-1">
                {[
                  "brand-guidelines.pdf",
                  "launch-checklist.md",
                  "q3-metrics.csv",
                  "support-macros.json",
                  "press-kit.zip",
                  "screenshot-hero.png",
                  "changelog-draft.md",
                  "rollback-plan.md",
                ].map((file) => (
                  <Flex
                    key={file}
                    align="center"
                    justify="between"
                    className="rounded-gs-xs border border-gs-border-default px-gs-3 py-gs-2"
                  >
                    <Text size="sm">{file}</Text>
                    <Tag size="sm">Ready</Tag>
                  </Flex>
                ))}
              </Stack>
            </ScrollArea>
          </Tabs.Content>
        </Tabs>
      </Box>
    </Scene>
  );
}
