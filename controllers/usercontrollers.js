const userModel = require('../models/usermodel')
const validator = require('validator')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cloudinary = require('cloudinary').v2
const productModel = require('../models/productmodel')
const BookingModel = require('../models/bookingmodel')
const razorpay = require('razorpay')










   

// user Login Api


exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        const existingUser = await userModel.findOne({ email })

        if (!existingUser) {
            return res.status(406).json('Invalid email')
        }


        // comparing password

      
        

        const isMatch = await bcrypt.compare(password, existingUser.password)

        if (!isMatch) {
            return res.status(406).json('Invalid password')



        }


        // generate token 

        const token = jwt.sign({ userId: existingUser._id }, process.env.JWT_SECRET)

        res.status(200).json({ token: token, userName: existingUser.name })




             
           





    }
    catch (err) {
        console.log(err);
        res.status(401).json(err)

    }
}


 

// user register Api

exports.userRegister = async (req, res) => {
    try {
        const { email, password, name } = req.body

        if (!email || !password || !name) {
            return res.status(406).json('please fill all fields')

        }

        // validating user email

        if (!validator.isEmail(email)) {
            return res.status(406).json('please enter valid email ')

        }

        // validating strong password

        if (password.length < 8) {
            return res.status(406).json('password must be minimum 8 characters ')



        }

        // checking existing user

        const existinguser = await userModel.findOne({ email })
        if (existinguser) {
            return res.status(406).json("user with this email id already existing please try another one!!")
        }


        // hashing password

        const salt = await bcrypt.genSalt(10)
        const hashedpassword = await bcrypt.hash(password, salt)



        const NewUser = new userModel({ name, email, password: hashedpassword })

        await NewUser.save()
        res.status(200).json(NewUser)








    }
    catch (err) {
        console.log(err);
        res.status(401).json(err)

    }
}



// Api for get userprofile


exports.getUserProfile = async (req, res) => {
    try {

        const userId = req.payload
        const userprofileData = await userModel.findById(userId).select('-password')
        res.status(200).json(userprofileData)







    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }
}


// Api for update userprofile

exports.updateUserprofile = async (req, res) => {

    try {

        const userId = req.payload
        const { name, address, gender, dob, phone } = req.body
        const imageFile = req.file


        await userModel.findByIdAndUpdate(userId, { name, address, gender, dob, phone })

        // upload image to cloudinary

        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' })
            const imageURL = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId, { image: imageURL })


        }

        res.status(200).json("profile updated successfully ")







    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }

}



exports.getAllProducts = async (req, res) => {
    try {
        const listproducts = await productModel.find()
        res.status(200).json(listproducts)

    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }
}




// Api for the users for booking products


exports.createBooking = async (req, res) => {
    try {
        const userId = req.payload
        const { proctId } = req.body

        // accessing productData

        const ProductData = await productModel.findById(proctId)
        if (!ProductData) {
            return res.status(406).json('product not found')
        }

        if (!ProductData.available) {
            return res.status(406).json('Product not found')



        }





        // accessing userData

        const userData = await userModel.findById(userId)





        const BookingData = {
            userId,
            proctId,
            ProductData,
            userData,
            amount: ProductData.price

        }





        const newBooking = new BookingModel(BookingData)
        await newBooking.save()
        res.status(200).json("Appointment Booked successfully")











    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }
}



// Api for getting my bookings as user specific


exports.myBookings = async (req, res) => {

    try {
        const userId = req.payload
        const booking = await BookingModel.find({ userId }).sort({ createdAt: -1 })
        res.status(200).json(booking)

    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }

}







// Api for user to cancel the booking



exports.CancelBooking = async (req, res) => {
    try {
        const userId = req.payload
        const { bookingId } = req.body
        const Booking = await BookingModel.findById(bookingId)



        // checking ownership

        if (Booking.userId !== userId) {
            return res.status(406).json("Not authorized user")
        }


        // Avoid double cancell

        if (Booking.cancelled) {
            return res.status(406).json('Already cancelled')
        }


        Booking.cancelled = true
        await Booking.save()
        res.status(200).json("Appointment cancell succesfully")





    }
    catch (err) {
        console.log(err);
        res.status(406).json(err)

    }
}

// Api for user to permanently delete a booking
exports.deleteUserBooking = async (req, res) => {
    try {
        const userId = req.payload;
        const { id } = req.params;
        const booking = await BookingModel.findById(id);

        if (!booking) {
            return res.status(404).json("Booking not found");
        }

        if (booking.userId !== userId) {
            return res.status(403).json("Not authorized");
        }

        await BookingModel.findByIdAndDelete(id);
        res.status(200).json("Order removed permanently");
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
}



// Api to  make  payment  booking using razorpay

console.log("Razorpay Env Check:", {
    key_id: process.env.RAZORPAY_KEY_ID ? "Exists" : "Missing",
    key_id_val: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET ? "Exists" : "Missing"
});

const RazorpayInstances = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET


})


exports.paymentRazerpay = async (req, res) => {
    try {
        const userId = req.payload
        const { bookingId } = req.body

        const bookingData = await BookingModel.findById(bookingId)

        //  if there is no bookingData ofr booking got cancelled we are not creating paymnet

        if (!bookingData || bookingData.cancelled) {
            return res.status(404).json({ success: false, message: 'Booking cancelled or not found' })
        }


        // checking ownership
        if (bookingData.userId !== userId) {
            return res.status(403).json({ success: false, message: 'Not authorized' })
        }


        if (bookingData.payment) {
            return res.status(409).json({ success: false, message: 'Booking already completed' })

        }



        // creating options for razorpay
        // Parse amount to ensure it is a number and remove any currency symbols
        let amountValue = parseFloat(bookingData.amount.toString().replace(/[^0-9.-]+/g, ""));
        if (isNaN(amountValue)) {
            console.log("Invalid amount:", bookingData.amount);
            return res.status(400).json({ success: false, message: "Invalid booking amount" });
        }

        const options = {
            amount: Math.round(amountValue * 100),
            currency: process.env.CURRENCY || 'INR',
            receipt: bookingId

        }



        // creation of an order 
        const order = await RazorpayInstances.orders.create(options)
        res.status(200).json({ success: true, order })







    }
    catch (err) {
        console.log("Razorpay Error:", err);
        res.status(500).json({ success: false, message: err.message, error: err })



    }
}

 
 
// api for veriy payement of razorpay

exports.verifyrazorpay = async (req, res) => {
    try {

        // here razopay_order_id we get as a response from front end after creating order
        const { razorpay_order_id } = req.body
        const orderinfo = await RazorpayInstances.orders.fetch(razorpay_order_id)
        console.log(orderinfo);
        res.status(200).json(orderinfo)


        if (orderinfo.status == 'paid') {
            await BookingModel.findByIdAndUpdate(orderinfo.receipt, { payment: true })
            res.status(200).json({ success: true, orderinfo, message: "payment successfull" })
        }
        else {
            res.status(406).json({ success: false, message: 'payment failed' })
        }




    }
    catch (err) {
        console.log(err);

        res.status(406).json(err)


    }
}
