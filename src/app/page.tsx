import Image from "next/image";
import Link from "next/link";

const products = [
  { id: 1, name: "Classic Shirt", price: "₨1,999", img: "/p1.jpg" },
  { id: 2, name: "Denim Jeans", price: "₨2,499", img: "/p2.jpg" },
  { id: 3, name: "Summer Dress", price: "₨2,199", img: "/p3.webp" },
];

const HomePage = () => {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative rounded-lg overflow-hidden shadow">
        <div className="relative h-64 md:h-96">
          <Image
            src="/images/hero.jpg"
            alt="Garments hero"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black/30 flex items-center">
          <div className="max-w-4xl mx-auto px-6 text-white">
            <h1 className="text-3xl md:text-5xl font-extrabold">Quality Garments, Everyday Prices</h1>
            <p className="mt-2 md:mt-4 text-sm md:text-lg">Discover curated shirts, jeans and dresses — crafted for comfort & style.</p>
            <div className="mt-4">
              <Link href="#products" className="inline-block bg-indigo-600 px-4 py-2 rounded text-white hover:bg-indigo-500">
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="space-y-4">
        <h2 className="text-2xl font-semibold">Popular Picks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="relative h-56">
                <Image src={p.img} alt={p.name} fill style={{ objectFit: "cover" }} />
              </div>
              <div className="p-4">
                <h3 className="font-medium">{p.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{p.price}</p>
                <div className="mt-3 flex items-center justify-between">
                  <button className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-500">Buy</button>
                  <button className="text-sm text-indigo-600 hover:underline">Details</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Small info */}
      <section className="bg-white rounded-lg p-6 shadow">
        <h3 className="text-lg font-semibold">Why choose GarmentsHub?</h3>
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          <li>✅ High quality fabrics</li>
          <li>🚚 Fast local delivery</li>
          <li>🔄 Easy returns</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
