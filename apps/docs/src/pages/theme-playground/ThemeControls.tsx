import { type ReactNode } from "react";
import {
  Check,
  Code2,
  Redo2,
  RotateCcw,
  Share2,
  Undo2,
} from "lucide-react";
import {
  Box,
  Button,
  Flex,
  Input,
  Select,
  Stack,
  Text,
  Tooltip,
  type ThemeBase,
  type ThemeContrastLevel,
  type ThemeMood,
} from "velune/react";
import {
  DEFAULT_CONFIG,
  baseOptions,
  brandPresets,
  fontOptions,
  fontTokens,
  isValidHex,
  moodOptions,
  radiusOptions,
  type FontPreset,
  type PlaygroundConfig,
  type RadiusPreset,
} from "./playground-config";

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <Tooltip.Trigger>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={label}
          title={label}
          disabled={disabled ?? false}
          onClick={onClick}
          className="flex-none"
        >
          <Button.Leading>{children}</Button.Leading>
        </Button>
      </Tooltip.Trigger>
      <Tooltip.Content>{label}</Tooltip.Content>
    </Tooltip>
  );
}

function FieldSelect({
  label,
  value,
  onValueChange,
  children,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <Flex align="center" gap="3" className="py-gs-2">
      <Text
        as="span"
        size="sm"
        tone="muted"
        className="w-gs-16 shrink-0"
      >
        {label}
      </Text>
      <Select
        value={value}
        onValueChange={onValueChange}
        size="sm"
        fullWidth
        aria-label={label}
      >
        <Select.Trigger />
        <Select.Content>{children}</Select.Content>
      </Select>
    </Flex>
  );
}

