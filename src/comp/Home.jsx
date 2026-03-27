import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProCard from "./ProCard";

export default function Home(){
    const [pro,setpro]=useState([]);

    useEffect(()=>{
      const fetchData = async () => {
        const res = await fetch("https://dummyjson.com/products?limit=4");
        const data = await res.json();
        setpro(data.products); 
      };
      fetchData();
    },[])

    return (
      <div className="homecontainer">
        <h1>Welcome to Vivek Store</h1>
        <h2>Find the best products at the best prices</h2>

        <div className="pp">
          {pro.map((product) => (
            <ProCard product={product} key={product.id} />
          ))}
        </div>

        <Link to="/product" className="Shop">Start Shopping Now</Link>
      </div>
    )
}