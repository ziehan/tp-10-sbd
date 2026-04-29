"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const response = {
    results: [
      {
        id: 1,
        title: "sunt aut facere repellat provident occaecati",
        body: "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam",
        image: "https://picsum.photos/500",
      },
      {
        id: 2,
        title: "qui est esse",
        body: "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat",
        image: "https://picsum.photos/500",
      },
      {
        id: 3,
        title: "ea molestias quasi exercitationem",
        body: "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem",
        image: "https://picsum.photos/500",
      },
    ],
  };

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert("Angka habis dibagi 10!");
    }
  }, [count]);

  return (
    <div className="bg-purple-500 min-h-screen">

      <nav className="flex justify-between items-center bg-red-600 text-white px-6 py-4 shadow-md">
        <h1 className="text-lg font-semibold">Naziehan Labieb</h1>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Profile</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </nav>

      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Card Section</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {response.results.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt="gambar"
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center text-center py-10">
        <h2 className="text-2xl font-bold mb-4">Counter Demo</h2>

        <div className="text-3xl font-semibold mb-6">{count}</div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => setCount(count - 1)}
            className="bg-blue-300 hover:bg-blue-400 text-black w-10 h-10 rounded-md flex items-center justify-center"
          >
            -
          </button>

          <button
            onClick={() => setCount(0)}
            className="bg-blue-300 hover:bg-blue-400 text-black px-4 py-2 rounded-md"
          >
            Reset
          </button>

          <button
            onClick={() => setCount(count + 1)}
            className="bg-blue-300 hover:bg-blue-400 text-black w-10 h-10 rounded-md flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>

    </div>
  );
}