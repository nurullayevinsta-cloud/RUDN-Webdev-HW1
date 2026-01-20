import { useState } from "react";
import productListStyles from "./ProductList.module.css";

const QuantitySelector = ({ unitPrice }: { unitPrice: number }) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    const newValue = count + 1;
    setCount(newValue);
  };

  const decrement = () => {
    if (count > 0) {
      const newValue = count - 1;
      setCount(newValue);
    }
  };

  const isZero = count === 0;

  if (isZero) {
    return (
      <button className={productListStyles.orderButton} onClick={increment}>
        Заказать
      </button>
    );
  }

  const calculatedTotal = count * unitPrice;

  return (
    <div className={productListStyles.quantityControl}>
      <button
        className={productListStyles.controlButton}
        onClick={decrement}
      >
        −
      </button>
      <span className={productListStyles.quantityValue}>{count}</span>
      <button
        className={productListStyles.controlButton}
        onClick={increment}
      >
        +
      </button>
      <span className={productListStyles.totalPrice}>
        {calculatedTotal} ₽
      </span>
    </div>
  );
};

export default QuantitySelector;
