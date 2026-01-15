
const express = require('express')
require("./db/config")
const User = require('./db/User');
const Product = require("./db/Product");
const cors = require('cors');

const app = express();
app.use(express.json())
app.use(cors());


 // 1st post API for Signup user
app.post("/register", async(req, res)=>{
    console.log(req.body)
    let user = new User(req.body)
    let result = await user.save();
    result = result.toObject();
    delete result.password;
    res.send(result)
})

    //2nd API for login with post method
app.post('/login', async(req, res)=>{
    if(req.body.email && req.body.password){
       let user = await User.findOne(req.body).select("-password")
       if(user){
           res.send(user)
       }else {
           res.send({result: "No user found"})
       }  
    } else {
         res.send({result: "No user found"})  
    }
}) 

  //3re post API for adding Product 
app.post("/add-product", async(req, res)=>{
    console.log(req.body);
    let product =  new Product(req.body)
    let result = await product.save();
    res.send(result)
})

  //4th get API for fetching products
app.get("/products", async(req, res)=> {
    let products = await Product.find()
    if(products.length > 0){
        res.send(products)
    }else {
        res.send({result:"No products found"})
    
    }
})

    //5th Delete api 
app.delete("/product/:id", async(req, res)=>{
    const result = await Product.deleteOne({_id: req.params.id})
    res.send(result)
})

  //6th get API for getting value for update. 
app.get("/product/:id", async(req, res)=> {
    let result = await Product.findOne({_id:req.params.id})
    if(result){
        res.send(result)
    }else {
        res.send({result:"Result not found"})
    }
})
    // 7th put API for updateing product
app.put("/product/:id", async(req, res)=>{
    let result = await Product.updateOne({_id:req.params.id}, {$set: req.body})
    if(result){
        res.send(result)
    } else {
        res.send({result:"result not found"})
    }
})

app.listen(4200)