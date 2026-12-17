import { AboutView, aboutMetadata } from "@/components/AboutView";
export const metadata = aboutMetadata("pt");
export default function Page() {
  return <AboutView locale="pt" />;
}
