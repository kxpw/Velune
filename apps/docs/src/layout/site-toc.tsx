import { useEffect, useState } from "react";
import { Box, Text } from "velune/react";

export type TocItem = { id: string; title: string; indent?: boolean };

/** Header (56px) plus the sections' scroll-mt, so the active section flips
 * in sync with where anchors actually land. */
const ACTIVE_THRESHOLD = 150;

function useActiveSection(items: TocItem[]) {
  const [activeId, setActiveId] = useState<string | null>(null);
  // Callers build `items` inline each render; key the effect on the ids.
  const idsKey = items.map((item) => item.id).join("\n");

  useEffect(() => {
    const headings = idsKey
      .split("\n")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!headings.length) return;

    const update = () => {
      let current = headings[0]!.id;
      for (const element of headings) {
        if (element.getBoundingClientRect().top <= ACTIVE_THRESHOLD) {
          current = element.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [idsKey]);

  return activeId;
}

/** Shared "On this page" anchor list with scrollspy highlighting. */
export function TocNav({ items }: { items: TocItem[] }) {
  const activeId = useActiveSection(items);

  return (
    <>
      <Text
        as="p"
        size="2xs"
        weight="medium"
        tone="muted"
        family="mono"
        className="mb-gs-3 uppercase tracking-[0.14em]"
      >
        On this page
      </Text>
      <Box className="grid gap-gs-0.5 border-l border-gs-border-default">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={`-ml-px overflow-hidden border-l py-gs-1 text-gs-xs text-ellipsis whitespace-nowrap no-underline transition-colors duration-gs-fast ${
                item.indent ? "pl-gs-6" : "pl-gs-3"
              } ${
                active
                  ? "border-gs-primary font-gs-medium text-gs-text"
                  : "border-transparent text-gs-text-secondary hover:border-gs-border-strong hover:text-gs-text"
              }`}
            >
              {item.title}
            </a>
          );
        })}
      </Box>
    </>
  );
}
