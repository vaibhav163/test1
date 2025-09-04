import React from 'react'

const Button = ({text,color,onClick}) => {
  return (
    <div>Button
    <button text={text} color={color} onClick={()=>{onClick}}></button>
    </div>
  )
}

export default Button