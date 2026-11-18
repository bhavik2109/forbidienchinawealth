import { pageBySlug } from "@/lib/pages";
import { PageView, metaFor } from "@/components/PageView";

const p = pageBySlug("privacy-policy")!;
export const metadata = metaFor(p);

export default function Page() {
  return <PageView p={p} />;
}
