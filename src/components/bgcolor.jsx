import React,{useState} from 'react'

const bgcolor = () => {
  const colors=["red","blue","green","yellow","pink","purple"];
  const [color,setColor]=useState(0);
  return (
    <div>
      <button onClick={()=>setColor((color+1)%colors.length)}>clickme to change color</button>
      <h1 style={{color:colors[color]}}>hi hello</h1>
    </div>
  )
}

export default bgcolor