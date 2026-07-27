import type { CSSProperties } from "react";
import { useState } from "react";
import { Text } from "../text";
import { Accordion } from "./Accordion";

const meta = {
  title: "React/Accordion",
  component: Accordion,
  parameters: { layout: "padded" },
};

export default meta;

const frame: CSSProperties = {
  maxWidth: 480,
  padding: "var(--space-6)",
};

export const Single = {
  render: () => (
    <div style={frame}>
      <Accordion type="single" defaultValue="a" collapsible>
        <Accordion.Item value="a">
          <Accordion.Trigger>Is Velune open source?</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">
              Yes. Packages ship under the monorepo with documented contribution
              guidelines.
            </Text>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Trigger>How are themes applied?</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">
              Via ThemeProvider and CSS variables generated from tokens.json.
            </Text>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="c">
          <Accordion.Trigger>Does it support dark mode?</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">
              Light, dark, and high-contrast presets are included.
            </Text>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};

export const Multiple = {
  render: function MultipleStory() {
    const [value, setValue] = useState<string[]>(["docs"]);
    return (
      <div style={frame}>
        <Accordion
          type="multiple"
          value={value}
          onValueChange={(next) => setValue(next as string[])}
        >
          <Accordion.Item value="docs">
            <Accordion.Trigger>Documentation</Accordion.Trigger>
            <Accordion.Content>
              <Text size="sm">Guides, API reference, and recipes.</Text>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="examples">
            <Accordion.Trigger>Examples</Accordion.Trigger>
            <Accordion.Content>
              <Text size="sm">Playground demos and Storybook stories.</Text>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </div>
    );
  },
};

export const Plain = {
  render: () => (
    <div style={frame}>
      <Accordion variant="plain" defaultValue="theme">
        <Accordion.Item value="theme">
          <Accordion.Trigger>Theme tokens</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">Semantic colors adapt to every theme.</Text>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="motion">
          <Accordion.Trigger>Motion preferences</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">Reduced motion is respected automatically.</Text>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};

export const HorizontalRtl = {
  render: () => (
    <div style={{ ...frame, maxWidth: 760 }} dir="rtl">
      <Accordion orientation="horizontal" dir="rtl" defaultValue="account">
        <Accordion.Item value="account">
          <Accordion.Trigger>الحساب</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">إدارة بيانات الحساب وتفضيلات تسجيل الدخول.</Text>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="privacy">
          <Accordion.Trigger>الخصوصية</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">التحكم في مشاركة البيانات وظهور الملف.</Text>
          </Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="alerts">
          <Accordion.Trigger>التنبيهات</Accordion.Trigger>
          <Accordion.Content>
            <Text size="sm">اختيار التنبيهات التي تريد استلامها.</Text>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
};
