import React, { useState } from 'react'

const Combined = ({initlike}) => {
  const [like,setLike]=useState({initlike})
  return (
    <div>
      <h1>❤️{like} likes</h1>
      <button onClick={()=>setLike(like+1)}>Like</button>
    </div>
  )
}

export default Combined