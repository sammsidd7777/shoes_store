import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {  } from "./admincss/AddProduct.css";
const ProductForm = () => {
    const [uploadedImgs, setUploadedImgs] = useState([]);
  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      productName: "",
      productDescription: "",
      productCategory: "Shoes",
      gender: "Unisex",
      sport: "Other",
      productPrice: 0,
      discountPrice: 0,
      productImg: [],
      sizes: [{ size: "", stock: 0 }],
      colors: [{ name: "", hexCode: "", images: [] }],
      isFeatured: false,
      isNewArrival: false,
      isBestSeller: false,
      isOnDiscount: false,
      rating: 0,
      reviewsCount: 0,
      brand: "Adidas",
    },
  });

  const { fields: sizeFields, append: addSize } = useFieldArray({
    control,
    name: "sizes",
  });

  const { fields: colorFields, append: addColor } = useFieldArray({
    control,
    name: "colors",
  });

    const handleImgUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("Img", file);

    try {
      const res = await fetch("http://localhost:5000/products/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Image upload failed");

      const data = await res.json(); 
      console.log(data?.files[0]?.filename,"img")
      // suppose response = { id: "xyz123", url: "http://..." }
      
      setUploadedImgs((prev) => [...prev, data?.files[0]?.filename]); // store URL for preview
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };


    const onSubmit = async (data) => {
    try {
      // Add uploaded images into form data
      const finalData = { ...data, productImg: uploadedImgs };

      const res = await fetch("http://localhost:5000/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (!res.ok) throw new Error("Failed to save product");

      alert("✅ Product created successfully!");
      reset();
      setUploadedImgs([]);
    } catch (err) {
      console.error(err);
      alert("❌ " + err.message);
    }
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="product-form">
  <h2>Add Product</h2>

  {/* Upload Box */}
  <div className="upload-box">
    <label htmlFor="fileUpload">
      <div className="upload-placeholder">
        <i className="fa fa-image"></i>
        <p>Click or Drag image here</p>
      </div>
    </label>
    <input
      id="fileUpload"
      type="file"
      style={{ display: "none" }}
      onChange={handleImgUpload}
    />
  </div>

  <div className="preview">
    {uploadedImgs.map((url, idx) => (
        // console.log(url,"url")
      <img key={idx} src={`http://localhost:5000/images/${url}`} alt="preview" id={url+idx} />
    ))}
  </div>

  {/* Fields */}
  <input {...register("productName")} placeholder="Product Name" required />
  <textarea {...register("productDescription")} placeholder="Description" required />

  <select {...register("productCategory")}>
    <option value="Shoes">Shoes</option>
    <option value="Clothing">Clothing</option>
    <option value="Accessories">Accessories</option>
    <option value="Other">Other</option>
  </select>

  <select {...register("gender")}>
    <option value="Men">Men</option>
    <option value="Women">Women</option>
    <option value="Kids">Kids</option>
    <option value="Unisex">Unisex</option>
  </select>

  <select {...register("sport")}>
    <option value="Running">Running</option>
    <option value="Football">Football</option>
    <option value="Basketball">Basketball</option>
    <option value="Tennis">Tennis</option>
    <option value="Yoga">Yoga</option>
    <option value="Training">Training</option>
    <option value="Casual">Casual</option>
    <option value="Other">Other</option>
  </select>

    <label htmlFor="">productPrice</label>
  <input type="number" {...register("productPrice")} placeholder="Price" required />discountPrice
  <label htmlFor=""></label>
  <input type="number" {...register("discountPrice")} placeholder="Discount Price" />

  {/* Sizes */}
  <h3>Sizes</h3>
  {sizeFields.map((field, i) => (
    <div key={field.id} className="inline-inputs">
      <input {...register(`sizes.${i}.size`)} placeholder="Size (e.g. M, 9 UK)" />
      <input type="number" {...register(`sizes.${i}.stock`)} placeholder="Stock" />
    </div>
  ))}
  <button type="button" onClick={() => addSize({ size: "", stock: 0 })}>+ Add Size</button>

  {/* Colors */}
  <h3>Colors</h3>
  {colorFields.map((field, i) => (
    <div key={field.id} className="inline-inputs">
      <input {...register(`colors.${i}.name`)} placeholder="Color Name" />
      <input type="color" {...register(`colors.${i}.hexCode`)} />
      <input type="file" {...register(`colors.${i}.images`)} multiple />
    </div>
  ))}
  <button type="button" onClick={() => addColor({ name: "", hexCode: "#000000", images: [] })}>+ Add Color</button>

  {/* Checkboxes */}
  <label><input type="checkbox" {...register("isFeatured")} /> Featured</label>
  <label><input type="checkbox" {...register("isNewArrival")} /> New Arrival</label>
  <label><input type="checkbox" {...register("isBestSeller")} /> Best Seller</label>
  <label><input type="checkbox" {...register("isOnDiscount")} /> On Discount</label>

<label htmlFor="rating">rating</label>
  <input type="number" {...register("rating")} placeholder="Rating" min="0" max="5" />
  <label htmlFor="">review </label>
  <input type="number" {...register("reviewsCount")} placeholder="Reviews Count" />
  <label htmlFor="">brand</label>
  <input {...register("brand")} placeholder="Brand" />

  {/* Action Buttons */}
  <div className="form-buttons">
    <button type="submit" className="btn save">Save</button>
    <button type="button" className="btn save-add">Save & Add Another</button>
    <button type="button" className="btn cancel">Cancel</button>
  </div>
</form>

  );
};

export default ProductForm;
