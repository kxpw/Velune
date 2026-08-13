import type { ReactNode } from "react";
import { Alert } from "velune/react";

export function DocCallout({
  children,
  warning = false,
}: {
  children: ReactNode;
  warning?: boolean;
}) {
  return (
    <Alert tone={warning ? "warning" : "info"} role="note">
      <Alert.Description className="text-pretty">
        {children}
      </Alert.Description>
    </Alert>
  );
}
