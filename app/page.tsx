import { PluginWorkbench } from "../components/PluginWorkbench";
import { runSimulation } from "@/lib/plugin-inspector";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialData = await runSimulation({
    scenario: "ok",
    device: "phone",
    lang: "es",
    view: "main",
    cookieHeader: "cf_clearance=demo_secret_token_9876",
  });

  return <PluginWorkbench initialData={initialData} />;
}
