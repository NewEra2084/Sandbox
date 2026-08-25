import { Outlet } from "react-router";
import { Footer } from "../../modules/Footer";
import { Header } from "../../modules/Header";

export function Days() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-10 min-h-screen px-24 py-12">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
