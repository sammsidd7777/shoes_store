import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";
import "../css/shoppage.css";
import { useParams } from "react-router-dom";




const ShopPage = () => {
  const [products, setProducts] = useState([]);
  
  const { category } = useParams();
  // ✅ Fetch products
  const fetchProducts = async () => {
    try {
      const response = await fetch(`http://localhost:5000/products/all/${category}`);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setProducts(data.message?.products
 || []);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  const categoryData = [
  { name: "Originals", img: "/imagesss/AIR+JORDAN+1+LOW+(GS).jpg" },
  { name: "Sportswear", img: "/imagesss/Dropset_3_Training_Shoes_Green_JR1666_HM3_hover.avif" },
  { name: "Running", img: "/imagesss/Easy-Rider-Vintage-Unisex-Sneakers (1).avif" },
  { name: "Other Sports", img: "/imagesss/JORDAN+NU+RETRO+1+G.png" },
];

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Add to Cart
  async function handleAddToCart(productId) {
    try {
      let response = await fetch(
        "http://localhost:5000/cart/add/" + productId,
        { credentials: "include" }
      );
      if (!response.ok) throw new Error("Something went wrong!");
      response = await response.json();
      console.log(response);
    } catch (error) {
      console.log(error.message);
    }
  }

  // ✅ Add to Wishlist
  async function handleAddToWish(productId) {
    try {
      let response = await fetch(
        "http://localhost:5000/wishlist/add/" + productId,
        { credentials: "include" }
      );
      if (!response.ok) throw new Error("Something went wrong!");
      response = await response.json();
      console.log(response);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div className="shop-page">
      <Header />

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <span>{category}</span>
      </div>

      {/* Title */}
      <h1 className="page-title">{category} ({products.length})</h1>

      {/* Category Tabs */}
    <div className="category-container d-flex">
  {categoryData.map((cat, idx) => (
    <div className="category-card" key={idx}>
      <img src={cat.img} alt={cat.name} className="cat-img" />
      <p>{cat.name}</p>
    </div>
  ))}
</div>

      {/* Filter & Sort */}
      <div className="filter-sort">
        <button>Filter & Sort</button>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {products?.map((item) => (
          <div className="product-card" key={item._id}>
            <Link to={`/productDetail/${item._id}`}>
              <img
                src={`http://localhost:5000/images/${item.productImg[0]}`}
                alt={item.productName}
              />
              {item.isNewArrival && <span className="badge new">New</span>}
              {item.isOnDiscount && (
                <span className="badge sale">-{item.discountPrice}%</span>
              )}
            </Link>

            <div className="product-info">
              <div className="price">
                {item.discountPrice && (
                  <span className="old">₹{item.productPrice}</span>
                )}
                <span className="current">
                  ₹{item.discountPrice || item.productPrice}
                </span>
              </div>
                <h3>{item.productName}</h3>
              <p className="colors">
                <p className="category">{item?.gender}</p>
                {item.colors?.length || 1} colours
              </p>

             
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default ShopPage;
