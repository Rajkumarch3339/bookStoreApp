import React from "react";
import Cover from "../assets/Cover.jpg";

const Cards = (props) => {
  const { itemDetails } = props;
  const { name, title, category, price } = itemDetails;
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card bg-base-100 w-80 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
          <figure>
            <img src={Cover} alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {name}
              <div className="badge badge-secondary">{category}</div>
            </h2>
            <p>{title}</p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline">${price}</div>
              <div className="border rounded-lg cursor-pointer hover:text-white hover:bg-pink-500 px-2 py-1 duration-200">
                Buy Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;
