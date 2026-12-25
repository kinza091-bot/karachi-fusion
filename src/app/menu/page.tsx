import Link from "next/link";

const categories = [
  { name: "Starters", link: "/menu/starters", price: "Rs 250 se" },
  { name: "Chicken Burgers", link: "/menu/chicken-burgers", price: "Rs 350 se" },
  { name: "Bawaal Burgers", link: "/menu/bawaal-burgers", price: "Rs 450 se" },
  { name: "Rolls", link: "/menu/rolls", price: "Rs 300 se" },
  { name: "Fries", link: "/menu/fries", price: "Rs 250 se" },
  { name: "Beef Burgers", link: "/menu/beef-burgers", price: "Rs 500 se" },
  { name: "Sandwiches", link: "/menu/sandwiches", price: "Rs 350 se" },
  { name: "Wraps", link: "/menu/wraps", price: "Rs 400 se" },
  { name: "Beverages", link: "/menu/beverages", price: "Rs 150 se" },
];

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-black text-white px-4 md:px-10 py-10">
      <h1 className="text-3xl md:text-5xl font-black text-center">Our Menu</h1>
      <p className="text-center text-gray-400 mt-2 text-sm md:text-base">Category select karo, uska alag page khulega!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {categories.map((cat) => (
          <Link key={cat.name} href={cat.link} className="bg-zinc-900 p-6 rounded-2xl">
            <h2 className="text-xl font-bold">{cat.name}</h2>
            <p className="text-orange-500 mt-2">{cat.price}</p>
            <p className="text-sm text-gray-400 mt-1">View Items →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}