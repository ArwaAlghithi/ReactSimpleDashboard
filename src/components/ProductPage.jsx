import { productsData } from "../assets/data/data";
import { useState } from "react";
import ProductModel from "./productModel";
function ProductPage() {
  const [products, setProducts] = useState(productsData);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    active: "",
  });

  const [ShowForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(
        products.map((item) =>
          item.id === editingProduct.id
            ? {
                ...item,
                name: formData.name,
                category: formData.category,
                price: formData.price,
                stock: formData.stock,
                active: formData.stock > 0,
              }
            : item,
        ),
      );
    } else {
      const newProduct = {
        id: products.length + 1,
        name: formData.name,
        category: formData.category,
        price: formData.price,
        stock: formData.stock,
        active: formData.stock > 0,
      };
      setProducts([...products, newProduct]);
    }
    closeAddForm();
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({ name: "", category: "", price: "", stock: "", active: "" });
    setShowForm(true);
  };
  const editAddForm = (product) => {
    setEditingProduct(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      active: product.active,
    });
    setShowForm(true);
  };
  const closeAddForm = () => {
    setEditingProduct(false);
    setFormData({ name: "", category: "", price: "", stock: "", active: "" });
    setShowForm(false);
  };
  return (
    <>
      <ProductModel
        ShowForm={ShowForm}
        editingProduct={editingProduct}
        formData={formData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        closeAddForm={closeAddForm}
      />

      <div className="ProductPage">
        <div className="page-header">
          <h2>product</h2>
          <button className="btn-add" onClick={openAddForm}>
            Add Product
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Products</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td>{item.name} </td>
                <td>{item.category} </td>
                <td>{item.price} </td>
                <td>{item.stock} </td>
                {/* <td>{item.active} </td> */}
                <td>
                  <span
                    className={item.active ? "badg active" : "badg inactive"}
                  >
                    {item.active ? "Available" : "Out of stock"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => editAddForm(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => deleteProduct(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ProductPage;
