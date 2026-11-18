import { pageBySlug } from "@/lib/pages";
import { PageView, metaFor } from "@/components/PageView";

const p = pageBySlug("affiliate-disclosure")!;
export const metadata = metaFor(p);

export default function Page() {
  return <PageView p={p} />;
}
