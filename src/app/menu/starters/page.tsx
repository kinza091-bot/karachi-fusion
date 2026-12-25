import Link from "next/link";

const items = [
  { name: "Crispy Chicken Bites", price: "Rs 350", img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500" },
  { name: "Loaded Nachos", price: "Rs 450", img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500" },
  { name: "Mozzarella Sticks", price: "Rs 400", img: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=500" },
  { name: "Chicken Wings", price: "Rs 550", img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=500" },
];

export default function StartersPage() {
  return (
    <div className="min-h-screen bg-black text-white px-4 md:px-10 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Starters</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {items.map((item) => (
          <div key={item.name} className="bg-zinc-900 rounded-2xl overflow-hidden">
            <img src={item.img} alt={item.name} className="w-full h-40 object-cover" />
            <div className="p-5">
              <h2 className="font-bold">{item.name}</h2>
              <p className="text-orange-500 font-bold mt-1">{item.price}</p>
             <Link href="/contact" className="block text-center mt-3 bg-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold w-full">Order Now</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}