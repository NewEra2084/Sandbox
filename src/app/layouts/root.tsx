import { Outlet } from "react-router";
import { Footer } from "../../modules/Footer";
import { Header } from "../../modules/Header";

export function Root() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen px-24 py-12">
        <div className="bg-gray-400 flex-1 rounded-lg p-4 flex flex-col">
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
