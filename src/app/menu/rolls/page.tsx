import Link from "next/link";

const items = [
  { name: "Chicken Paratha Roll", price: "Rs 300", desc: "Desi paratha, chicken, chutney", img: "https://www.sugarspicenmore.com/wp-content/uploads/2023/05/Chicken-Paratha-Roll-5.jpg" },
  { name: "Malai Boti Roll", price: "Rs 380", desc: "Creamy malai boti, soft paratha", img: "https://thespicemess.com/wp-content/uploads/2021/07/Malai-Boti-Rolls-06-750x1024.jpg" },
  { name: "Zinger Roll", price: "Rs 420", desc: "Zinger strips, mayo, roll", img: "https://www.cravenbake.com/images/fastfood/Zinger-Roll-Pratha.jpg" },
  { name: "Beef Seekh Roll", price: "Rs 450", desc: "Seekh kabab, onion, raita", img: "https://img.menuwing.org/restaurants/cmr20tdrtd62f93e80ba05f78/products/product-c7b64d1f-fcb2-4a32-8fda-478761ed40cb.jpg" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Rolls</h1>
      <p className="text-gray-400 mt-2 text-sm">Garam garam rolls!</p>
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