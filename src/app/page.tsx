export default function HomePage() {
  const products = [
    { name: "Floral Summer Dress", price: "Rs. 3,200", img: "/dress1.jpg" },
    { name: "Elegant Evening Gown", price: "Rs. 7,500", img: "/dress2.jpg" },
    { name: "Casual Denim Jacket", price: "Rs. 4,000", img: "/dress3.jpg" },
    { name: "Traditional Embroidered Suit", price: "Rs. 5,800", img: "/dress4.jpg" },
    { name: "Western Party Outfit", price: "Rs. 6,200", img: "/dress5.jpg" },
    { name: "Classic Black Saree", price: "Rs. 8,000", img: "/dress6.jpg" },
  ];

  const categories = [
    "Formal Wear",
    "Casual Wear",
    "Party Dresses",
    "Traditional Collection",
    "Western Trendy Outfits",
    "Kids Fashion",
    "Accessories & Jewelry",
  ];

  return (
    <>
      {/* 🏠 Home */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-4xl font-bold mb-8 text-yellow-200">Our Latest Collection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, i) => (
            <div key={i} className="bg-white text-blue-900 p-4 rounded-xl shadow-lg hover:scale-105 transition-transform">
              <img src={item.img} alt={item.name} className="w-full h-64 object-cover rounded-lg" />
              <h3 className="text-xl font-semibold mt-3">{item.name}</h3>
              <p className="text-gray-700 mb-4">{item.price}</p>
              <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition">Shop Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* 📖 About */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-blue-700/80">
        <h2 className="text-3xl font-bold text-yellow-200 mb-4">About Elegance Boutique</h2>
        <p className="max-w-3xl text-lg leading-relaxed text-white mb-10">
          Welcome to <strong>Elegance Boutique</strong> — your one-stop shop for chic and stylish outfits.
          We bring you quality fabrics, latest trends, and handcrafted designs that define your style.
        </p>

        <h3 className="text-2xl font-semibold text-yellow-100 mb-4">Our Collections</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-blue-900">
          {categories.map((cat, i) => (
            <div key={i} className="bg-white p-4 rounded-lg shadow-md hover:scale-105 transition-transform">
              <p className="font-semibold">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 📞 Contact */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-blue-500/80">
        <h2 className="text-3xl font-bold text-yellow-200 mb-4">Get in Touch</h2>
        <p className="text-lg mb-6 text-white">We’d love to style you! Reach us at:</p>
        <div className="space-y-2 text-white">
          <p>📞 Phone: +92 300 9876543</p>
          <p>📧 Email: info@eleganceboutique.pk</p>
          <p>📍 Address: Mall Road, Lahore, Pakistan</p>
        </div>
      </section>
    </>
  );
}
