import { Hero, About, Vision, Status, Footer } from "./components";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <About />
        <Vision />
        <Status />
      </main>
      <Footer />
    </>
  );
}
