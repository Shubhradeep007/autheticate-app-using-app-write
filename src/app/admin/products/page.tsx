'use client'

import { account, tableDb } from "@/lib/Appwrite.config";

import { useEffect, useState } from "react"


const Products = () => {

    const [user, setUser] = useState<any[]>([]);
    
    useEffect(() => {
        const fetchData = async () => { 
            try {
                const user = await account.get()
                console.log("User: ", user);

                const res = await tableDb.listRows("691578c60006d1c93623", "products");
                console.log("Products List Response: ", res?.rows);
                setUser(res?.rows);
            } catch (error) {
                console.log(error);
                
            }
        }
        fetchData();    
    }, []);
  return (
    <>
        <div className="flex flex-col justify-center">
           Product List
           {user && user.map((product) => (
            <div key={product.$id}>
                <h2>{product.name}</h2>
                <p>{product.desc}</p>
            </div>
           ))}
        </div>
    </>
  )
}

export default Products