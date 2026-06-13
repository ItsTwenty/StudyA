"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "lucide-react";

export function ManageBillingButton() {
  const [loading, setLoading] = useState(false);

  const handlePortal = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/portal", {
        method: "POST",
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Failed to load billing portal:", data);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error opening billing portal:", error);
      setLoading(false);
    }
  };

  return (
    <Button
      size="sm"
      variant="secondary"
      loading={loading}
      onClick={handlePortal}
      className="shrink-0"
    >
      Manage Billing
      <ExternalLink className="w-3.5 h-3.5" />
    </Button>
  );
}
