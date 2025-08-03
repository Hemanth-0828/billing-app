import React, { useState } from 'react';
import useStore from '../store';
import Header from "../components/Header";


const AdminPage = () => {
  const rate = useStore((state) => state.rate);
  const setRate = useStore((state) => state.setRate);

  const products = useStore((state) => state.products);
  const addProduct = useStore((state) => state.addProduct);
  const updateProduct = useStore((state) => state.updateProduct);
  const deleteProduct = useStore((state) => state.deleteProduct);

  const [editingRate, setEditingRate] = useState(false);
  const [tempRate, setTempRate] = useState(rate.toString());

  const [newProduct, setNewProduct] = useState({
    name: '',
    makingCharge: '',
    coverWeight: '',
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  const handleSaveRate = () => {
    const parsedRate = parseFloat(tempRate);
    if (!isNaN(parsedRate)) {
      setRate(parsedRate);
    }
    setEditingRate(false);
  };

  const handleAddProduct = () => {
    if (
      newProduct.name &&
      newProduct.makingCharge &&
      newProduct.coverWeight
    ) {
      addProduct({
        ...newProduct,
        makingCharge: parseFloat(newProduct.makingCharge),
        coverWeight: parseFloat(newProduct.coverWeight),
      });
      setNewProduct({ name: '', makingCharge: '', coverWeight: '' });
    }
  };

  const handleSaveProduct = (index) => {
    updateProduct(index, {
      ...editProduct,
      makingCharge: parseFloat(editProduct.makingCharge),
      coverWeight: parseFloat(editProduct.coverWeight),
    });
    setEditingIndex(null);
    setEditProduct(null);
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <Header />
      <h1 className="text-2xl font-bold mb-4">Admin Settings</h1>

      {/* Silver Rate Section */}
      <div className="mb-6">
        <label className="block font-medium mb-1">Silver Rate (₹/gram):</label>
        {editingRate ? (
          <div className="flex gap-2">
            <input
              type="number"
              className="border px-2 py-1 rounded w-40"
              value={tempRate}
              onChange={(e) => setTempRate(e.target.value)}
            />
            <button
              onClick={handleSaveRate}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={() => {
                setTempRate(rate.toString());
                setEditingRate(false);
              }}
              className="bg-gray-500 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">₹{rate}</span>
            <button
              onClick={() => setEditingRate(true)}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>
          </div>
        )}
      </div>

      {/* Add New Product */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Add New Product</h2>
        <div className="grid grid-cols-3 gap-2 mb-2">
          <input
            type="text"
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            className="border px-2 py-1 rounded"
          />
          <input
            type="number"
            placeholder="Making Charge"
            value={newProduct.makingCharge}
            onChange={(e) =>
              setNewProduct({ ...newProduct, makingCharge: e.target.value })
            }
            className="border px-2 py-1 rounded"
          />
          <input
            type="number"
            placeholder="Cover Weight"
            value={newProduct.coverWeight}
            onChange={(e) =>
              setNewProduct({ ...newProduct, coverWeight: e.target.value })
            }
            className="border px-2 py-1 rounded"
          />
        </div>
        <button
          onClick={handleAddProduct}
          className="bg-green-600 text-white px-4 py-1 rounded"
        >
          Add Product
        </button>
      </div>

      {/* Product List */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Existing Products</h2>
        {products.length === 0 && <p className="text-gray-500">No products added.</p>}
        {products.map((product, index) => (
          <div
            key={index}
            className="flex items-center gap-2 mb-2 border p-2 rounded"
          >
            {editingIndex === index ? (
              <>
                <input
                  type="text"
                  value={editProduct.name}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, name: e.target.value })
                  }
                  className="border px-2 py-1 rounded w-[100px]"
                />
                <input
                  type="number"
                  value={editProduct.makingCharge}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      makingCharge: e.target.value,
                    })
                  }
                  className="border px-2 py-1 rounded w-[120px]"
                />
                <input
                  type="number"
                  value={editProduct.coverWeight}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      coverWeight: e.target.value,
                    })
                  }
                  className="border px-2 py-1 rounded w-[120px]"
                />
                <button
                  onClick={() => handleSaveProduct(index)}
                  className="bg-green-500 text-white px-2 py-1 rounded"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setEditingIndex(null);
                    setEditProduct(null);
                  }}
                  className="bg-gray-400 text-white px-2 py-1 rounded"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="w-[100px]">{product.name}</span>
                <span className="w-[120px]">₹{product.makingCharge}</span>
                <span className="w-[120px]">{product.coverWeight}g</span>
                <button
                  onClick={() => {
                    setEditingIndex(index);
                    setEditProduct(product);
                  }}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;
