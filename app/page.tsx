import { pageBySlug } from "@/lib/pages";
import { PageView, metaFor } from "@/components/PageView";

const home = pageBySlug("")!;
export const metadata = metaFor(home);

export default function Home() {
  return <PageView p={home} />;
}
