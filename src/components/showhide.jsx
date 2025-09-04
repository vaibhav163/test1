import React,{useState} from 'react'

const Showhide = () => {
  const [show,setShow]=useState(true);
  return (
    <div>
      <button onClick={()=>setShow(!show)}>clickme to show ans unshow</button>
      {show && <div>hi </div>}
    </div>
  )
}

export default Showhide