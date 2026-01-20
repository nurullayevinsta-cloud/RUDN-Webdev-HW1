import bottomBarStyles from "./BottomBar.module.css";

const BottomLinks = () => {
  const link1 = { text: "Согласие на обработку данных", url: "#" };
  const link2 = { text: "Служба поддержки", url: "#" };
  const link3 = { text: "Политика конфиденциальности", url: "#" };

  return (
    <div className={bottomBarStyles.linksContainer}>
      <a href={link1.url} className={bottomBarStyles.linkItem}>
        {link1.text}
      </a>
      <a href={link2.url} className={bottomBarStyles.linkItem}>
        {link2.text}
      </a>
      <a href={link3.url} className={bottomBarStyles.linkItem}>
        {link3.text}
      </a>
    </div>
  );
};

export default BottomLinks;
