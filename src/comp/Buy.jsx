import { useLocation } from "react-router-dom";
export default function Buy() {
   const location = useLocation();
    const price = location.state?.price || 0;
    const onbuy = () => {
        const accept = window.confirm("Do you accept Terms & Conditions?");
        
        if (accept) {
            alert(`Payment of {price} is Successful !`);
        } else {
            alert("You must accept Terms & Conditions to proceed.");
        }
    };

    return (
        <div className="buycontainer">

            <h2>Terms and Conditions</h2>

            <p><b>1. Acceptance of Terms</b><br/>
            By accessing and placing an order on this platform, you agree to comply with these terms.</p>

            <p><b>2. Product Information</b><br/>
            Product details and prices may change without notice.</p>

            <p><b>3. Pricing and Payment</b><br/>
            Payment must be completed at the time of purchase.</p>

            <p><b>4. Order Confirmation</b><br/>
            Orders may be cancelled if necessary.</p>

            <p><b>5. Shipping and Delivery</b><br/>
            Delivery times may vary.</p>

            <p><b>6. Return and Refund</b><br/>
            Returns are accepted under certain conditions.</p>

            <p><b>7. User Responsibilities</b><br/>
            Provide accurate information.</p>

            <p><b>8. Liability</b><br/>
            We are not responsible for indirect damages.</p>

            <p><b>9. Privacy</b><br/>
            Your data is सुरक्षित and protected.</p>

            <p><b>10. Changes</b><br/>
            Terms may change anytime.</p>

            <p><b>11. Contact</b><br/>
            Contact support for queries.</p>

            <button onClick={onbuy}>Payment</button>

        </div>
    );
}