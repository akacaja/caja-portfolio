import { LabView } from "@/components/LabView";
export const revalidate = 60;
export const metadata = { title: "Lab" };
export default function Page() { return <LabView locale="en" />; }
