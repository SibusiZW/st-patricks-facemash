"use client";

import { ConvexReactClient, ConvexProvider } from "convex/react";
import React from "react";

export default function ConvexReactProvider({ children }: { children: React.ReactNode }) {

    const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

    return (
        <ConvexProvider client={convex}>
            {children}
        </ConvexProvider>
    )
}