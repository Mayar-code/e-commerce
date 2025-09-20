'use server'

import getMyToken from "@/utilities/getMyToken"


export default async function AddToCart( id : string) {
try{
  
    const token = await getMyToken()

    if (!token) {
        throw new Error('to add to cart you nedd to be logged in')
    }
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart` ,{

        method: "POST",
        headers:{
          token ,
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({ productId : id })
    })

    let result = await res.json() ;
      return result 
}
catch(err){
  return err
}
}
