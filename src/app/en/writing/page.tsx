import { WritingListView } from "@/components/WritingListView";
export const revalidate = 60;
export const metadata = { title: "Writing" };
export default function Page() { return <WritingListView locale="en" />; }
