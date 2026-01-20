import productListStyles from "./ProductList.module.css";
import ProductItem from "./ProductItem";
import {
  productImage1,
  productImage2,
  productImage3,
  productImage4,
  productImage5,
  productImage6,
  productImage7,
  productImage8,
  productImage9,
} from "./productImages";

const ProductTable = () => {
  const productList = [
    {
      id: "cream-castle",
      image: productImage1,
      name: "Кремовый замок",
      desc: "Нежный крем любого цвета на выбор, ванильная основа",
    },
    {
      id: "raspberry-paradise",
      image: productImage2,
      name: "Малиновый рай",
      desc: "Воздушный крем, темная основа и ягода малины",
    },
    {
      id: "fireworks",
      image: productImage3,
      name: "Фейерверк",
      desc: "Разноцветный крем, с бисквитной основой",
    },
    {
      id: "madness-cape",
      image: productImage4,
      name: "Мыс безумия",
      desc: "Разноцветная основа, стружка и нежный крем",
    },
    {
      id: "chocolate-world",
      image: productImage5,
      name: "Шоколадный мир",
      desc: "Ореховая стружка, нежный крем и шоколадная основа",
    },
    {
      id: "dragon-tears",
      image: productImage6,
      name: "Слезы дракона",
      desc: "Нежный крем любого цвета на выбор, вафельная основа",
    },
    {
      id: "summer-fantasy",
      image: productImage7,
      name: "Летняя фантазия",
      desc: "Украшения в форме сердец, для любимого человека",
    },
    {
      id: "cloudy-tale",
      image: productImage8,
      name: "Облачная сказка",
      desc: "Светлая основа, нежный крем со стружкой сверху",
    },
    {
      id: "dark-knight",
      image: productImage9,
      name: "Темный рыцарь",
      desc: "Темная основа, нежный крем и вкусные шарики",
    },
  ];

  return (
    <div className={productListStyles.productGrid}>
      {productList.map((product) => (
        <ProductItem
          key={product.id}
          imagePath={product.image}
          productName={product.name}
          description={product.desc}
        />
      ))}
    </div>
  );
};

export default ProductTable;
