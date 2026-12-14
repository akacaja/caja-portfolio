import { AboutView, aboutMetadata } from "@/components/AboutView";
export const revalidate = 60;
export const generateMetadata = () => aboutMetadata("en");
export default function Page() { return <AboutView locale="en" />; }
