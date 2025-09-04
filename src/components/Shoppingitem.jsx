import React,{useState} from 'react'

const Shoppingitem = ({itemname , price}) => {
  const [quantity, setQuantity] = useState(1)
  return (
    <div>
      <h3>{itemname} : ${price}</h3>
      <p>Quantity: {quantity}</p>
      <button onClick={() => setQuantity(quantity + 1)}>Add one more</button>
      <button onClick={() => setQuantity(quantity - 1)}>Remove one</button>
      <p>Total Price: ${price * quantity}</p>
    </div>
  )
}

export default Shoppingitem
