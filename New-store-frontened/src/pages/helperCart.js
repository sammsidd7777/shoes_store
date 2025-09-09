export async function handleAddToCart(productId){
    try {
      let response = await fetch("http://localhost:5000/cart/add/"+productId, {credentials: "include"})
      if(!response.ok) throw new Error("Something went wrong!")
      response = await response.json()

      alert("Product add to your cart")

      // prodcutaddtocart("Added in cart")

      console.log(response)
    } catch (error) {
      console.log(error.message)
    }
  }








