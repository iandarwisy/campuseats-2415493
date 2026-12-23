import { Suspense } from "react";
import { Outlet } from "react-router";
import Header from "../components/Header.jsx";
import OfflineBanner from "../components/OfflineBanner.jsx";
import Footer from "../components/Footer.jsx";
import ReloadPrompt from "../components/ReloadPrompt.jsx";
import { Loading } from "../components/Status.jsx";

function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ReloadPrompt />
    </>
  );
}

export default Layout;
