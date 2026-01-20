import galleryStyles from "./ImageGallery.module.css";

const GalleryTitle = () => {
  const mainHeading = "Более 3.000 заказов за два года";
  const subHeading = "Посмотрите реальные фотографии заказов из нашего Instagram";

  return (
    <div className={galleryStyles.titleSection}>
      <h2 className={galleryStyles.mainTitle}>{mainHeading}</h2>
      <p className={galleryStyles.subTitle}>{subHeading}</p>
    </div>
  );
};

export default GalleryTitle;
