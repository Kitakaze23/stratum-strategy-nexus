import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/site/ServicePage";
import { siteContentQuery } from "@/content/useSiteContent";
import { getService } from "@/data/services";

const service = getService("decision-sprint")!;

export const Route = createFileRoute("/services/decision-sprint")({
  loader: async ({ context }) => ({
    rows: (await context.queryClient.ensureQueryData(siteContentQuery)) ?? {},
  }),
  component: Page,
  head: () => serviceHead(service),
});

function Page() {
  const { rows } = Route.useLoaderData();
  return <ServicePage service={service} rows={rows} />;
}
