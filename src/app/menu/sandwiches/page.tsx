import Link from "next/link";

const items = [
  { name: "Club Sandwich", price: "Rs 350", desc: "Chicken, egg, mayo, triple layer", img: "https://assets.trakop.com/vendor/162525068760df5b7f17082" },
  { name: "Grilled Chicken Sandwich", price: "Rs 420", desc: "Grilled chicken, cheese", img: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500" },
  { name: "Cheese Blast Sandwich", price: "Rs 380", desc: "Extra cheese, crispy bread", img: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/cheese_burst_sandwich.webp" },
  { name: "Desi Chutney Sandwich", price: "Rs 320", desc: "Green chutney, chicken, desi swad", img: "https://www.funfoodfrolic.com/wp-content/uploads/2021/08/Chutney-Sandwichh-2.jpg" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Sandwiches</h1>
      <p className="text-gray-400 mt-2 text-sm">Light aur tasty!</p>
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