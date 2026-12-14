import { ProjetosView } from "@/components/ProjetosView";
export const revalidate = 60;
export const metadata = { title: "Projects" };
export default function Page() { return <ProjetosView locale="en" />; }
