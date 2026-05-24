const mongoose=require('mongoose')


const ProductSchema=new mongoose.Schema({
    brand:{
        type:String,
        required:true,

    },
    image:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    available:{
        type:Boolean,
        default:true
    },

})

const productModel=mongoose.model('productModel',ProductSchema)
module.exports=productModel