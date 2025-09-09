import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GrungeBG from "@/components/GrungeBG";
import MusicToggle from "@/components/MusicToggle";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black relative">
      <GrungeBG />
      <Header />
      <section className="relative z-10 px-6 py-16 md:py-24 flex flex-col items-center">
        <h2 className="text-5xl md:text-6xl font-black font-blackletter text-white drop-shadow-glow mb-8 text-center">
          Faith in the Shadows
        </h2>
        <div className="bg-zinc-950/90 border border-zinc-800 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] max-w-4xl w-full p-6 md:p-10 grid md:grid-cols-2 gap-8">
          <img src="/product-shirt.png" alt="Saints & Shadows Tee" className="w-full rounded-xl object-cover" />
          <div className="flex flex-col">
            <h3 className="text-3xl font-blackletter text-white mb-3">Saints & Shadows Crucifix Tee</h3>
            <p className="text-zinc-400 mb-6">A grungy, dark, and divine streetwear piece reflecting faith in the shadows of modern culture.</p>
            <p className="text-2xl font-semibold mb-8">$60.00</p>
            <Link href="/buy" className="w-full">
              <button className="w-full py-3 rounded-xl bg-white text-black font-medium hover:opacity-90">Buy Now</button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
      <MusicToggle />
    </main>
  );
}
