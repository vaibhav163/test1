import React from 'react'
import Count from './components/count'
import Displa from './components/Displa'
import Showhide from './components/showhide'
import Bgcolor from './components/bgcolor'
import Greeting from './components/greeting'
import Productcart from './components/productcart'
import Button from './components/button'
import Combined from './components/combined'
import Userprofile from './components/Userprofile'
import Shoppingitem from './components/Shoppingitem'
function App() {


  return (
    <>
      {/* <Shoppingitem itemname="coffee" price={4.99} /> */}
    {/* <Userprofile name="Alice"email="alice @example.com" bio="software developer"/> */}
      <Combined initlike={0} />
          {/* <Greeting name="John" age={30} />
          <Bgcolor /> */}
      {/* <Showhide /> */}
      {/* <Count /> */}
      {/* <Displa/> */}
      {/* <Productcart tittle="Laptop" price={999} inStock={true} /> */}
      {/* <Button text={"clickme"} color={"blue"} onClick={alert('Clicked!')}/> */}
    </>
  )
}

export default App
