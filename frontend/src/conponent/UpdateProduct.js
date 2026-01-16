import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";


function UpdateProduct(){
    const navigate = useNavigate()
    const {id} =useParams();

    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [company, setCompany] = useState("")

    useEffect(()=>{
      getProductDetail(id)
    },[id])

    const getProductDetail=async(id)=>{
       let result = await fetch("http://localhost:4200/product/"+id, {
        headers:{
            authorization:`bearer ${JSON.parse(localStorage.getItem('token'))}`
        }
       });
       result = await result.json()
       if(result){
        setName(result.name)
        setPrice(result.price)
        setCategory(result.category)
        setCompany(result.company)
       }
    }

    const updateHandler= async()=> {
        console.log(name, price, category, company)
   
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        let result = await fetch("http://localhost:4200/product/"+id, {
            method:'put',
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
            <h2>Update Product Form</h2>
            <input className="input-box"  type='text' placeholder="Enter Product Name" value={name} onChange={(e)=>setName(e.target.value)}/>
        
            <input className="input-box" type='text' placeholder="Enter Product Price" value={price} onChange={(e)=>setPrice(e.target.value)}/>
           
            <input className="input-box" type='text' placeholder="Enter Procuct Category" value={category} onChange={(e)=>setCategory(e.target.value)}/>
           
            <input className="input-box" type='text' placeholder="Enter Product Company" value={company} onChange={(e)=>setCompany(e.target.value)}/>
          
            <button className="addProduct-btn" onClick={updateHandler}>Update Product</button>
        </div>
    )
}
export default UpdateProduct;