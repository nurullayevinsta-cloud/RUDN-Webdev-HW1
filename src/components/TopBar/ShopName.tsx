import topBarStyles from "./TopBar.module.css";

const ShopName = () => {
  const shopTitle = "Cладкий сундук";

  return <div className={topBarStyles.shopName}>{shopTitle}</div>;
};

export default ShopName;
