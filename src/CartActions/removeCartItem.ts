"use server"

import getMyToken from "@/utilities/getMyToken";

export default async function RemoveCartItem( id : string) {

    const token = await getMyToken()

    if (!token) {
        throw new Error('Please Login First')
    }
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}` ,{

        method: "DELETE",
        headers:{
          token ,
          "Content-Type" : "application/json"
        },
     })

    let result = await res.json() ;
      return result 
}
