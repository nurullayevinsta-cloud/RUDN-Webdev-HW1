import bottomBarStyles from "./BottomBar.module.css";

const BottomText = () => {
  const copyrightInfo = "© nazvaniesaita.ru, 2054 | Название компании или ИП ОГРН 000000000000";

  return (
    <div className={bottomBarStyles.copyrightText}>
      {copyrightInfo}
    </div>
  );
};

export default BottomText;
