'use client'

import { account, ID, storage, tableDb } from "@/lib/Appwrite.config";
import { useState } from "react";


const AddProduct = () => {
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    desc: "",
    userid: "",
    price: "",
    image: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("data: ", formData, image);

    setLoading(true);
    try {
        const user = await account.get()
        console.log("User: ", user);
        
      const file = await storage.createFile(
        process.env.NEXT_PUBLIC_APPWRITE_SIGNUP_IMAGE as string,
        ID.unique(),
        image
      );

      console.log("File: ", file);

      const imageUrl = storage.getFileView(
        process.env.NEXT_PUBLIC_APPWRITE_SIGNUP_IMAGE as string,
        file.$id
      );

      console.log("Image Url: ", imageUrl);
      

      const responnse = await tableDb.createRow({

        databaseId: "691578c60006d1c93623",
        tableId: "products",
        rowId: ID.unique(),
        data: {
          name: formData.name,
          desc: formData.desc,
          userid: user?.$id,
          price: formData.price,
          image: imageUrl,
        },
      });

      console.log("Hole Response: ", responnse);


    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-100 font-inter">
        <div className="w-full max-w-md p-8 m-4 space-y-6 bg-white rounded-lg shadow-xl">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Add Product
          </h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 rounded">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name:
              </label>
              <div className="mt-1">
                <input
                  id="name"
                  type="name"
                  name="name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter Name"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="desc"
                className="block text-sm font-medium text-gray-700"
              >
                Description
              </label>
              <div className="mt-1">
                <textarea
                  id="desc"
                  name="desc"
                  autoComplete="desc"
                  required
                  rows={10}
                  value={formData.desc}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700"
              >
                Price
              </label>
              <div className="mt-1">
                <input
                  id="price"
                  type="text"
                  autoComplete="new-password"
                  name="price"
                  required
                  minLength={6}
                  value={formData.price}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <input
              type="file"
              onChange={(e) => setImage(e?.target?.files?.[0] || null)}
            />
            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex justify-center w-full px-4 py-3 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? "Creating account..." : "Sign up"}
              </button>
              <p className="mt-3 text-center text-sm">
                Already have an account?{" "}
                {/* <Link
                  href="/login"
                  className="text-indigo-600 hover:text-indigo-500"
                >
                  Login
                </Link> */}
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
