"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

interface CheckoutButtonProps {
  priceId: string | null;
  isAuthenticated: boolean;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  fullWidth?: boolean;
}

export function CheckoutButton({
  priceId,
  isAuthenticated,
  children,
  variant = "primary",
  fullWidth = false,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      router.push("/signup");
      return;
    }

    if (!priceId) {
      router.push("/dashboard");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ priceId }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Failed to retrieve checkout URL", data);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error initiating checkout:", error);
      setLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      fullWidth={fullWidth}
      loading={loading}
      onClick={handleCheckout}
    >
      {children}
    </Button>
  );
}
