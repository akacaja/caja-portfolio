import { ProjetosView } from "@/components/ProjetosView";
export const revalidate = 60;
export const metadata = { title: "Projetos" };
export default function Page() { return <ProjetosView locale="pt" />; }
