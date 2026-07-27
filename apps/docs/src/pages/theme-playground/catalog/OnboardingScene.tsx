import { useState } from "react";
import {
  Box,
  Checkbox,
  Combobox,
  Container,
  Form,
  Input,
  Radio,
  Select,
  Separator,
  Stack,
  TextArea,
  Wizard,
} from "velune/react";
import { Scene } from "./Scene";

export function OnboardingScene() {
  const [invitee, setInvitee] = useState("ada");

  return (
    <Scene
      id="onboarding"
      title="Onboarding"
      description="Wizard with Navigation.Finish, Form validation, Radio, searchable Select groups, and Combobox.NoMatches."
    >
      <Box className="p-gs-4 sm:p-gs-6">
        <Container size="sm" className="!mx-gs-0 !max-w-xl !px-gs-0">
          <Wizard
            defaultStep="account"
            indicator="steps"
            onComplete={() => undefined}
          >
            <Wizard.Step value="account">
              <Wizard.Title>Create your account</Wizard.Title>
              <Wizard.Description>
                We'll use this identity for invites and billing.
              </Wizard.Description>
              <Form
                initialValues={{
                  email: "maya@northstar.io",
                  workspace: "Northstar",
                }}
                onSubmit={() => undefined}
              >
                <Stack gap="4" className="mt-gs-4" divider={<Separator />}>
                  <Form.Item
                    name="email"
                    rules={[
                      { required: true, message: "Email is required" },
                    ]}
                  >
                    <Input type="email" fullWidth>
                      <Input.Label>Work email</Input.Label>
                    </Input>
                  </Form.Item>
                  <Form.Item name="workspace">
                    <Input fullWidth>
                      <Input.Label>Workspace name</Input.Label>
                      <Input.Description>
                        Visible to everyone on the team.
                      </Input.Description>
                    </Input>
                  </Form.Item>
                  <Checkbox defaultChecked>
                    Remember this workspace on this device
                  </Checkbox>
                </Stack>
              </Form>
            </Wizard.Step>
            <Wizard.Step value="plan">
              <Wizard.Title>Choose a plan</Wizard.Title>
              <Wizard.Description>
                You can change this later from billing settings.
              </Wizard.Description>
              <Stack gap="4" className="mt-gs-4">
                <Radio.Group defaultValue="pro" orientation="vertical">
                  <Radio value="starter">Starter · for small teams</Radio>
                  <Radio value="pro">Professional · recommended</Radio>
                  <Radio value="enterprise">Enterprise · SSO & audit</Radio>
                </Radio.Group>
                <Select defaultValue="monthly" fullWidth portal={false}>
                  <Select.Label>Billing cycle</Select.Label>
                  <Select.Trigger placeholder="Choose a cycle" />
                  <Select.Content>
                    <Select.Group>
                      <Select.GroupLabel>Standard</Select.GroupLabel>
                      <Select.Item value="monthly">Monthly</Select.Item>
                      <Select.Item value="yearly">
                        Yearly · save two months
                      </Select.Item>
                    </Select.Group>
                  </Select.Content>
                </Select>
              </Stack>
            </Wizard.Step>
            <Wizard.Step value="invite">
              <Wizard.Title>Invite teammates</Wizard.Title>
              <Wizard.Description>
                Add a few people now or skip and do it later.
              </Wizard.Description>
              <Stack gap="4" className="mt-gs-4">
                <Combobox
                  value={invitee}
                  onValueChange={setInvitee}
                  fullWidth
                  portal={false}
                  placeholder="Search teammates"
                >
                  <Combobox.Label>Suggested teammates</Combobox.Label>
                  <Combobox.Description>
                    Type to filter the directory.
                  </Combobox.Description>
                  <Combobox.Item value="ada">Ada Lovelace</Combobox.Item>
                  <Combobox.Item value="grace">Grace Hopper</Combobox.Item>
                  <Combobox.Item value="alan">Alan Turing</Combobox.Item>
                  <Combobox.NoMatches>
                    No matching teammate.
                  </Combobox.NoMatches>
                </Combobox>
                <TextArea
                  placeholder="Optional welcome note"
                  maxLength={120}
                  showCount
                  resize="vertical"
                  fullWidth
                >
                  <TextArea.Label>Message</TextArea.Label>
                </TextArea>
              </Stack>
            </Wizard.Step>
            <Wizard.Navigation>
              <Wizard.Navigation.Finish>Create workspace</Wizard.Navigation.Finish>
            </Wizard.Navigation>
          </Wizard>
        </Container>
      </Box>
    </Scene>
  );
}
