import topBarStyles from "./TopBar.module.css";

const PhoneInfo = () => {
  const phoneNumber = "8 (812) 844-95-49";
  const phoneLink = "tel:88128449549";
  const scheduleText = "Ежедневно с 9:00 до 20:00";

  return (
    <div className={topBarStyles.phoneSection}>
      <a href={phoneLink} className={topBarStyles.phoneNumber}>
        {phoneNumber}
      </a>
      <span className={topBarStyles.workHours}>
        {scheduleText}
      </span>
    </div>
  );
};

export default PhoneInfo;