export function ThemeControls({
  config,
  updateConfig,
  canUndo,
  canRedo,
  canExport,
  copiedLink,
  onUndo,
  onRedo,
  onReset,
  onShare,
  onExport,
}: {
  config: PlaygroundConfig;
  updateConfig: (patch: Partial<PlaygroundConfig>) => void;
  canUndo: boolean;
  canRedo: boolean;
  canExport: boolean;
  copiedLink: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onShare: () => void;
  onExport: () => void;
}) {
  return (
    <Box
      as="aside"
      aria-label="Theme controls"
      className="flex h-full min-h-gs-0 min-w-gs-0 flex-col"
    >
      <Flex
        align="center"
        justify="between"
        gap="2"
        className="border-b border-gs-border-default px-gs-3 py-gs-3"
      >
        <Text as="h1" size="sm" weight="medium" className="tracking-tight">
          New theme
        </Text>
        <Flex align="center" className="gap-gs-0.5">
          <IconButton label="Undo" disabled={!canUndo} onClick={onUndo}>
            <Undo2 size={14} />
          </IconButton>
          <IconButton label="Redo" disabled={!canRedo} onClick={onRedo}>
            <Redo2 size={14} />
          </IconButton>
          <IconButton label="Reset theme" onClick={onReset}>
            <RotateCcw size={14} />
          </IconButton>
          <IconButton
            label={copiedLink ? "Share link copied" : "Copy share link"}
            onClick={onShare}
          >
            {copiedLink ? <Check size={14} /> : <Share2 size={14} />}
          </IconButton>
        </Flex>
      </Flex>

      <Stack
        gap="4"
        className="min-h-gs-0 flex-1 overflow-y-auto overscroll-contain px-gs-3 py-gs-4"
      >
        <Box>
          <Input
            value={config.brandColor}
            onChange={(event) =>
              updateConfig({ brandColor: event.currentTarget.value })
            }
            aria-label="Brand color hex value"
            invalid={!isValidHex(config.brandColor)}
            spellCheck={false}
            maxLength={7}
            size="sm"
            fullWidth
            className="font-gs-mono uppercase"
          >
            <Input.Label>Brand</Input.Label>
            <Input.Prefix>
              <label className="relative size-gs-5 cursor-pointer overflow-hidden rounded-gs-full border border-gs-border-default">
                <span
                  aria-hidden="true"
                  className="absolute inset-gs-0"
                  style={{
                    backgroundColor: isValidHex(config.brandColor)
                      ? config.brandColor
                      : DEFAULT_CONFIG.brandColor,
                  }}
                />
                <input
                  type="color"
                  value={
                    isValidHex(config.brandColor)
                      ? config.brandColor
                      : DEFAULT_CONFIG.brandColor
                  }
                  onChange={(event) =>
                    updateConfig({ brandColor: event.currentTarget.value })
                  }
                  aria-label="Pick brand color"
                  className="absolute inset-gs-0 size-full cursor-pointer opacity-0"
                />
              </label>
            </Input.Prefix>
            {!isValidHex(config.brandColor) ? (
              <Input.ErrorMessage>Use a six-digit Hex color.</Input.ErrorMessage>
            ) : null}
          </Input>
          <Flex
            className="mt-gs-2 gap-gs-1.5"
            aria-label="Brand color presets"
          >
            {brandPresets.map((preset) => {
              const selected =
                config.brandColor.toLowerCase() === preset.value.toLowerCase();
              return (
                <Button
                  key={preset.value}
                  type="button"
                  size="sm"
                  variant={selected ? "secondary" : "ghost"}
                  aria-label={`Use ${preset.label} brand color`}
                  aria-pressed={selected}
                  title={preset.label}
                  className="!min-h-gs-7 !w-gs-7 !rounded-gs-full !p-gs-0"
                  style={{ backgroundColor: preset.value }}
                  onClick={() => updateConfig({ brandColor: preset.value })}
                />
              );
            })}
          </Flex>
        </Box>

        <Box className="border-t border-gs-border-default pt-gs-2">
          <FieldSelect
            label="Mood"
            value={config.mood}
            onValueChange={(mood) =>
              updateConfig({ mood: mood as ThemeMood })
            }
          >
            {moodOptions.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                textValue={option.label}
              >
                <Flex align="center" gap="2">
                  <Box
                    aria-hidden="true"
                    className="size-gs-3 rounded-gs-full border border-gs-border-default"
                    style={{ backgroundColor: option.swatch }}
                  />
                  {option.label}
                </Flex>
              </Select.Item>
            ))}
          </FieldSelect>

          <FieldSelect
            label="Base"
            value={config.base}
            onValueChange={(base) =>
              updateConfig({ base: base as ThemeBase })
            }
          >
            {baseOptions.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                textValue={option.label}
                aria-label={`Use ${option.label} base palette`}
              >
                <Flex align="center" gap="2">
                  <Box
                    aria-hidden="true"
                    className="grid size-gs-4 grid-cols-2 overflow-hidden rounded-gs-full border border-gs-border-default"
                  >
                    <Box style={{ backgroundColor: option.light }} />
                    <Box style={{ backgroundColor: option.dark }} />
                  </Box>
                  <Box>
                    <Text as="span" size="sm">
                      {option.label}
                    </Text>
                    <Text as="span" size="2xs" tone="muted" className="ms-gs-2">
                      {option.caption}
                    </Text>
                  </Box>
                </Flex>
              </Select.Item>
            ))}
          </FieldSelect>

          <FieldSelect
            label="Radius"
            value={config.radius}
            onValueChange={(radius) =>
              updateConfig({ radius: radius as RadiusPreset })
            }
          >
            {radiusOptions.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                textValue={option.label}
                aria-label={option.label}
              >
                <Flex align="center" gap="2">
                  <Box
                    aria-hidden="true"
                    className="size-gs-4 border-2 border-current"
                    style={{ borderRadius: option.radius }}
                  />
                  {option.label}
                </Flex>
              </Select.Item>
            ))}
          </FieldSelect>

          <FieldSelect
            label="Font"
            value={config.font}
            onValueChange={(font) =>
              updateConfig({ font: font as FontPreset })
            }
          >
            {fontOptions.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                textValue={option.label}
                aria-label={option.label}
              >
                <Flex align="center" gap="2">
                  <Text
                    as="span"
                    size="md"
                    style={{ fontFamily: fontTokens[option.value] }}
                  >
                    {option.sample}
                  </Text>
                  {option.label}
                </Flex>
              </Select.Item>
            ))}
          </FieldSelect>

          <FieldSelect
            label="Contrast"
            value={config.contrastRatio}
            onValueChange={(contrastRatio) =>
              updateConfig({
                contrastRatio: contrastRatio as ThemeContrastLevel,
              })
            }
          >
            <Select.Item value="AA" textValue="WCAG AA">
              WCAG AA
            </Select.Item>
            <Select.Item value="AAA" textValue="WCAG AAA">
              WCAG AAA
            </Select.Item>
          </FieldSelect>
        </Box>
      </Stack>

      <Box className="border-t border-gs-border-default p-gs-3">
        <Button
          type="button"
          size="sm"
          fullWidth
          disabled={!canExport}
          onClick={onExport}
        >
          <Button.Leading>
            <Code2 size={15} />
          </Button.Leading>
          Export
        </Button>
      </Box>
    </Box>
  );
}
