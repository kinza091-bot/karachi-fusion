import Link from "next/link";

const items = [
  { name: "Chicken Wrap", price: "Rs 400", desc: "Grilled chicken, veggies, mayo", img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500" },
  { name: "Zinger Wrap", price: "Rs 450", desc: "Zinger strips, cheese, wrap", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500" },
  { name: "Malai Boti Wrap", price: "Rs 480", desc: "Creamy boti, soft wrap", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500" },
  { name: "BBQ Wrap", price: "Rs 460", desc: "BBQ chicken, smoky sauce", img: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=500" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Wraps</h1>
      <p className="text-gray-400 mt-2 text-sm">Soft, tasty, full swad!</p>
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