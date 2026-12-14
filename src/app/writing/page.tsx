import { WritingListView } from "@/components/WritingListView";
export const revalidate = 60;
export const metadata = { title: "Notas" };
export default function Page() { return <WritingListView locale="pt" />; }
