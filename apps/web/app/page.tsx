"use client";
import * as React from "react";
import SidebarProviderLayout from "@/components/ui/sidebar-provider";
import Dashboard from "@/components/dashboard";

export default function Page() {
  return (
    <SidebarProviderLayout>
      <Dashboard  />    
    </SidebarProviderLayout> 
  );
}
