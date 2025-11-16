import React, { useState } from "react";

export default function AddProduct() {
  const [visible, setVisible] = useState(false);
  const [productData, setProduct] = useState({
    name: "",
    quantity: "",
    price: "",
    category: "",
    is_archived: false,
    file: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setProduct((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setProduct({
      name: "",
      quantity: "",
      price: "",
      category: "",
      is_archived: false,
      file: null,
    });
  };

  const submitProducts = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate API call
    try {
      const formData = new FormData();
      for (const key in productData) {
        formData.append(key, productData[key]);
      }

      // Replace this fetch with your backend API endpoint
      await fetch("/api/add-item", {
        method: "POST",
        body: formData,
      });

      resetForm();
      setVisible(false);
      alert("Product added successfully!");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <button
        onClick={() => setVisible(true)}
        className="px-4 py-2 bg-[#4b2e17] text-white rounded hover:bg-[#6b3e1f] transition"
      >
        Add Product
      </button>

      {visible && (
        <div className="mt-4 p-6 border border-gray-300 rounded shadow-md max-w-lg">
          <button
            onClick={() => setVisible(false)}
            className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
          >
            Close
          </button>

          <form onSubmit={submitProducts} className="space-y-3">
            <div>
              <label>Product Name:</label>
              <input
                type="text"
                value={productData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="border rounded px-3 py-1 w-full"
                required
              />
            </div>

            <div>
              <label>Quantity:</label>
              <input
                type="number"
                value={productData.quantity}
                onChange={(e) =>
                  handleInputChange("quantity", Number(e.target.value))
                }
                className="border rounded px-3 py-1 w-full"
                required
              />
            </div>

            <div>
              <label>Price:</label>
              <input
                type="number"
                value={productData.price}
                onChange={(e) =>
                  handleInputChange("price", Number(e.target.value))
                }
                className="border rounded px-3 py-1 w-full"
                required
              />
            </div>

            <div>
              <label>Category:</label>
              <input
                type="text"
                value={productData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                className="border rounded px-3 py-1 w-full"
                required
              />
            </div>

            <div>
              <label>Is Archived?</label>
              <select
                value={productData.is_archived}
                onChange={(e) =>
                  handleInputChange("is_archived", e.target.value === "true")
                }
                className="border rounded px-3 py-1 w-full"
              >
                <option value={false}>Not Archived</option>
                <option value={true}>Archived</option>
              </select>
            </div>

            <div>
              <label>Upload Image:</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleInputChange("file", e.target.files[0])}
                className="border rounded px-3 py-1 w-full"
                required
              />
            </div>

            <div className="flex space-x-3 mt-2">
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-[#4b2e17] text-white rounded hover:bg-[#6b3e1f] transition"
              >
                {submitting ? "Adding..." : "Add Product"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
