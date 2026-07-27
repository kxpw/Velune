import { Accordion } from "./Accordion";

<Accordion
  type="single"
  orientation="horizontal"
  dir="rtl"
  value="details"
  onValueChange={(value) => value.toUpperCase()}
/>;

<Accordion
  type="multiple"
  value={["details"]}
  onValueChange={(values) => values.map((value) => value.toUpperCase())}
/>;

// @ts-expect-error single mode accepts one value
<Accordion type="single" value={["details"]} />;

// @ts-expect-error multiple mode accepts an array
<Accordion type="multiple" value="details" />;

// @ts-expect-error multiple mode is always collapsible per item
<Accordion type="multiple" collapsible />;
