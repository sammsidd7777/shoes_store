import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";
import { loadStripe } from "@stripe/stripe-js";
import "../css/homepage.css";

const Homepage = () => {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [genders, setGenders] = useState([]);
  const [activeGender, setActiveGender] = useState("");
  const [sports, setSports] = useState([]);
  const [activeSport, setActiveSport] = useState("");

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:5000/products/homepage");
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();

      setCategories(data?.categories || []);
      setGenders(data?.genders || []);
      setSports(data?.sports || []);

      if (data?.categories?.length > 0) setActiveCategory(data.categories[0]._id);
      if (data?.genders?.length > 0) setActiveGender(data.genders[0]._id);
      if (data?.sports?.length > 0) setActiveSport(data.sports[0]._id);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleAddToWish = async (item) => {
    const stripe = await loadStripe(
      "pk_test_51RLLtSFTLl6LtGsSYdbvYyzcNcR85d9lmeMvTYOmDejQ19pXxQT6hUCYEQA07nG78mxGDCekcxirLZEXJbvle4x600aDJoy9To"
    );
    try {
      const response = await fetch("http://localhost:5000/wish/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const session = await response.json();
      await stripe.redirectToCheckout({ sessionId: session.id });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const ProductSection = ({ items, filterType, allTitles }) => {
    const active =
      (filterType === "category" && activeCategory) ||
      (filterType === "gender" && activeGender) ||
      (filterType === "sport" && activeSport);

    const handleClick = (id) => {
      if (filterType === "category") setActiveCategory(id);
      if (filterType === "gender") setActiveGender(id);
      if (filterType === "sport") setActiveSport(id);
    };

    return (
      <div className="section-box">
        <div className="filter-buttons">
          {allTitles.map((btn) => (
            <button
              key={btn._id}
              className={`filter-btn ${active === btn._id ? "active" : ""}`}
              onClick={() => handleClick(btn._id)}
            >
              {btn._id}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {items?.map((item) => (
            <div key={item._id} className="product-card">
              <Link to={`/productDetail/${item._id}`}>
                <div className="img-wrapper">
                  <img
                    src={`http://localhost:5000/images/${item?.productImg?.[0]}`}
                    alt={item.productName}
                  />
                  <i
                    className="fa-regular fa-heart wishlist-icon"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToWish(item);
                    }}
                  ></i>
                </div>
              </Link>
              <div className="product-info">
                <p className="price">₹{item?.productPrice?.toLocaleString("en-IN")}</p>
                <h3 className="name">{item?.productName}</h3>
                <p className="category">{item?.productCategory}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div>
      <Header />

      <div className="hero-banner">
       
      </div>

         {genders.length > 0 && (
        <ProductSection
          items={genders.find((g) => g._id === activeGender)?.products || []}
          filterType="gender"
          allTitles={genders}
        />
      )}

      {categories.length > 0 && (
        <ProductSection
          items={categories.find((c) => c._id === activeCategory)?.products || []}
          filterType="category"
          allTitles={categories}
        />
      )}

      {sports.length > 0 && (
        <ProductSection
          items={sports.find((s) => s._id === activeSport)?.products || []}
          filterType="sport"
          allTitles={sports}
        />
      )}

   

      <Footer />
    </div>
  );
};

export default Homepage;
