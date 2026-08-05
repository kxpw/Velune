import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Box, Button, buttonClasses, Input, TextArea } from "velune/react";

export function getInputFieldVariant(
  component: "button" | "input" | "text-area",
  exampleId: string,
): ReactNode | null {
  const key = `${component}:${exampleId}`;

  switch (key) {
    case "button:variants":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button>Continue</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="tertiary">View details</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="text">Learn more</Button>
          <Button tone="danger">Delete</Button>
        </Box>
      );
    case "button:sizes":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Box>
      );
    case "button:states":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button loading>Saving</Button>
          <Button disabled>Unavailable</Button>
        </Box>
      );
    case "button:content":
      return (
        <Box className="flex flex-wrap items-center gap-gs-3">
          <Button>
            <Button.Leading>
              <Check size={16} />
            </Button.Leading>
            Confirm
          </Button>
          <Button variant="secondary">
            Continue
            <Button.Trailing>
              <ArrowRight size={16} />
            </Button.Trailing>
          </Button>
        </Box>
      );
    case "button:as-child":
      return (
        <Button asChild variant="secondary">
          <a href="#docs">Read the docs</a>
        </Button>
      );
    case "button:button-classes":
      return (
        <a href="#docs" className={buttonClasses({ variant: "secondary" })}>
          Read the docs
        </a>
      );
    case "input:affixes":
      return (
        <Input defaultValue="velune">
          <Input.Label>Domain</Input.Label>
          <Input.Prefix>https://</Input.Prefix>
          <Input.Suffix>.com</Input.Suffix>
        </Input>
      );
    case "input:labels":
      return (
        <Input placeholder="you@company.com">
          <Input.Label>Email</Input.Label>
          <Input.Description>Used for account notifications.</Input.Description>
        </Input>
      );
    case "input:states":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Input invalid>
            <Input.Label>Email</Input.Label>
            <Input.ErrorMessage>Enter a valid email</Input.ErrorMessage>
          </Input>
          <Input disabled defaultValue="Northstar">
            <Input.Label>Read-only workspace</Input.Label>
          </Input>
        </Box>
      );
    case "input:clearable":
      return (
        <Input defaultValue="Velune" clearable>
          <Input.Label>Workspace</Input.Label>
        </Input>
      );
    case "input:sizes":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Input size="sm" placeholder="Small">
            <Input.Label>Small</Input.Label>
          </Input>
          <Input size="md" placeholder="Medium">
            <Input.Label>Medium</Input.Label>
          </Input>
          <Input size="lg" placeholder="Large">
            <Input.Label>Large</Input.Label>
          </Input>
        </Box>
      );
    case "text-area:basic":
      return (
        <TextArea placeholder="What changed?">
          <TextArea.Label>Release notes</TextArea.Label>
        </TextArea>
      );
    case "text-area:count":
      return (
        <TextArea maxLength={160} showCount>
          <TextArea.Label>Summary</TextArea.Label>
        </TextArea>
      );
    case "text-area:resize":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <TextArea resize="both" defaultValue="Stretch in either direction.">
            <TextArea.Label>Freeform notes</TextArea.Label>
          </TextArea>
          <TextArea resize="none" defaultValue="Height stays fixed.">
            <TextArea.Label>Fixed height</TextArea.Label>
          </TextArea>
        </Box>
      );
    default:
      return null;
  }
}
