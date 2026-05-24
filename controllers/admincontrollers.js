
const productmodel = require('../models/productmodel')
const cloudinary = require('cloudinary').v2
const jwt = require('jsonwebtoken')
const productModel=require('../models/productmodel')
const BookingModel=require('../models/bookingmodel')


// Api for admin to add products

  



exports.addproductsApi = async (req, res) => {
    try {
        const { brand, category, price, description } = req.body
        const imageFile = req.file
        console.log(imageFile);

      
        if(!brand||!category||!price||!description){
            return res.status(406).json('please fill all fields')
        }

          if(!imageFile){
            return res.status(406).json('image is not selected')
        }



        const imageupload = await cloudinary.uploader.upload(imageFile.path)
        const imageUrl = imageupload.secure_url

        const products = new productmodel({ brand, category, price, description, image: imageUrl })
        await products.save()
        res.status(200).json(products)






    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }
}

 

// Api for admin login


exports.adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        if (email == process.env.Admin_Email && password == process.env.Admin_password) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET)
            res.status(200).json({ token: token })



        }
        else{
            res.status(406).json('invalid credentials')
        }

    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }

 

}




// Api  for admin to see all products 


exports.getAllproducts=async(req,res)=>{
    try{
        const listproducts=await productModel.find()
        res.status(200).json(listproducts)

    }
    catch(err){
        console.log(err);
        
    }
}



// api to get products individually


exports.getProductbyId=async(req,res)=>{
    try{
        const {id}=req.params
        const productsbyId=await productModel.findById(id)
        res.status(200).json(productsbyId)

    }
    catch(err){
        console.log(err);
        res.status(406).json(err)

        
    }
}



// api for admin for edit products


exports.updateproductbyId=async(req,res)=>{
    try{
        const {id}=req.params
        const {brand,description,category,price}=req.body
        const imageFile=req.file
        

        await productModel.findByIdAndUpdate(id,{brand,description,category,price})

        // image upload to cloudinary
        if(imageFile){
            const imageupload=await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
            const imageUrl=imageupload.secure_url
            await productModel.findByIdAndUpdate(id,{image:imageUrl})
        }

        res.status(200).json("product updated successfully")

        

        


    }
    catch(err){
        console.log(err);
        res.status(406).json(err)
        
    }

}





// Api fro admin to delete  existing products

exports.DeleteproductbyId=async(req,res)=>{
    try{
        const {id}=req.params
        const response =await productModel.findByIdAndDelete(id)
        res.status(200).json(response)


    }
    catch(err){
        console.log(err);
        res.status(406).json(err)
        
    }
}



// api for admin to see all orders


exports.ListAllBookings=async(req,res)=>{
    try{
        const list =await BookingModel.find()
        res.status(200).json(list)

    }
    catch(err){
        console.log(err);
        res.status(406).json(err)
        
    }
    }


// Api for admin to delete an order
exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await BookingModel.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Order deleted successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
}
