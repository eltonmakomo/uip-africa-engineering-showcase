import { createFileRoute, redirect } from "@tanstack/react-router";

// Disciplines repeated Services, so the old address now leads to Services.
export const Route = createFileRoute("/disciplines")({
  beforeLoad: () => {
    throw redirect({ to: "/services", statusCode: 301 });
  },
});
