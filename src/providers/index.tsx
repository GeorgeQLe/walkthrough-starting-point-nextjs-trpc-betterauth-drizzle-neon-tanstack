"use client";

import { TRPCReactProvider } from "@/trpc/client";

interface ProviderProps {
  children: React.ReactNode;
};

export const Provider = ({children}: ProviderProps) => {
  return (
    <TRPCReactProvider>
      {children}
    </TRPCReactProvider>
  );
};