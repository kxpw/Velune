import { type FormSchema } from "velune/react";

export const people = [
  { id: "1", name: "Ada Lovelace", role: "Admin", status: "Active" },
  { id: "2", name: "Grace Hopper", role: "Editor", status: "Active" },
  { id: "3", name: "Alan Turing", role: "Viewer", status: "Invited" },
];

export const largePeople = Array.from({ length: 120 }, (_, index) => ({
  id: String(index + 1),
  name: `Member ${index + 1}`,
  role: index % 3 === 0 ? "Admin" : index % 3 === 1 ? "Editor" : "Viewer",
  status: index % 5 === 0 ? "Invited" : "Active",
}));

export const emailSchema = {
  "~standard": {
    version: 1 as const,
    vendor: "example",
    validate(value: unknown) {
      const values = value as { email?: string };
      if (!values.email?.includes("@")) {
        return {
          issues: [{ message: "Enter a valid email", path: ["email"] }],
        };
      }
      return { value: values };
    },
  },
} satisfies FormSchema;
