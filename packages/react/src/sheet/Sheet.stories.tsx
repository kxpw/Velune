import type { CSSProperties } from "react";
import { useRef, useState } from "react";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Text } from "../text";
import { Sheet } from "./Sheet";
import type { SheetPlacement } from "./Sheet.types";

const meta = {
  title: "React/Sheet",
  component: Sheet,
  parameters: { layout: "padded" },
};

export default meta;

const frame: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-3)",
  padding: "var(--space-6)",
};

export const Default = {
  render: function DefaultStory() {
    const [open, setOpen] = useState(false);
    return (
      <div style={frame}>
        <Button onClick={() => setOpen(true)}>Open drawer</Button>
        <Sheet open={open} onOpenChange={setOpen} placement="right">
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>Filters</Sheet.Title>
              <Sheet.Description>Refine the current view</Sheet.Description>
            </Sheet.Header>
            <Sheet.Body>
              <Text size="sm">
                Sheet panels slide in from an edge and share Dialog focus
                trapping, Escape, and overlay dismiss behavior.
              </Text>
            </Sheet.Body>
            <Sheet.Footer>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Reset
              </Button>
              <Button onClick={() => setOpen(false)}>Apply</Button>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet>
      </div>
    );
  },
};

export const Placements = {
  render: function PlacementsStory() {
    const [placement, setPlacement] = useState<SheetPlacement | null>(null);
    return (
      <div style={frame}>
        {(["left", "right", "top", "bottom"] as const).map((item) => (
          <Button
            key={item}
            variant="secondary"
            onClick={() => setPlacement(item)}
          >
            {item}
          </Button>
        ))}
        <Sheet
          open={placement != null}
          onOpenChange={(next) => !next && setPlacement(null)}
          placement={placement ?? "right"}
        >
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>{`Placement: ${placement}`}</Sheet.Title>
            </Sheet.Header>
            <Sheet.Body>
              <Text size="sm">Content for the {placement} drawer.</Text>
            </Sheet.Body>
            <Sheet.Footer>
              <Button onClick={() => setPlacement(null)}>Close</Button>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet>
      </div>
    );
  },
};

export const CancellableDismiss = {
  render: function CancellableDismissStory() {
    const [open, setOpen] = useState(false);
    const [protect, setProtect] = useState(true);
    const initialFocusRef = useRef<HTMLInputElement>(null);
    return (
      <div style={frame}>
        <Button onClick={() => setOpen(true)}>Edit filters</Button>
        <Sheet
          open={open}
          onOpenChange={setOpen}
          placement="right"
          initialFocusRef={initialFocusRef}
          onEscapeKeyDown={(event) => protect && event.preventDefault()}
          onOverlayClick={(event) => protect && event.preventDefault()}
        >
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>Edit filters</Sheet.Title>
            </Sheet.Header>
            <Sheet.Body>
              <Input ref={initialFocusRef} defaultValue="Ada">
                <Input.Label>Owner</Input.Label>
              </Input>
              <Checkbox checked={protect} onValueChange={setProtect}>
                Protect filter changes
              </Checkbox>
            </Sheet.Body>
            <Sheet.Footer>
              <Button onClick={() => setOpen(false)}>Apply</Button>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet>
      </div>
    );
  },
};
