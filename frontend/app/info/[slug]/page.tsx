import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { footerPage } from "@/lib/footerLinks";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = footerPage((await params).slug);
  return { title: page ? `${page.title} · Airbnb` : "Airbnb" };
}

export default async function InfoPage({ params }: PageProps) {
  const page = footerPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <Header compact />
      <main className="simple-page info-page">
        <p className="info-kicker">{page.group}</p>
        <h1>{page.title}</h1>
        <p>{page.body}</p>
      </main>
      <Footer />
    </>
  );
}
