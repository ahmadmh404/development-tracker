import { Suspense } from "react";
import { FeatureSidebar } from "../_components/sidebar-sidebar";

export default function SingleFeatureSidebarPage() {
  return (
    <Suspense>
      <SuspendedFeatureSidebar />
    </Suspense>
  );
}

function SuspendedFeatureSidebar() {
  return <FeatureSidebar />;
}
