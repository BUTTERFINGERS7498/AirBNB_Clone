import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header compact />
      <main className="simple-page">
        <h1>Page not found</h1>
        <p className="muted">That stay or route doesn&apos;t exist.</p>
        <Link href="/" className="primary-btn" style={{ width: "auto", display: "inline-block", marginTop: 16 }}>
          Back home
        </Link>
      </main>
      <Footer />
    </>
  );
}
