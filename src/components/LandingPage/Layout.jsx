import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Divider from "./Divider";

export default function Layout() {
  return (
    <div className="min-h-screen bg-black font-sans antialiased">
      <Navbar />
      <main className="pt-20">
        <Outlet />
      </main>
      <Divider />
      <Footer />
    </div>
  );
}