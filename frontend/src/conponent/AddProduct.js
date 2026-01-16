import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddProduct(){
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [company, setCompany] = useState("")
    const [error, setError] = useState(false)

    const addProductHandler= async()=> {
        console.log(name, price, category, company)
        if(!name || !price || !category || !company){
            setError(true);
            return false
        }
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        let result = await fetch("http://localhost:4200/add-product", {
            method:'post',
            body:JSON.stringify({name, price, category, company, userId}),
            headers: {
                "Content-Type": "application/json",
                authorization:`bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })
        result = await result.json()
        if(result){
            navigate("/")
        }
    }

    return (
        <div className="add-product">
            <h2>Add Product Form</h2>
            <input className="input-box"  type='text' placeholder="Enter Product Name" value={name} onChange={(e)=>setName(e.target.value)}/>
            {error && !name && <span className="invalid-input">Enter valid product name</span>}
            <input className="input-box" type='text' placeholder="Enter Product Price" value={price} onChange={(e)=>setPrice(e.target.value)}/>
            {error && !price && <span className="invalid-input">Enter valid price</span>}
            <input className="input-box" type='text' placeholder="Enter Procuct Category" value={category} onChange={(e)=>setCategory(e.target.value)}/>
            {error && !category && <span className="invalid-input">Enter valid category name</span>}
            <input className="input-box" type='text' placeholder="Enter Product Company" value={company} onChange={(e)=>setCompany(e.target.value)}/>
            {error && !company && <span className="invalid-input">Enter valid company name</span>}
            <button className="addProduct-btn" onClick={addProductHandler}>Add Product</button>
        </div>
    )
}
export default AddProduct;