import Link from "next/link";

const categories = [
  { name: "Starters", desc: "Crispy & Tasty Bites", link: "/menu/starters" },
  { name: "Chicken Burgers", desc: "Juicy & Crispy", link: "/menu/chicken-burgers" },
  { name: "Bawaal Burgers", desc: "Our Speciality!", link: "/menu/bawaal-burgers" },
  { name: "Rolls", desc: "Hot & Spicy Rolls", link: "/menu/rolls" },
  { name: "Fries", desc: "Crispy Golden Fries", link: "/menu/fries" },
  { name: "Beef Burgers", desc: "Premium Beef", link: "/menu/beef-burgers" },
  { name: "Sandwiches", desc: "Fresh & Loaded", link: "/menu/sandwiches" },
  { name: "Wraps", desc: "Soft & Saucy", link: "/menu/wraps" },
  { name: "Beverages", desc: "Ice Cold Drinks", link: "/menu/beverages" },
];

export default function Menu() {
  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", fontSize: "38px" }}>Our Menu</h1>
      <p style={{ textAlign: "center", color: "#aaa" }}>Click on a category, the menu will open!</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px", marginTop: "30px" }}>
        {categories.map((c) => (
          <Link key={c.name} href={c.link} style={{ textDecoration: "none", background: "#222", padding: "25px", borderRadius: "15px", color: "white" }}>
            <h2 style={{ margin: "0 0 5px 0", color: "#ff9900" }}>{c.name}</h2>
            <p style={{ margin: "0 0 10px 0", color: "#ccc" }}>{c.desc}</p>
            <p style={{ margin: 0, color: "#888", fontSize: "14px" }}>View Items →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}