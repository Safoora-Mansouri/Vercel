
import React from "react";
import { MdDelete, MdEdit, MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import '../App.css';

const Product = ({
  id,
  nom,
  description,
  catégorie,
  prix,
  deleteItem,
}) => {
  const shortName = nom
    ? nom.split(" ").slice(0, 5).join(" ")
    : "Unnamed Product";

  const shortDescription = description
    ? description.split(" ").slice(0, 22).join(" ")
    : "No description available.";

  return (
    <div className="col">
      <article className="product-card" id={id}>

        <div className="product-card-top">
          <span className="product-category">
            {catégorie || "General"}
          </span>

          <span className="product-id">
            #{id}
          </span>
        </div>

        <div className="product-card-body">

          <Link
            to={`/products-detaile/${id}`}
            className="product-title-link"
          >
            <h3 className="product-title">
              {shortName}
              <MdArrowOutward className="product-link-icon" />
            </h3>
          </Link>

          <p className="product-description">
            {shortDescription}
            {description && description.split(" ").length > 22
              ? "..."
              : ""}
          </p>

          <div className="product-price-section">
            <span className="price-label">PRICE</span>
            <div className="product-price">
              <span className="currency">$</span>
              {prix}
            </div>
          </div>

        </div>

        <div className="product-card-footer">

          <Link
            to={`/products-detaile/${id}`}
            className="view-product-link"
          >
            View details
          </Link>

          <div className="product-actions">

            <Link
              to={`/add-product/${id}`}
              className="product-action edit-action"
              aria-label="Edit product"
              title="Edit product"
            >
              <MdEdit />
            </Link>

            <button
              type="button"
              className="product-action delete-action"
              onClick={() => deleteItem(id)}
              aria-label="Delete product"
              title="Delete product"
            >
              <MdDelete />
            </button>

          </div>
        </div>

      </article>
    </div>
  );
};

export default Product;
