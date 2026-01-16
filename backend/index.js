
const express = require('express')
require("./db/config")
const User = require('./db/User');
const Product = require("./db/Product");
const cors = require('cors');
const Jwt = require('jsonwebtoken')

const app = express();
app.use(express.json())
app.use(cors());
const jwtKey = 'e-commerce';


 // 1st post API for Signup user
app.post("/register", async(req, res)=>{
    console.log(req.body)
    let user = new User(req.body)
    let result = await user.save();
    result = result.toObject();
    delete result.password;
        Jwt.sign({result}, jwtKey, {expiresIn:"2h"}, (error, token)=>{
        if(error){
        res.send({result:"something went wrong, Please try after some time!"})
        }
        res.send({result, auth: token})
        })
})

    //2nd API for login with post method
app.post('/login', async(req, res)=>{
    if(req.body.email && req.body.password){
       let user = await User.findOne(req.body).select("-password")
       if(user){
           Jwt.sign({user}, jwtKey, {expiresIn:"2h"}, (error, token)=>{
            if(error){
                res.send({result:"something went wrong, Please try after some time!"})
              }
              res.send({user, auth: token})
           })

       }else {
           res.send({result: "No user found"})
       }  
    } else {
         res.send({result: "No user found"})  
    }
}) 

  //3re post API for adding Product 
app.post("/add-product",verifyToken, async(req, res)=>{
    console.log(req.body);
    let product =  new Product(req.body)
    let result = await product.save();
    res.send(result)
})

  //4th get API for fetching products
app.get("/products",verifyToken, async(req, res)=> {
    let products = await Product.find()
    if(products.length > 0){
        res.send(products)
    }else {
        res.send({result:"No products found"})
    
    }
})

    //5th Delete api 
app.delete("/product/:id", verifyToken, async(req, res)=>{
    const result = await Product.deleteOne({_id: req.params.id})
    res.send(result)
})

  //6th get API for getting value for update. 
app.get("/product/:id", verifyToken, async(req, res)=> {
    let result = await Product.findOne({_id:req.params.id})
    if(result){
        res.send(result)
    }else {
        res.send({result:"Result not found"})
    }
})
    // 7th put API for updateing product
app.put("/product/:id", verifyToken, async(req, res)=>{
    let result = await Product.updateOne({_id:req.params.id}, {$set: req.body})
    if(result){
        res.send(result)
    } else {
        res.send({result:"result not found"})
    }
})
   //8th get search API for products
app.get("/search/:key",verifyToken, async(req, res)=>{
    let result = await Product.find({
        "$or": [
            {name:{$regex: req.params.key}},
            {price:{$regex: req.params.key}},
            {company: {$regex: req.params.key}},
            {category:{$regex: req.params.key}}
        ]
    })
    if(result.length > 0){
        res.send(result)
    }else {
        res.send({result:"No result found"})
    }
})


function verifyToken(req, res, next){
    let token = req.headers['authorization']
    if(token){
        token = token.split(" ")[1];
        Jwt.verify(token, jwtKey,(error, valid)=>{
        if(error){
          res.status(401).send({result: "Please provide a valid token"});
        }else {
             next()
        }

        })
    }else {
        res.status(403).send({result: "Please add token with header"});
    }

}

app.listen(4200)