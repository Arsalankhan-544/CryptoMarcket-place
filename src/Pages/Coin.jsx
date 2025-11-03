import React, { useContext, useEffect, useState } from 'react'
import { Coincontext } from '../Context/coinContext'
import { useParams } from 'react-router-dom'
import LineChart from '../Components/LineChart/LineChart'

function Coin() {

  const {coinId} = useParams()
  const{currency} = useContext(Coincontext)
  const[coinData,setCoinData] = useState()
  const[historicalData,setHistoricalCoinData] = useState()



  const fetchById = async()=>{
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}`;
const options = {
  method: 'GET',
  headers: {'x-cg-demo-api-key': 'CG-m4arwnNKmhABd6VwkfwUXWhb'},
  body: undefined
};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  setCoinData(data)
  console.log(data);
} catch (error) {
  console.error(error);
}
  }


  const fetchHistoricalData = async() =>{
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=1`;
const options = {
  method: 'GET',
  headers: {'x-cg-demo-api-key': 'CG-m4arwnNKmhABd6VwkfwUXWhb'},
  body: undefined
};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  setHistoricalCoinData(data)
  console.log(data);
} catch (error) {
  console.error(error);
}
  }



useEffect(()=>{
  fetchById()
  fetchHistoricalData()
},[currency])

 if (coinData) {
   return (
    <div className='coin'>
      <img src={coinData.image.large} alt="" />
      <p>{coinData.name} ({coinData.symbol.toUpperCase()})</p>
      <div className="coin-chart">
        <LineChart historicalData={historicalData}/>
      </div>
    </div>
  )
 }
}

export default Coin
