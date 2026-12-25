import Link from "next/link";

const items = [
  { name: "Bawaal Blast Burger", price: "Rs 550", desc: "Double patty, double cheese, spicy sauce", img: "https://cdn.myportfolio.com/069f910c-1dd6-463b-bcb7-e0f615271eef/1103b7c1-c497-4910-a52d-9ceed7dabd32_rw_1920.jpg?h=c5f225bd72b2ad8c34f5d871f5d4e2cd" },
  { name: "Toffee Burger", price: "Rs 500", desc: "Sweet & spicy fusion, Karachi special", img: "https://www.frugalmomeh.com/wp-content/uploads/2022/07/Sweet-And-Spicy-Bacon-Burger-11.jpg" },
  { name: "Karachi Smash Burger", price: "Rs 580", desc: "Smash patty, jalapeno, cheese blast", img: "https://a.mktgcdn.com/p/6bH7MrVEA1UpuvWmZG_5EDjC2flP38vDTGQNyeGaC6Y/2000x1331.jpg" },
  { name: "Fire Bawaal Burger", price: "Rs 600", desc: "Extra hot, for spicy lovers", img: "https://images.deliveryhero.io/image/talabat/MenuItems/Spicy_Burger__1638551025027361137.jpg" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Bawaal Burgers</h1>
      <p className="text-gray-400 mt-2 text-sm">Bawaal macha do!</p>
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