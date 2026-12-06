import { createFileRoute } from "@tanstack/react-router";
import { ClonedOfferApp } from "@/components/ClonedOfferApp";

// Catch-all: the cloned offer app handles its own client-side routes.
export const Route = createFileRoute("/$")({
  component: () => <ClonedOfferApp />,
});
