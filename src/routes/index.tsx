import { createFileRoute } from "@tanstack/react-router";
import { GameLauncher } from "@/components/GameLauncher";

export const Route = createFileRoute("/")({
  component: () => <GameLauncher />,
});
