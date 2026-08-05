import {
  Box,
  Flex,
  Input,
  Select,
  Stack,
  Text,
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
import { ControlSection, FieldSelect } from "./ThemeControlPrimitives";

type UpdateConfig = (patch: Partial<PlaygroundConfig>) => void;

export function BrandColorControls({
  brandColor,
  updateConfig,
}: {
  brandColor: string;
  updateConfig: UpdateConfig;
}) {
  const validBrandColor = isValidHex(brandColor);

  return (
    <ControlSection index="01" title="Brand color">
      <Stack gap="3" className="theme-recipe-brand-controls">
        <Input
          value={brandColor}
          onChange={(event) =>
            updateConfig({ brandColor: event.currentTarget.value })
          }
          aria-label="Brand color hex value"
          invalid={!validBrandColor}
          spellCheck={false}
          maxLength={7}
          size="sm"
          fullWidth
          className="font-gs-mono uppercase"
        >
          <Input.Prefix>
            <label className="relative size-gs-5 cursor-pointer overflow-hidden rounded-gs-full border border-gs-border-strong">
              <span
                aria-hidden="true"
                className="absolute inset-gs-0"
                style={{
                  backgroundColor: validBrandColor
                    ? brandColor
                    : DEFAULT_CONFIG.brandColor,
                }}
              />
              <input
                type="color"
                value={
                  validBrandColor ? brandColor : DEFAULT_CONFIG.brandColor
                }
                onChange={(event) =>
                  updateConfig({ brandColor: event.currentTarget.value })
                }
                aria-label="Pick brand color"
                className="absolute inset-gs-0 size-full cursor-pointer opacity-0"
              />
            </label>
          </Input.Prefix>
          {!validBrandColor ? (
            <Input.ErrorMessage>
              Use a six-digit Hex color.
            </Input.ErrorMessage>
          ) : null}
        </Input>

        <Box
          display="grid"
          className="grid-cols-5 gap-gs-2"
          aria-label="Brand color presets"
        >
          {brandPresets.map((preset) => {
            const selected =
              brandColor.toLowerCase() === preset.value.toLowerCase();
            return (
              <button
                key={preset.value}
                type="button"
                aria-label={`Use ${preset.label} brand color`}
                aria-pressed={selected}
                title={preset.label}
                className="relative h-gs-8 min-w-gs-0 rounded-gs-xs border border-gs-border-default outline-none transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-gs-focus-ring focus-visible:ring-offset-2 after:absolute after:inset-gs-1 after:rounded-[3px] after:border after:border-white/30 aria-pressed:border-gs-text aria-pressed:shadow-[inset_0_0_0_1px_var(--color-text)]"
                style={{ backgroundColor: preset.value }}
                onClick={() => updateConfig({ brandColor: preset.value })}
              />
            );
          })}
        </Box>
      </Stack>
    </ControlSection>
  );
}

export function PaletteFoundationControls({
  mood,
  base,
  updateConfig,
}: {
  mood: ThemeMood;
  base: ThemeBase;
  updateConfig: UpdateConfig;
}) {
  return (
    <ControlSection index="02" title="Palette foundation">
      <Box display="grid" className="theme-recipe-paired-controls gap-gs-4">
        <FieldSelect
          label="Mood"
          value={mood}
          onValueChange={(value) =>
            updateConfig({ mood: value as ThemeMood })
          }
        >
          {moodOptions.map((option) => (
            <Select.Item
              key={option.value}
              value={option.value}
              textValue={option.label}
              aria-label={option.label}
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
          value={base}
          onValueChange={(value) =>
            updateConfig({ base: value as ThemeBase })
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
                <Text as="span" size="sm">
                  {option.label}
                </Text>
                <Text as="span" size="2xs" tone="muted">
                  {option.caption}
                </Text>
              </Flex>
            </Select.Item>
          ))}
        </FieldSelect>
      </Box>
    </ControlSection>
  );
}

export function ShapeAndTypeControls({
  radius,
  font,
  updateConfig,
}: {
  radius: RadiusPreset;
  font: FontPreset;
  updateConfig: UpdateConfig;
}) {
  return (
    <ControlSection index="03" title="Shape and type">
      <Box
        display="grid"
        className="theme-recipe-paired-controls gap-gs-4 sm:grid-cols-2 md:grid-cols-1"
      >
        <FieldSelect
          label="Radius"
          value={radius}
          onValueChange={(value) =>
            updateConfig({ radius: value as RadiusPreset })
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
          label="Typeface"
          value={font}
          onValueChange={(value) =>
            updateConfig({ font: value as FontPreset })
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
      </Box>
    </ControlSection>
  );
}

export function AccessibilityTargetControls({
  contrastRatio,
  updateConfig,
}: {
  contrastRatio: ThemeContrastLevel;
  updateConfig: UpdateConfig;
}) {
  return (
    <ControlSection index="04" title="Accessibility target">
      <FieldSelect
        label="Text contrast"
        value={contrastRatio}
        onValueChange={(value) =>
          updateConfig({ contrastRatio: value as ThemeContrastLevel })
        }
      >
        <Select.Item value="AA" textValue="WCAG AA">
          WCAG AA
        </Select.Item>
        <Select.Item value="AAA" textValue="WCAG AAA">
          WCAG AAA
        </Select.Item>
      </FieldSelect>
    </ControlSection>
  );
}
