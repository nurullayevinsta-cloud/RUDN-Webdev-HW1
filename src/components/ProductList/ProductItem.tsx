import productListStyles from "./ProductList.module.css";
import QuantitySelector from "./QuantitySelector";

const ProductItem = ({ imagePath, productName, description }: {
  imagePath: string;
  productName: string;
  description: string;
}) => {
  const productPrice = 150;
  const priceDisplay = productPrice + " ₽/шт.";

  return (
    <article className={productListStyles.productCard}>
      <figure className={productListStyles.imageContainer}>
        <img src={imagePath} alt={productName} />
      </figure>
      <div className={productListStyles.cardContent}>
        <h3 className={productListStyles.productName}>{productName}</h3>
        <p className={productListStyles.productDescription}>{description}</p>
        <footer className={productListStyles.cardFooter}>
          <span className={productListStyles.price}>{priceDisplay}</span>
          <QuantitySelector unitPrice={productPrice} />
        </footer>
      </div>
    </article>
  );
};

export default ProductItem;
