import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export default function MainLayout() {
  return (
    <>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex flex-col flex-1">
          <Navbar />

          {/* Page Content */}
          <main className="flex-1 p-6 bg-slate-50">
            <Outlet />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </>
  );
}
