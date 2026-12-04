import { notFound } from "next/navigation";
import { DemoSwitcher } from "@/components/DemoSwitcher";
import { ProcessMarquee } from "@/components/ProcessMarquee";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { demoTabs, isDemoSlug } from "@/lib/demos";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return demoTabs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tab = demoTabs.find((item) => item.slug === slug);
  if (!tab) return {};
  return {
    title: `${tab.label}演示 · Nova Flow`,
    description: tab.lead,
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  if (!isDemoSlug(slug)) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <DemoSwitcher active={slug} />
        <ProcessMarquee />
      </main>
      <SiteFooter />
    </>
  );
}
