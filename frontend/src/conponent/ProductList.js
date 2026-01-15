import React,{useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';

function ProductList(){
    const navigate = useNavigate();
    const [products, setProducts] = useState([])

  useEffect(()=>{
     productListHandlre()
  }, [])

   const productListHandlre=async()=>{
      let response = await fetch("http://localhost:4200/products");
      response = await response.json()
      if(response){
        setProducts(response)
      }
   }

   const deleteProduct=async(id)=>{
        let result = await fetch("http://localhost:4200/product/"+id, {
            method:'delete'
        })
        result = await result.json()
        if(result){
            productListHandlre()
        }
   }

   const updateHandler=(id)=> {
      navigate("/update/"+id)
   }

    return(
        <div className='product-list'>
            <h1>Product List</h1>
            <ul className='list-head'>
                <li>S No.</li>
                <li>Product Name</li>
                <li>Price</li>
                <li>Category</li>
                <li>Company</li>
                <li>Operation</li>
            </ul>
            {products && products.map((product, index)=> (
             <ul key={product._id}>
                <li >{index+1}</li>
                <li>{product.name}</li>
                <li>{product.price}</li>
                <li>{product.category}</li>
                <li>{product.company}</li>
                <li><button onClick={()=>deleteProduct(product._id)}>Delete</button> <button onClick={()=>updateHandler(product._id)}>Update</button></li>
            </ul> 
            ))}
        </div>
    )
}
export default ProductList;