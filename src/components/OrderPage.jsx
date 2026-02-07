import { OrderData , productsData } from "../assets/data/data";
import { useState } from "react";

function OrderPage(){
    const [orders, setOrders] = useState(OrderData);
    const deleteOrder = (id) => {
    setOrders(orders.filter((o)=> o.id !== id))
  }
  const getProductName = (productId) =>{
    const product = productsData.find((p) => p.id === productId);
    return product ? product.name : "unknown"
  }
  return (
    <div className="OrderData">
      <div className="page-header">
        <h2>Orders</h2>
        <button className="btn-add">Add Order</button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>id</th>
            <th>customer</th>
            <th>product</th>
            <th>date</th>
            <th>amount</th>
            <th>status</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((item) => (
            <tr key={item.id}>
              <td>{item.id} </td>
              <td>{item.customer} </td>
              <td>{getProductName(item.product_id)}</td>
              <td>{item.date} </td>
              <td>{item.amount} </td>
              <td>
                <span
                  className={item.status ==="Delivered"  ? "badg active" : item.status ==="Cancelled" ?  "badg inactive" : "badg pending"}
                >
                  {item.status}
                </span>
              </td>
              <td>
                <button className="btn-edit">Edit</button>
                <button className="btn-delete" onClick = {() => deleteOrder(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderPage;

