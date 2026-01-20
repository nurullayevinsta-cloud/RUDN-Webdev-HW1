import bottomBarStyles from "./BottomBar.module.css";
import BottomLinks from "./BottomLinks";
import BottomText from "./BottomText";

const BottomBar = () => {
  return (
    <footer className={bottomBarStyles.bottomBar}>
      <div className={bottomBarStyles.contentWrapper}>
        <BottomLinks />
        <BottomText />
      </div>
    </footer>
  );
};

export default BottomBar;
