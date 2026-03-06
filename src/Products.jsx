import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "./CartContext";

import img1 from "./assets/Kids T-Shirt.jpg";
import img2 from "./assets/Girls Dress.jpg";
import img3 from "./assets/Boys Jacket.jpg";
import img4 from "./assets/Baby Outfit.jpg";
import img5 from "./assets/Kids Jeans.jpg";
import img6 from "./assets/Summer Dress.jpg";
import img7 from "./assets/Hoodie.jpg";
import img8 from "./assets/Baby Romper.jpg";
import img9 from "./assets/Kids Shirt.jpg";
import img10 from "./assets/Party Dress.jpg";
import img11 from "./assets/Winter Jacket.jpg";
import img12 from "./assets/Baby Pajamas.jpg";
import img13 from "./assets/Kids Shorts.jpg";
import img14 from "./assets/Flower Dress.jpg";
import img15 from "./assets/Sweater.jpg";
import img16 from "./assets/Baby Set.jpg";
import img17 from "./assets/T-Shirt Pack.jpg";
import img18 from "./assets/Casual Dress.jpg";
import img19 from "./assets/Rain Jacket.jpg";
import img20 from "./assets/Baby Blanket.jpg";
import img21 from "./assets/Kids Polo.jpg";
import img22 from "./assets/Maxi Dress.jpg";
import img23 from "./assets/Denim Jacket.jpg";
import img24 from "./assets/Baby Shoes.jpg";

const products = [
  { id: 1, name: "Kids T-Shirt", price: 15, category: "Boys", img: img1 },
  { id: 2, name: "Girls Dress", price: 25, category: "Girls", img: img2 },
  { id: 3, name: "Boys Jacket", price: 30, category: "Boys", img: img3 },
  { id: 4, name: "Baby Outfit", price: 20, category: "Baby", img: img4 },
  { id: 5, name: "Kids Jeans", price: 22, category: "Boys", img: img5 },
  { id: 6, name: "Summer Dress", price: 28, category: "Girls", img: img6 },
  { id: 7, name: "Hoodie", price: 35, category: "Boys", img: img7 },
  { id: 8, name: "Baby Romper", price: 18, category: "Baby", img: img8 },
  { id: 9, name: "Kids Shirt", price: 16, category: "Boys", img: img9 },
  { id: 10, name: "Party Dress", price: 40, category: "Girls", img: img10 },
  { id: 11, name: "Winter Jacket", price: 50, category: "Boys", img: img11 },
  { id: 12, name: "Baby Pajamas", price: 14, category: "Baby", img: img12 },
  { id: 13, name: "Kids Shorts", price: 12, category: "Boys", img: img13 },
  { id: 14, name: "Flower Dress", price: 27, category: "Girls", img: img14 },
  { id: 15, name: "Sweater", price: 32, category: "Boys", img: img15 },
  { id: 16, name: "Baby Set", price: 21, category: "Baby", img: img16 },
  { id: 17, name: "T-Shirt Pack", price: 29, category: "Boys", img: img17 },
  { id: 18, name: "Casual Dress", price: 33, category: "Girls", img: img18 },
  { id: 19, name: "Rain Jacket", price: 38, category: "Boys", img: img19 },
  { id: 20, name: "Baby Blanket", price: 19, category: "Baby", img: img20 },
  { id: 21, name: "Kids Polo", price: 17, category: "Boys", img: img21 },
  { id: 22, name: "Maxi Dress", price: 36, category: "Girls", img: img22 },
  { id: 23, name: "Denim Jacket", price: 42, category: "Boys", img: img23 },
  { id: 24, name: "Baby Shoes", price: 15, category: "Baby", img: img24 },
];

const ProductGrid = () => {
  const { addToCart } = useContext(CartContext);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleProducts, setVisibleProducts] = useState(products);

  useEffect(() => {
    const filtered = products.filter((p) => {
      const categoryMatch =
        categoryFilter === "All" ? true : p.category === categoryFilter;

      let priceMatch = true;
      if (priceFilter === "Under20") priceMatch = p.price < 20;
      else if (priceFilter === "20to30")
        priceMatch = p.price >= 20 && p.price <= 30;
      else if (priceFilter === "Over30") priceMatch = p.price > 30;

      const searchMatch = p.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return categoryMatch && priceMatch && searchMatch;
    });

    setVisibleProducts(filtered);
  }, [categoryFilter, priceFilter, searchTerm]);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold">
        <i className="bi bi-balloon-heart"></i> Our Collection{" "}
        <i className="bi bi-balloon-heart"></i>
      </h2>

      {/* Filters */}
      <div className="d-flex justify-content-center gap-2 flex-wrap mb-3">
        {/* Category */}
        {["All", "Boys", "Girls", "Baby"].map((cat) => (
          <button
            key={cat}
            className={`btn btn-outline-dark ${
              categoryFilter === cat ? "active" : ""
            }`}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}

        {/* Price */}
        <select
          className="form-select ms-2"
          style={{ width: "150px" }}
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        >
          <option value="All">All Prices</option>
          <option value="Under20">Under $20</option>
          <option value="20to30">$20 - $30</option>
          <option value="Over30">Over $30</option>
        </select>

        {/* Search */}
        <input
          type="text"
          className="form-control ms-2"
          style={{ width: "200px" }}
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="row g-4">
        {visibleProducts.map((product) => (
          <div
            className="col-lg-3 col-md-4 col-sm-6 product-card show"
            key={product.id}
          >
            <div className="card h-100 shadow-sm border-0">
              <img
                src={product.img}
                className="card-img-top"
                alt={product.name}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-muted">${product.price}</p>
                <button
                  className="btn btn-dark btn-sm"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart <i className="bi bi-bag-heart-fill"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
