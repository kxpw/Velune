import { Box, Flex, Table, Text } from "velune/react";
import type { ComponentApiReference } from "./api-reference";
import type { ComponentEntry } from "./component-data";
import { ComponentSectionHeading } from "./ComponentSectionHeading";

export function ApiReference({
  entry,
  reference,
}: {
  entry: ComponentEntry;
  reference: ComponentApiReference;
}) {
  if (!reference.groups.length && !reference.aliases.length) return null;

  return (
    <Box
      as="section"
      id="api-reference"
      className="mb-gs-12 min-w-gs-0 scroll-mt-36"
      aria-label="API reference"
    >
      <ComponentSectionHeading
        title="API reference"
        description={`Public props and types exported for ${entry.name}.`}
      />
      {reference.aliases.length ? (
        <Box className="mb-gs-8">
          <Text as="h3" size="sm" weight="medium" className="mb-gs-3">
            Public types
          </Text>
          <Box className="border-y border-gs-border-default">
            {reference.aliases.map((alias) => (
              <Box
                key={alias.name}
                className="border-b border-gs-border-default py-gs-3 last:border-b-0"
              >
                <Text
                  as="code"
                  family="mono"
                  size="xs"
                  className="break-words"
                >
                  <Text as="span" size="xs" tone="accent">
                    {alias.name}
                  </Text>{" "}
                  = {alias.value}
                </Text>
              </Box>
            ))}
          </Box>
        </Box>
      ) : null}
      <Box display="grid" className="min-w-gs-0 gap-gs-9">
        {reference.groups.map((group) => (
          <Box
            as="section"
            key={group.name}
            className="min-w-gs-0"
            aria-labelledby={`${group.name}-api-title`}
          >
            <Flex align="center" gap="2" wrap className="mb-gs-3">
              <Text
                as="h3"
                id={`${group.name}-api-title`}
                size="sm"
                weight="medium"
              >
                {group.name}
              </Text>
              {group.inheritance ? (
                <Text as="code" family="mono" size="xs" tone="muted">
                  {group.inheritance}
                </Text>
              ) : null}
            </Flex>
            <Box className="border-y border-gs-border-default md:hidden">
              {group.props.map((prop) => (
                <Box
                  as="dl"
                  key={prop.name}
                  className="border-b border-gs-border-default py-gs-4 last:border-b-0"
                >
                  <Flex as="dt" align="center" gap="1">
                    <Text as="span" family="mono" size="sm" tone="accent">
                      {prop.name}
                    </Text>
                    {prop.required ? (
                      <Text size="sm" tone="error" aria-label="required">
                        *
                      </Text>
                    ) : null}
                  </Flex>
                  <Text
                    as="dd"
                    family="mono"
                    size="xs"
                    className="mt-gs-2 break-words"
                  >
                    {prop.type}
                  </Text>
                  {prop.defaultValue ? (
                    <Text as="dd" size="xs" tone="muted" className="mt-gs-2">
                      Default: {prop.defaultValue}
                    </Text>
                  ) : null}
                  {prop.description ? (
                    <Text
                      as="dd"
                      size="sm"
                      tone="muted"
                      className="mt-gs-2 leading-6"
                    >
                      {prop.description}
                    </Text>
                  ) : null}
                </Box>
              ))}
            </Box>
            <Box className="hidden md:block">
              <Table
                columns={[
                  {
                    key: "name",
                    title: "Property",
                    dataIndex: "name",
                    width: "18%",
                    render: (_value, prop) => (
                      <Flex align="center" gap="1">
                        <Text as="code" family="mono" size="sm" tone="accent">
                          {prop.name}
                        </Text>
                        {prop.required ? (
                          <Text size="sm" tone="error" aria-label="required">
                            *
                          </Text>
                        ) : null}
                      </Flex>
                    ),
                  },
                  {
                    key: "type",
                    title: "Type",
                    dataIndex: "type",
                    width: "30%",
                    render: (_value, prop) => (
                      <Text
                        as="code"
                        family="mono"
                        size="xs"
                        className="break-words text-gs-text"
                      >
                        {prop.type}
                      </Text>
                    ),
                  },
                  {
                    key: "defaultValue",
                    title: "Default",
                    dataIndex: "defaultValue",
                    width: "14%",
                    render: (_value, prop) => (
                      <Text size="sm" tone="muted">
                        {prop.defaultValue ?? "—"}
                      </Text>
                    ),
                  },
                  {
                    key: "description",
                    title: "Description",
                    dataIndex: "description",
                    render: (_value, prop) => (
                      <Text size="sm" tone="muted" className="leading-6">
                        {prop.description ?? "—"}
                      </Text>
                    ),
                  },
                ]}
                dataSource={group.props}
                rowKey="name"
                size="sm"
                scroll={{ x: 760 }}
              >
                <Table.Caption>{`${group.name} properties`}</Table.Caption>
              </Table>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
