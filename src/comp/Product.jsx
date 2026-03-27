import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import ProCard from "./ProCard";

export default function Product() {
    const [prod, setprod] = useState([]);
    const [sepro, setsepro] = useState([]);
    const [search, setsearch] = useState("");
    const [acount, setacount] = useState(0);
    const [price, setprice] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch("https://dummyjson.com/products?limit=150");
            const data = await res.json();
            setprod(data.products);
        };
        fetchData();
    }, []);

    const handleadd = (price) => {
        setacount(prev => prev + 1);
        setprice(prev => prev + price);
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setsearch(value);

        const filtered = prod.filter(product =>
            product.category.toLowerCase().includes(value.toLowerCase())
        );

        setsepro(filtered);
    };

    return (
        <div className="productcontainer">
            <div className="search">
                <label htmlFor="Search">Search Category</label>
                <input
                    type="text"
                    id="Search"
                    onChange={handleSearch}
                />
            </div>

            <div className="Cart">
                Cart: {acount}
            </div>

            <div className="price">
                Cost: {price}
            </div>

            <button onClick={() => navigate("/Buy", { state: { price } })}>
                Buy
            </button>

            <div className="ll">
                {search
                    ? sepro.map(product => (
                        <ProCard
                            product={product}
                            onAdd={handleadd}
                            key={product.id}
                        />
                    ))
                    : prod.map(product => (
                        <ProCard
                            product={product}
                            onAdd={handleadd}
                            key={product.id}
                        />
                    ))
                }
            </div>
        </div>
    );
}