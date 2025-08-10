"use client";

import React, { useEffect, useState } from "react";

function Header() {
  const [element, setElement] = useState([]);
  const [inputData, setInputData] = useState({
    name: "",
    code: "",
    price: "",
    products: "",
  });
  const [edit, setEdit] = useState(null);

  const API_URL = "http://localhost:3010/api/v1/table2";

  // Fetch all data
  const fetchData = async () => {
    try {
      const res = await fetch(API_URL);
      const resData = await res.json();
      setElement(resData);
    } catch (error) {
      console.log("fetchData error", error);
    }
  };

  // Create new item
  const postData = async () => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputData),
      });
      if (res.ok) {
        await fetchData();
        clearForm();
      }
    } catch (error) {
      console.log("postData error", error);
    }
  };

  // Update existing item
  const updateData = async () => {
    try {
      const res = await fetch(`${API_URL}/${edit}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputData),
      });
      if (res.ok) {
        await fetchData();
        clearForm();
      }
    } catch (error) {
      console.log("updateData error", error);
    }
  };

  // Delete item
  const deleteData = async (code) => {
    try {
      const res = await fetch(`${API_URL}/${code}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchData();
        clearForm();
      }
    } catch (error) {
      console.log("deleteData error", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Edit handler
  const editHandle = (item) => {
    setInputData({
      name: item.name,
      code: item.code,
      price: item.price,
      products: item.products,
    });
    setEdit(item.code);
  };

  // Clear form
  const clearForm = () => {
    setInputData({
      name: "",
      code: "",
      price: "",
      products: "",
    });
    setEdit(null);
  };

  return (
    <div className="w-[1250px] mx-auto py-6">
      <h1 className="text-2xl font-bold mb-4">MongoDB CRUD Example</h1>

      {/* Input Form */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Name"
          value={inputData.name}
          onChange={(e) =>
            setInputData({ ...inputData, name: e.target.value })
          }
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Code"
          value={inputData.code}
          onChange={(e) =>
            setInputData({ ...inputData, code: e.target.value })
          }
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Price"
          value={inputData.price}
          onChange={(e) =>
            setInputData({ ...inputData, price: e.target.value })
          }
          className="border p-2"
        />
        <input
          type="text"
          placeholder="Products"
          value={inputData.products}
          onChange={(e) =>
            setInputData({ ...inputData, products: e.target.value })
          }
          className="border p-2"
        />

        {edit ? (
          <button
            onClick={updateData}
            className="bg-blue-500 text-white px-4 py-2"
          >
            Update
          </button>
        ) : (
          <button
            onClick={postData}
            className="bg-green-500 text-white px-4 py-2"
          >
            Add
          </button>
        )}
        <button
          onClick={clearForm}
          className="bg-gray-500 text-white px-4 py-2"
        >
          Clear
        </button>
      </div>

      {/* Data Table */}
      <table className="border-collapse border border-gray-300 w-full">
        <thead>
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Code</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Products</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {element.map((item) => (
            <tr key={item.code}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2">{item.code}</td>
              <td className="border p-2">{item.price}</td>
              <td className="border p-2">{item.products}</td>
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => editHandle(item)}
                  className="bg-yellow-500 text-white px-2 py-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteData(item.code)}
                  className="bg-red-500 text-white px-2 py-1"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {element.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Header;
