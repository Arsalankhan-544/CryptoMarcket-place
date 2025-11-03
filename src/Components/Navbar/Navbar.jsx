import React, { useContext, useState } from 'react'
import './Navbar.css'
import crypto_icon from '../../assets/Images/crypto-icon.png'
import { Coincontext } from '../../Context/coinContext'
import { Link } from 'react-router-dom'
const Navbar = () => {

  const[currency,setcurrency] = useState()

  const {setCurrency} = useContext(Coincontext)

  const fetchcurruncy = async()=>{
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((res) => setCurrency(res));
    console.log(data);
  }
  

  const currencyHandler =(event)=>{
    switch(event.target.value){
      case "usd": {
        setCurrency({name:"usd", symbol:"$"})
        break;
      }
      case "inr":{
        setCurrency({name:"inr",symbol:"inr"})
        break;
      }
      case "pkr":{
        setCurrency({name:"pkr", symbol:"pkr"})
        break;
      }
      case "eur":{
        setCurrency({name:"eur", symbol:"eur"})
        break;
      }
      default :{
        setCurrency({name:"usd",symbol:"$"})
      }
    }
  }

  return (

    <div className="nav-bar">
      <Link to={'/'}>
       <img src={crypto_icon} alt="" />
      </Link>
      <div className="navbar">
       <ul>
        <Link to={'/'}><li>Home</li></Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
       </ul>
      </div>
      <div className="nav-btn">
       
         <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="inr">INR</option>
          <option value="pkr">PKR</option>
          <option value="eur">EUR</option>
        </select>
       
       <button>Sign Up</button>
      </div>
    </div>
  )
}

export default Navbar
