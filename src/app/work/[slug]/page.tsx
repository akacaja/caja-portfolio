import { CaseStudyView, caseStudyMetadata, generateCaseStudyParams } from "@/components/CaseStudyView";
export const dynamicParams = false;
export const generateStaticParams = generateCaseStudyParams;
export const generateMetadata = ({ params }: { params: { slug: string } }) => caseStudyMetadata(params.slug, "pt");
export default function Page({ params }: { params: { slug: string } }) {
  return <CaseStudyView slug={params.slug} locale="pt" />;
}
