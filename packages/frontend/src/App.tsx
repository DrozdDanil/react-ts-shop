import { ProductCard } from "./components/ProductCard";
import { Header } from "./components/Header/Header"
import { Audience, Size } from "./types/product";

// temp data for tests
const MOCK_PRODUCTS = [
  { id: 1, title: "Кроссовки Nike Air", price: 150, image: "https://sportoriginal.by/upload/resize_cache/iblock/89d/355_99999_1/udnwq3tyvjbht0iofb24maiug2o0dph0.webp", audience: Audience.Men, size: Size.L, article: "pop32", description: "первый товар"},
  { id: 1, title: "Кроссовки Nike Air", price: 150, image: "https://sportoriginal.by/upload/resize_cache/iblock/89d/355_99999_1/udnwq3tyvjbht0iofb24maiug2o0dph0.webp", audience: Audience.Men, size: Size.XS, article: "pop22", description: "второй товар" },
  { id: 1, title: "Кроссовки Nike Air", price: 150, image: "https://sportoriginal.by/upload/resize_cache/iblock/89d/355_99999_1/udnwq3tyvjbht0iofb24maiug2o0dph0.webp", audience: Audience.Women, size: Size.M, article: "pop32", description: "третий товар" },
  { id: 1, title: "Кроссовки Nike Air", price: 150, image: "https://sportoriginal.by/upload/resize_cache/iblock/89d/355_99999_1/udnwq3tyvjbht0iofb24maiug2o0dph0.webp", audience: Audience.Women, size: Size.M, article: "pop32", description: "четвертый товар" },
  { id: 1, title: "Кроссовки Nike Air", price: 150, image: "https://sportoriginal.by/upload/resize_cache/iblock/89d/355_99999_1/udnwq3tyvjbht0iofb24maiug2o0dph0.webp", audience : Audience.Women, size: Size.M, article: "pop32", description: "пятый товар"},
];

function App() {
  return (
    <div className="min-h-screen">
      <Header></Header>

      <main className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl text-blue-600 text-center font-bold mb-6">Каталог товаров</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              image={product.image}
              sex={product.audience}
              size={product.size}
              article={product.article}
              description={product.description}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
