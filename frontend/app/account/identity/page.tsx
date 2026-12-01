import Footer from "@/components/Footer";
import Header from "@/components/Header";
import IdentityClient from "@/components/IdentityClient";

export default function IdentityPage() {
  return (
    <>
      <Header compact />
      <main className="simple-page">
        <IdentityClient />
      </main>
      <Footer />
    </>
  );
}
