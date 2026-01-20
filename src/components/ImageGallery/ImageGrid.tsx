import galleryStyles from "./ImageGallery.module.css";
import ImageCard from "./ImageCard";

const ImageGrid = (props: { imageList: Array<{ id: number; url: string; alt: string }> }) => {
  const imageArray = props.imageList;

  const renderImages = () => {
    return imageArray.map((imageItem) => {
      const transformedData = {
        id: imageItem.id,
        imageUrl: imageItem.url,
        imageAlt: imageItem.alt,
      };
      return <ImageCard key={imageItem.id} imageData={transformedData} />;
    });
  };

  return (
    <div className={galleryStyles.gridContainer}>
      {renderImages()}
    </div>
  );
};

export default ImageGrid;
