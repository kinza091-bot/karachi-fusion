import Link from "next/link";

const items = [
  { name: "Mint Margarita", price: "Rs 250", desc: "Thandi, fresh mint", img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500" },
  { name: "Mango Shake", price: "Rs 300", desc: "Fresh mango, creamy", img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
  { name: "Cold Coffee", price: "Rs 320", desc: "Iced coffee, chocolate", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500" },
  { name: "Kulfi Shake", price: "Rs 350", desc: "Desi kulfi, shake fusion", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
  { name: "Soft Drink", price: "Rs 150", desc: "Coke, Sprite, Fanta", img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Beverages</h1>
      <p className="text-gray-400 mt-2 text-sm">Thanda ho jaye!</p>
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