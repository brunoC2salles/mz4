"use client";

import type { ReactNode } from "react";
import { useLead } from "./LeadProvider";

export function OpenLeadButton({
  children,
  className = "btn btn-primary",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openLead } = useLead();
  return (
    <button type="button" className={className} onClick={openLead}>
      {children}
    </button>
  );
}
