import Link from "next/link";

const cats = [
  { name: "Starters", href: "/menu", img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800", tag: "Crispy" },
  { name: "Chicken Burgers", href: "/menu", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", tag: "Best Seller" },
  { name: "Bawaal Burgers", href: "/menu", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500", tag: "Spicy" },
  { name: "Rolls", href: "/menu", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500", tag: "Desi" },
  { name: "Fries", href: "/menu", img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500", tag: "Cheesy" },
  { name: "Beef Burgers", href: "/menu", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500", tag: "Juicy" },
  { name: "Sandwiches", href: "/menu", img: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500", tag: "Light" },
  { name: "Wraps", href: "/menu", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500", tag: "Soft" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative text-center px-4 py-20">
          <p className="text-orange-400 font-bold text-sm tracking-widest">🔥 KARACHI FUSION 🔥</p>
          <h1 className="text-4xl md:text-6xl font-black mt-3 leading-tight">Karachi Fusion<br /><span className="text-orange-500"></span></h1>
          <p className="text-gray-300 mt-3 text-sm md:text-base">Burgers, wraps, Rolls, Fries And More foods!</p>
          <div className="flex gap-3 justify-center mt-6">
            <Link href="/menu" className="bg-orange-500 text-black px-6 py-3 rounded-full text-sm font-bold">View Full Menu →</Link>
            <Link href="/contact" className="bg-white text-black px-6 py-3 rounded-full text-sm font-bold">Order Now</Link>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-black">What To Eat? 😋</h2>
        <p className="text-gray-400 text-sm mt-1">Click on a category, the menu will open!</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {cats.map((c) => (
            <Link key={c.name} href={c.href} className="bg-zinc-900 rounded-2xl overflow-hidden block hover:scale-105 transition">
              <div className="relative">
                <img src={c.img} alt={c.name} className="w-full h-32 object-cover" />
                <span className="absolute top-2 left-2 bg-orange-500 text-black text-[10px] font-bold px-2 py-1 rounded-full">{c.tag}</span>
              </div>
              <div className="p-3 flex justify-between items-center">
                <p className="font-bold text-sm">{c.name}</p>
                <span className="text-orange-500">→</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 mt-10 text-center">
          <h3 className="text-2xl font-black text-black">Taste That Hits Different!</h3>
          <p className="text-black/80 text-sm mt-1">Karachi's favorite flavour, in one place!</p>
          <Link href="/menu" className="inline-block mt-4 bg-black text-white px-6 py-2 rounded-full text-sm font-bold">Explore Menu</Link>
        </div>
      </div>
    </div>
  );
}