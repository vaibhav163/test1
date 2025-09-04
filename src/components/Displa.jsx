import Reactm,{useState} from 'react'

const Displa = () => {
  const[text,setText]=useState("");
  return (
    <>
      <h1>{text}</h1>
      <input type='text' value={text} onChange={(e) => setText(e.target.value)} />
    </>
  )
}

export default Displa