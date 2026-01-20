import TopBar from "./components/TopBar/TopBar";
import ProductList from "./components/ProductList/ProductList";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import BottomBar from "./components/BottomBar/BottomBar";
import "./App.css";

const App = () => {
  return (
    <>
      <TopBar />
      <ProductList />
      <ImageGallery />
      <BottomBar />
    </>
  );
};

export default App;
