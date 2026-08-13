import { LockKeyhole } from "lucide-react";
import {
  Box,
  Button,
  Card,
  Checkbox,
  Flex,
  Input,
  Separator,
  Stack,
  Text,
} from "velune/react";
import { PageHeader } from "../../shared/DocsContent";
import { TemplateShowcase } from "./TemplateShowcase";

function LoginTemplatePreview() {
  return (
    <>
      <Box
        as="section"
        className="flex min-h-65 flex-col justify-between border-b border-gs-border-default p-[clamp(var(--space-6),5vw,var(--space-12))] md:min-h-gs-0 md:border-r md:border-b-0"
      >
        <Box>
          <Text as="p" size="2xl" weight="medium" className="mt-gs-8 max-w-sm leading-9">
            A calm workspace for focused product teams.
          </Text>
          <Text as="p" size="sm" tone="muted" className="mt-gs-3 max-w-sm leading-6">
            Review components, align on decisions, and keep every release connected to the design system.
          </Text>
        </Box>
        <Text as="p" size="xs" tone="muted">
          Velune workspace · Secure sign in
        </Text>
      </Box>
      <Box
        as="section"
        className="grid place-items-center p-gs-5 md:p-[clamp(var(--space-5),5vw,var(--space-12))]"
        aria-label="Login template preview"
      >
        <Card variant="elevated" className="w-full max-w-105">
          <Card.Header>
            <Card.Title as="h2">Welcome back</Card.Title>
            <Card.Description>Sign in to continue to your workspace.</Card.Description>
          </Card.Header>
          <Card.Body>
            <Stack gap="4">
              <Input type="email" placeholder="you@company.com" fullWidth>
                <Input.Label>Work email</Input.Label>
              </Input>
              <Input type="password" placeholder="Enter your password" fullWidth>
                <Input.Label>Password</Input.Label>
              </Input>
              <Flex
                direction="column"
                align="start"
                gap="2"
                className="sm:flex-row sm:items-center sm:justify-between sm:gap-gs-4"
              >
                <Checkbox defaultChecked>Remember me</Checkbox>
                <Button variant="ghost" size="sm">
                  Forgot password?
                </Button>
              </Flex>
              <Button type="button" fullWidth>
                <Button.Leading>
                  <LockKeyhole size={16} />
                </Button.Leading>
                Sign in
              </Button>
              <Separator variant="subtle">or</Separator>
              <Button type="button" variant="secondary" fullWidth>
                Continue with SSO
              </Button>
            </Stack>
          </Card.Body>
          <Card.Footer align="center">
            <Text size="sm" tone="muted">
              New to Velune?{" "}
              <Button
                as="a"
                href="#create-account"
                variant="text"
                size="sm"
                className="h-auto !min-h-gs-0 !p-gs-0 align-baseline"
              >
                Create an account
              </Button>
            </Text>
          </Card.Footer>
        </Card>
      </Box>
    </>
  );
}

export function LoginTemplate() {
  return (
    <>
      <PageHeader
        eyebrow="Templates / Product patterns"
        title="Login"
        description="A focused sign-in flow with product context and account recovery."
      />

      <Box as="section" aria-label="Login template" className="mt-gs-8">
        <TemplateShowcase
          sourceName="loginTemplateSource"
          previewClassName="grid min-h-155 min-w-gs-0 grid-cols-1 md:grid-cols-[minmax(260px,0.8fr)_minmax(420px,1.2fr)]"
        >
          <LoginTemplatePreview />
        </TemplateShowcase>
      </Box>
    </>
  );
}
