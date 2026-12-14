import { PostView, postMetadata, generatePostParams } from "@/components/PostView";
export const dynamicParams = false;
export const generateStaticParams = generatePostParams;
export const generateMetadata = ({ params }: { params: { slug: string } }) => postMetadata(params.slug, "en");
export default function Page({ params }: { params: { slug: string } }) {
  return <PostView slug={params.slug} locale="en" />;
}
