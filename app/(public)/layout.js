import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function PublicLayout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="">{children}</main>
    <Footer></Footer>
    </div>
  );
}