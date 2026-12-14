import { AboutView, aboutMetadata } from "@/components/AboutView";
export const revalidate = 60;
export const generateMetadata = () => aboutMetadata("pt");
export default function Page() { return <AboutView locale="pt" />; }
