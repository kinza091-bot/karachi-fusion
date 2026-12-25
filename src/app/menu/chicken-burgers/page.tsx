import Link from "next/link";

const items = [
   { name: "Zinger Burger", price: "Rs 550", desc: "Crispy fried zinger fillet, mayo, lettuce", img: "https://images.ctfassets.net/0p42pznmbeec/omYKvoXI7HuOgqyKpmqDF/2eaaff0e48602ef99a7c1accc55368a3/Zinger_Burger_1200x900.jpg" },
   { name: "Crispy Chicken Burger", price: "Rs 480", desc: "Golden crispy fillet, crunchy", img: "https://images.deliveryhero.io/image/global-menu-service/TB_QA/vendor/776559/product/2284999599/67b33810-2d0e-4a67-9403-fe1a75737e3f.jpg" },
  { name: "Grilled Chicken Burger", price: "Rs 520", desc: "Grilled chicken fillet, cheese, no fry", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500" },
  { name: "Double Zinger Burger", price: "Rs 750", desc: "Double crispy zinger, double cheese", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500" },
  { name: "Spicy Chicken Burger", price: "Rs 580", desc: "Spicy sauce, jalapeno, crispy chicken", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
  { name: "Chicken Cheese Blast", price: "Rs 620", desc: "Extra cheese, crispy chicken fillet", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500" },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/menu" className="text-orange-500 text-sm">← Back to Menu</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Chicken Burgers</h1>
      <p className="text-gray-400 mt-2 text-sm">Karachi ka sab se crispy chicken!</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {items.map((item) => (
          <div key={item.name} className="bg-zinc-900 rounded-2xl overflow-hidden">
            <img src={item.img} alt={item.name} className="w-full h-44 object-cover" />
            <div className="p-5">
              <h2 className="font-bold">{item.name}</h2>
              <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
              <p className="text-orange-500 font-bold mt-2">{item.price}</p>
              <Link href="/contact" className="block text-center mt-3 bg-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold w-full">Order Now</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}