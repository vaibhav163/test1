import React from 'react'

const Productcart = ({tittle, price , inStock}) => {
  return (
    <div>
      <p>{tittle}
        <p>${price}</p>
        <p>{inStock ? "✅In Stock" : "❌Out of Stock"}</p>
      </p>
    </div>
  )
}

export default Productcart