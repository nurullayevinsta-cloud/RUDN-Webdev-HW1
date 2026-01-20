import galleryStyles from "./ImageGallery.module.css";

const ImageCard = ({ imageData }: {
  imageData: {
    id: number;
    imageUrl: string;
    imageAlt: string;
  };
}) => {
  return (
    <div className={galleryStyles.imageWrapper}>
      <img src={imageData.imageUrl} alt={imageData.imageAlt} />
    </div>
  );
};

export default ImageCard;
