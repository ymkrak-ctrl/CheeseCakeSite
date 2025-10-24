import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="container text-center mt-5">
      <h2 className="text-success">Order Submitted Successfully!</h2>
      <p>Thank you for your cheesecake order!🍰</p>
      
      <Link className="btn btn-primary mt-3" to="/">
        Place Another Order
      </Link>

      <br /><br />

      <Link className="btn btn-outline-dark" to="/orders">
        View All Orders
      </Link>
    </div>
  );
}

export default Success;