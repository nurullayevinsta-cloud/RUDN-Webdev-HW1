import topBarStyles from "./TopBar.module.css";

const LocationInfo = () => {
  const cityText = "г. Санкт Петербург,";
  const streetText = "ул. Куйбышева 31";

  return (
    <div className={topBarStyles.location}>
      <span className={topBarStyles.locationIcon}></span>
      <span>
        {cityText} <br />
        {streetText}
      </span>
    </div>
  );
};

export default LocationInfo;
