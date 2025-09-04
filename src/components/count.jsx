import React, { useState } from 'react'

const Count = () => {
  const [counter, setCounter]=useState(0);
  return (<>
    <div>{counter}</div>
    <button onClick={() => setCounter(counter+1)}>increment</button>
    <button onClick={() => setCounter(counter-1)}>decrement</button>
    </>
  )
}

export default Count