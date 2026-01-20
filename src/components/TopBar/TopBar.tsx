import ShopName from "./ShopName";
import LocationInfo from "./LocationInfo";
import PhoneInfo from "./PhoneInfo";
import topBarStyles from "./TopBar.module.css";

const TopBar = () => {
  return (
    <header className={topBarStyles.topBar}>
      <div className={topBarStyles.wrapper}>
        <ShopName />
        <div className={topBarStyles.rightSection}>
          <LocationInfo />
          <PhoneInfo />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
