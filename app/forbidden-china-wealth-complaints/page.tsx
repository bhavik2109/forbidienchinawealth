import { pageBySlug } from "@/lib/pages";
import { PageView, metaFor } from "@/components/PageView";

const p = pageBySlug("forbidden-china-wealth-complaints")!;
export const metadata = metaFor(p);

export default function Page() {
  return <PageView p={p} />;
}
