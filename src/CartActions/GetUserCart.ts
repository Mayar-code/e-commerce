import getMyToken from "@/utilities/getMyToken";

export default async function getUserCart( ) {

    const token = await getMyToken()

    if (!token) {
        throw new Error('to see your cart items you nedd to be logged in')
    }
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart` ,{

        method: "GET",
        headers:{
          token ,
          "Content-Type" : "application/json"
        },
    })

    let result = await res.json() ;
      return result 
}