"use client";
import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [name, setName] = useState("");
  const [num, setNum] = useState("");
  const [msg, setMsg] = useState("");

  const text = `Assalam-o-Alaikum! Mera naam ${name} hai. Mera number ${num} hai. Mujhe order karna hai: ${msg}`;
  const waLink = `https://wa.me/923361348194?text=${encodeURIComponent(text)}`;

  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <Link href="/" className="text-orange-500 text-sm">← Back to Home</Link>
      <h1 className="text-3xl md:text-5xl font-black mt-4">Contact Us</h1>
      <p className="text-gray-400 mt-2 text-sm">Order karo ya sawal poocho!</p>

      <div className="grid md:grid-cols-2 gap-4 mt-8 max-w-5xl mx-auto">
        <div className="bg-zinc-900 rounded-2xl p-6">
          <h2 className="font-bold text-xl">Karachi Fusion</h2>
          <p className="text-gray-400 text-sm mt-3">📍 Main Hassan Square, Karachi</p>
          <p className="text-gray-400 text-sm mt-1">📞 0336-1348194</p>
          <p className="text-gray-400 text-sm mt-1">🕐 12 PM - 2 AM Everyday Open</p>
          <p className="text-gray-400 text-sm mt-1">✉️ karachifusion@gmail.com</p>
          <a href="https://wa.me/923361348194" target="_blank" className="inline-block mt-5 bg-green-500 text-black px-5 py-2 rounded-full text-sm font-bold">WhatsApp Pe Order Karo</a>
          <div className="bg-zinc-800 rounded-xl p-4 mt-6">
            <p className="font-bold text-sm">Google Map:</p>
            <p className="text-gray-400 text-xs mt-1">Main Hassan Square, Karachi</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Hassan+Square+Karachi" target="_blank" className="text-orange-500 text-sm font-bold underline">Map Pe Dekho →</a>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-2xl p-6">
          <h2 className="font-bold text-xl">Message</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Your Naam" className="w-full mt-4 bg-zinc-800 rounded-xl px-4 py-3 text-sm outline-none" />
          <input value={num} onChange={(e) => setNum(e.target.value)} placeholder="Enter Number" className="w-full mt-3 bg-zinc-800 rounded-xl px-4 py-3 text-sm outline-none" />
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="What would you order?" className="w-full mt-3 bg-zinc-800 rounded-xl px-4 py-3 text-sm outline-none h-24" />
          <a href={waLink} target="_blank" className="block text-center w-full mt-4 bg-orange-500 text-black py-3 rounded-full font-bold text-sm">Send Message</a>
          <p className="text-gray-400 text-xs text-center mt-2">Dabate hi WhatsApp khulega, wahan Send dabana hai!</p>
        </div>
      </div>
    </div>
  );
}