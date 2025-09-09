import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";
import { handleAddToCart } from "./helperCart";
import "../css/productDetailPage.css"; // new CSS file

const ProductDetail = () => {
  const [detail, setDetail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  const params = useParams();

  const fetchData = async () => {
    const id = params.id;
    try {
      const response = await fetch(`http://localhost:5000/products/detail/${id}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      setDetail(data?.message?.datas?.product_detail);
      setRelatedProducts(data?.message?.datas?.relatedProducts
      );
    } catch (error) {
      console.error("Error fetching product:", error.message);
    }
  };


  useEffect(() => {
    fetchData();
  }, [params.id]);

  if (!detail) return <p>Loading...</p>;

  return (
    <div className="product-detail-page">
      <Header />

      <div className="product-detail-container">
        {/* Left Thumbnails */}
        <div className="product-thumbnails">
          {detail?.productImg?.map((img, idx) => (
            <img
              key={idx}
              src={`http://localhost:5000/images/${img}`}
              alt={`${detail.productName} ${idx}`}
              onClick={() => setImgIndex(idx)}
            />
          ))}
        </div>

        {/* Main Product Image */}
        <div className="product-main-img">
          <img
            src={`http://localhost:5000/images/${detail.productImg[imgIndex]}`}
            alt={detail.productName}
          />
        </div>

        {/* Right Info Section */}
        <div className="product-detail-info">
          <h2>{detail.productName}</h2>
          <p className="product-category">{detail.productCategory}</p>
          <p className="price">MRP : ₹{detail.productPrice}</p>
          <small>Inclusive of all taxes</small>

          {/* Sizes */}
          {detail.sizes && detail.sizes.length > 0 && (
            <div className="size-options">
              <p>Select Size</p>
              <div className="sizes-grid">
                {detail?.sizes?.map((size, idx) => (
                  <button
                    key={idx}
                    className="size-btn"
                    disabled={size.stock === 0}
                  >
                    {size?.size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          <button
            className="button-Addcart"
            onClick={() => handleAddToCart(detail._id)}
          >
            Add to Bag
          </button>
          <button
            className="favourite-btn"
            onClick={() => console.log("Add to wishlist", detail)}
          >
            <i className="fa-regular fa-heart"></i> Favourite
          </button>

          {/* Description */}
          <div className="description">
            <p>{detail.productDescription}</p>
            <ul>
              <li>Colour Shown: {  detail?.colors.map((col,idx)=>{
                <li key={idx}>{col?.name}</li>
              }) ||"White/Black"}</li>
              <li>Style: {detail.sku || "12345-ABC"}</li>
              <li>Country/Region of Origin: India</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Similar Products */}
    <div className="section-box">
  <h1>You Might Also Like</h1>

  {/* Left Arrow */}
  <button
    className="carousel-btn left"
    onClick={() => {
      document.getElementById("relatedCarousel").scrollBy({ left: -320, behavior: "smooth" });
    }}
  >
    &#10094;
  </button>

  {/* Right Arrow */}
  <button
    className="carousel-btn right"
    onClick={() => {
      document.getElementById("relatedCarousel").scrollBy({ left: 320, behavior: "smooth" });
    }}
  >
    &#10095;
  </button>

  <div className="carousel-container">
    <div className="carousel-track" id="relatedCarousel">
      {relatedProducts?.slice(0, 3).map((prod) => (
        <div className="card-section" key={prod._id}>
          <Link to={`/productDetail/${prod._id}`}>
            <img
              src={`http://localhost:5000/images/${prod?.productImg[0]}`}
              alt={prod?.productName}
            />
          </Link>
          <div className="price-icon">
            <h3>{prod?.productName}</h3>
            <span>₹{prod?.productPrice}</span>
            <p>{" Mens shoes"}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>



      <Footer />
    </div>
  );
};

export default ProductDetail;
