import React, { useContext, useEffect, useState } from 'react'
import  './Home.css'
import Navbar from '../Components/Navbar/Navbar'
import { Coincontext } from '../Context/coinContext'
import { Link } from 'react-router-dom'

function Home() {


const {allCoins,currency} = useContext(Coincontext)
const [displaycoin,setDisplaycoin] =useState([])
const[input,setInput] = useState('')

useEffect(()=>{

  setDisplaycoin(allCoins)
},[allCoins])


const searchHandler =(event)=>{
  setInput(event.target.value)
  if (event.target.value==="") {
    setDisplaycoin(allCoins)
  }
}

const handleSubmit= async(event)=>{
  event.preventDefault()
  const coin = await allCoins.filter((item)=>{
    return item.name.toLowerCase().includes(input.toLowerCase())
  })
  setDisplaycoin(coin)
}
  return (
   <div className="home">
    <div className='hero'>
      <h1>Largest <br />Crypto MarketPlace</h1>
      <p>Welcome to the world largest cryptoCurrency marketPlace.
        Sign up to explore more about crypto.</p>
   
    <div className='crypto-search'>
    <form onSubmit={handleSubmit}>
      <input type="text" value={input} list='cionList' onChange={searchHandler} placeholder='search crypto' required/>
    
    <datalist id='coinList'>
      {allCoins.map((item,index)=>(<option key={index} value={item.name}/>))}
    </datalist>
    
    <button>search</button>
    </form>
    </div>
    </div>

<div className='crypto-table'>
    <div className="table-layout">
      <p>#</p>
      <p>Coin</p>
      <p>Price</p>
      <p style={{textAlign:"center"}}>24h change</p>
      <p className='market-plac'>MarketCap</p>
    </div>
    {
      displaycoin.slice(0,10).map((item,index)=>(
        <Link to={`/Coin/${item.id}`} className='table-layout' key={index}>
          <p>{item.market_cap_rank}</p>
         <div>
          <img src={item.image} alt="" />
          <p>{item.name +"-"+ item.symbol}</p>
         </div>
          <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
          <p className={item.price_change_percentage_24h>0?"green":"red"}>{Math.floor(item.price_change_percentage_24h*100)/100}</p>
          <p className='market-plac'>{currency.symbol}{item.market_cap.toLocaleString()}</p>
        </Link>
      ))
    }
    </div>
   </div>
  )
}

export default Home
