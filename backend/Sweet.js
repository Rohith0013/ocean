import React from 'react'
import { pickle } from '../constant/Constant'
import "./Sweet.css"

import { product } from '../constant/Constant'
import { useSelector,useDispatch } from 'react-redux'
import { addtocart,deletefromcart } from '../redux/cardslice'

const Sweet = () => {
  const cartitems=useSelector ((state) => state.cart.cartitem);
    const dispatch=useDispatch();

    const addcart =(item)=>{
        dispatch (addtocart(item))
    }
    const deletecart =(item)=>{
        dispatch(deletefromcart(item))  
    }



  return (




<div class="container">
  <div class="row">

{
        product.map((r)=>(
          <div class='col' key={r.id}>
    
          <div class="card">
        <img src={r.img} class="card-img-top" alt="..."/>
        <div class="card-body">
          <p class="card-text">{r.header}</p>


{
        cartitems.find (Items=>Items.id===r.id) ?
        (<button class="btn btn-danger cartbutton"onClick={()=>deletecart (r)}>remove from cart</button>):
            (<button class="btn btn-danger cartbutton"on onClick={()=>addcart (r)}>add to cart</button>)
        }


        </div>
      </div>
  </div>
        ))

  
}


    {/* <div class="col">
    <div class="card" >
  <img src={pick1} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
  </div>
</div> 
   </div>

    <div class="col">
    <div class="card" >
  <img src={pick2} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
  </div>
</div> 
    </div>
    
    <div class="col">
    <div class="card" >
  <img src={pick3} class="card-img-top" alt="..."/>
  <div class="card-body">
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
  </div>
</div>   

  </div> */}


  </div>
</div>





  )
}

export default Sweet