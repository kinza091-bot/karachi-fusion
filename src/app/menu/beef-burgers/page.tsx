import Link from "next/link";

const items = [
  { name: "Classic Beef Burger", price: "Rs 500", desc: "Juicy beef patty, cheese, lettuce", img: "https://50krecipes.com/wp-content/uploads/2026/01/u6982857984_Classic_Beef_Burgers_-sref_httpss.mj_.runxXeWHbmT_43dce4c8-df16-4973-bc2f-a9d2bd598df7_0.png" },
  { name: "Smash Beef Burger", price: "Rs 580", desc: "Smash beef, double cheese", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
  { name: "BBQ Beef Burger", price: "Rs 620", desc: "Smoky BBQ, beef patty", img: "https://d1ssu070pg2v9i.cloudfront.net/pex/simonhowie/2020/06/03135416/4.jpg" },
  { name: "Matka Dum Beef Burger", price: "Rs 650", desc: "Desi dum flavour, special", img: "https://www.desinom.com/wp-content/uploads/2026/10/media-generation-beef-burger-hero-0-b0fe4e3d-e905-41e9-993e-51e499bbdb35-800x840.webp" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Beef Burgers</h1>
      <p className="text-gray-400 mt-2 text-sm">Beef lovers ke liye!</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {items.map((item) => (
          <div key={item.name} className="bg-zinc-900 rounded-2xl overflow-hidden">
            <img src={item.img} alt={item.name} className="w-full h-44 object-cover" />
            <div className="p-5">
              <h2 className="font-bold">{item.name}</h2>
              <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
              <p className="text-orange-500 font-bold mt-2">{item.price}</p>
              <Link href="/contact" className="mt-3 block text-center bg-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold w-full">Order Now</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}