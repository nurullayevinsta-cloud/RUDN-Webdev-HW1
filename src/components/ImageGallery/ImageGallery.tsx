import GalleryTitle from "./GalleryTitle";
import ImageGrid from "./ImageGrid";
import galleryStyles from "./ImageGallery.module.css";
import galleryMain from "../../assets/img/gallery-main.png";
import gallery01 from "../../assets/img/gallery-01.png";
import gallery02 from "../../assets/img/gallery-02.png";
import gallery03 from "../../assets/img/gallery-03.png";
import gallery04 from "../../assets/img/gallery-04.png";
import gallery05 from "../../assets/img/gallery-05.png";
import gallery06 from "../../assets/img/gallery-06.png";
import gallery07 from "../../assets/img/gallery-07.png";
import gallery08 from "../../assets/img/gallery-08.png";

const ImageGallery = () => {
  const allImages = [
    { id: 1, url: galleryMain, alt: "Фото заказа" },
    { id: 2, url: gallery01, alt: "Фото заказа" },
    { id: 3, url: gallery02, alt: "Фото заказа" },
    { id: 4, url: gallery03, alt: "Фото заказа" },
    { id: 5, url: gallery04, alt: "Фото заказа" },
    { id: 6, url: gallery05, alt: "Фото заказа" },
    { id: 7, url: gallery06, alt: "Фото заказа" },
    { id: 8, url: gallery07, alt: "Фото заказа" },
    { id: 9, url: gallery08, alt: "Фото заказа" },
  ];

  return (
    <div className={galleryStyles.galleryContainer}>
      <GalleryTitle />
      <ImageGrid imageList={allImages} />
    </div>
  );
};

export default ImageGallery;
