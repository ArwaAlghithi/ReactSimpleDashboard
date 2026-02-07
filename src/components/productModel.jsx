

function ProductModel({
  ShowForm,
  editingProduct,
  formData,
  handleInputChange,
  handleSubmit,
  closeAddForm,
}) {
  return (
    <>
      {ShowForm && (
      <div className="model-overlay">
        <div className="model">
          <h3>{editingProduct ? "Edit product" : "Add product"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>price</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>stock</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>active</label>
              <select
                type="number"
                name="active"
                value={formData.active}
                onChange={handleInputChange}
                required
              >
                <option value="">Select status</option>
                <option value="true">Available</option>
                <option value="false">Out of Stock</option>
              </select>
              <div className="form">
                <button type="submit" className="btn-add">
                  {editingProduct ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={closeAddForm}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      )}
    </>
  );
}

export default ProductModel;
