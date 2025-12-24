// components/TokenInitializer.tsx
'use client';

import { useEffect } from "react";
import { initToken } from "@/lib/token-utils";

export default function TokenInitializer() {
  useEffect(() => {
    // This runs only on client side
    initToken().catch(error => {
      console.warn("Token initialization failed:", error);
    });
  }, []);

  return null; // Doesn't render anything
}