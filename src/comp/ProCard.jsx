import { useState } from "react";
export default function  ProCard ({product,onAdd}){
    const [count,setcount]=useState(0);
    const add=()=>{
        setcount(prev=>prev+1);
        onAdd(product.price);
    }
    return(
        
        <div className="procard" style={{border:"2px solid black",borderRadius:"20%"}}>
            <img  src={product.images[0]}  alt={product.title}/>

            <div className="pric">Price:{product.price}</div>
            <div className="discount">Discount:{product.discountPercentage}%</div>

            <div className="rat">Rating:{product.rating}</div>
            <div className="title">{product.title}</div>
           { typeof onAdd === "function" &&  <button onClick={add}>Add to Card :{count}</button>}
        </div>
    )
}
