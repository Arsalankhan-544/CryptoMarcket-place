import { createContext, useEffect, useState } from "react";


export const Coincontext = createContext()

const CoincontextProvider =(props)=>{
  const[allCoins,setAllcoins] = useState([])
  const[currency,setCurrency] = useState({
    name:"sar",
    symbol:"sar"
  })

   const fetchAllcoins = async()=>{
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h`;
  const options = {
  method: 'GET',
  headers: {'x-cg-demo-api-key': 'CG-ZBeTp9a7ZcrygiJi76oDoujk'},
  body: undefined
};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  setAllcoins(data)
  console.log(data);
  
} catch (error) {
  console.error(error);
}
   }


   useEffect(()=>{
    fetchAllcoins()
   },[currency])

   const contexValue = {
    allCoins,currency,setCurrency
   }




   return(
     <Coincontext.Provider value={contexValue}>
        {props.children}
    </Coincontext.Provider>
   )
}

export default CoincontextProvider