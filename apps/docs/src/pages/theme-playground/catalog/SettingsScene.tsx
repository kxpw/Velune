import { Check } from "lucide-react";
import {
  Accordion,
  Box,
  Flex,
  Icon,
  Separator,
  Slider,
  Stack,
  Switch,
  Text,
} from "velune/react";
import { Scene } from "./Scene";

export function SettingsScene() {
  return (
    <Scene
      id="settings"
      title="Settings"
      description="Switch sizes, Slider formatOptions, Stack dividers, and Accordion disclosure."
    >
      <Box
        display="grid"
        className="gap-gs-0 lg:grid-cols-[1fr_1fr] lg:divide-x lg:divide-gs-border-default"
      >
        <Box className="p-gs-4 sm:p-gs-5">
          <Text as="h3" size="md" weight="medium">
            Notifications
          </Text>
          <Text size="sm" tone="muted" className="mt-gs-1">
            Choose which updates need your attention.
          </Text>
          <Stack gap="5" className="mt-gs-5" divider={<Separator />}>
            <Switch defaultChecked size="lg">
              Product updates
              <Switch.Description>
                Releases, migrations, and maintenance windows.
              </Switch.Description>
            </Switch>
            <Switch defaultChecked>
              Review requests
              <Switch.Description>
                New approvals and comments assigned to you.
              </Switch.Description>
            </Switch>
            <Switch>
              Weekly digest
              <Switch.Description>
                A compact summary every Monday morning.
              </Switch.Description>
            </Switch>
            <Slider
              defaultValue={0.4}
              min={0}
              max={1}
              step={0.01}
              formatOptions={{ style: "percent" }}
            >
              <Slider.Label>Digest length</Slider.Label>
              <Slider.Output />
            </Slider>
          </Stack>
        </Box>

        <Box className="border-t border-gs-border-default p-gs-4 sm:p-gs-5 lg:border-t-0">
          <Text as="h3" size="md" weight="medium">
            Help & FAQ
          </Text>
          <Text size="sm" tone="muted" className="mt-gs-1">
            Progressive disclosure for supporting answers.
          </Text>
          <Accordion defaultValue="billing" className="mt-gs-4">
            <Accordion.Item value="billing">
              <Accordion.Trigger>How does billing work?</Accordion.Trigger>
              <Accordion.Content>
                <Text size="sm" tone="muted">
                  Plans renew on the anniversary of your workspace creation.
                  Seats are prorated when you invite teammates mid-cycle.
                </Text>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="sso">
              <Accordion.Trigger>Can we enable SSO?</Accordion.Trigger>
              <Accordion.Content>
                <Text size="sm" tone="muted">
                  SSO is available on Enterprise. Contact support to map your
                  identity provider.
                </Text>
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="export">
              <Accordion.Trigger>How do I export my theme?</Accordion.Trigger>
              <Accordion.Content>
                <Text size="sm" tone="muted">
                  Use Export in the playground sidebar to copy CSS or a React
                  ThemeProvider snippet.
                </Text>
              </Accordion.Content>
            </Accordion.Item>
          </Accordion>

          <Flex align="center" gap="2" className="mt-gs-5">
            <Icon label="Verified">
              <Check />
            </Icon>
            <Text size="sm">Settings auto-save is on</Text>
          </Flex>
        </Box>
      </Box>
    </Scene>
  );
}
