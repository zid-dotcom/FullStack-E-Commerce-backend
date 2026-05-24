
const mongoose=require('mongoose')







const BookingSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true
    },
    proctId: {
      type: String,
      required: true
    },
    userData: {
      type: Object,
      required: true
    },
    ProductData: {
      type: Object,
      required: true
    },
    quantity: {
      type: Number,
      default: 1
    },

    amount: {
      type: String,
      required: true
    },
    cancelled: {
      type: Boolean,
      default: false
    },
    payment: {
      type: Boolean,
      default: false
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
)



const BookingModel=mongoose.model('BookingModel',BookingSchema)
module.exports=BookingModel


