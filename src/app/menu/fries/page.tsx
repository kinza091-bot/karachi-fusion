import Link from "next/link";

const items = [
  { name: "Classic Fries", price: "Rs 250", desc: "Crispy golden fries, salt", img: "https://b.zmtcdn.com/data/dish_photos/cdc/3c0aecb6ef3ff66245538141f1e7ccdc.jpeg" },
  { name: "Loaded Fries", price: "Rs 450", desc: "Cheese, chicken, jalapeno on top", img: "https://www.flaminchilliesbrighouse.co.uk/_next/image?url=%2Fmenu%2Fphotography%2Fspicy-chicken-loaded-fries.webp&w=1080&q=75" },
  { name: "Masala Fries", price: "Rs 320", desc: "Desi masala, chutney", img: "https://b.zmtcdn.com/data/dish_photos/665/c503e2932e59059b2b3197edfc784665.png?output-format=webp" },
  { name: "Cheesy Blast Fries", price: "Rs 480", desc: "Extra cheese, spicy mayo", img: "https://d1w7312wesee68.cloudfront.net/BaphAFSjdAwvpIlGa9f5whCpey9J08353H5gen6Kyhk/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-315307000000000000/menu/items/1/item-1600000002787428751_1780871178.jpg" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Fries</h1>
      <p className="text-gray-400 mt-2 text-sm">Crispy, cheesy, mazedar!</p>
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