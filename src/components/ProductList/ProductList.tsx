import ProductTable from "./ProductTable";
import productListStyles from "./ProductList.module.css";

const ProductList = () => {
  const heading = "Для любых событий и дорогих вам людей";

  return (
    <div className="product-list-wrapper">
      <section className={productListStyles.productSection}>
        <h2 className={productListStyles.sectionTitle}>{heading}</h2>
        <ProductTable />
      </section>
    </div>
  );
};

export default ProductList;
