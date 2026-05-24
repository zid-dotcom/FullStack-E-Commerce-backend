const express=require('express')

const Authmiddleware=require('../middlewares/AuthUserMiddlewares')
const AuthAdminMiddleware=require('../middlewares/adminAuthmiddleware')
const usercontroller=require('../controllers/usercontrollers')
const admincontroller=require('../controllers/admincontrollers')
const upload=require('../middlewares/multer')
const router=express.Router()









 
// user router 

router.post('/register',usercontroller.userRegister)
router.post('/login',usercontroller.userLogin)
router.get('/getuserprofile',Authmiddleware,usercontroller.getUserProfile)
router.put('/updateprofile',upload.single('image'),Authmiddleware,usercontroller.updateUserprofile)
router.get('/listproducts',usercontroller.getAllProducts)
router.post('/book',Authmiddleware,usercontroller.createBooking)
router.get('/getbookings',Authmiddleware,usercontroller.myBookings)
router.put('/cancelbooking',Authmiddleware,usercontroller.CancelBooking)
router.delete('/deleteuserbooking/:id',Authmiddleware,usercontroller.deleteUserBooking)
router.post('/payment',Authmiddleware,usercontroller.paymentRazerpay)
router.post('/verifypayment',Authmiddleware,usercontroller.verifyrazorpay)



// admin routes 

router.post('/addproducts',AuthAdminMiddleware,upload.single('image'),admincontroller.addproductsApi)
router.post('/adminlogin',admincontroller.adminLogin)
router.get('/list',AuthAdminMiddleware,admincontroller.getAllproducts)
router.get('/get/:id',AuthAdminMiddleware,admincontroller.getProductbyId)
router.put('/edit/:id',upload.single('image'),AuthAdminMiddleware,admincontroller.updateproductbyId)
router.delete('/delete/:id',AuthAdminMiddleware,admincontroller.DeleteproductbyId)
router.get('/listbookings',AuthAdminMiddleware,admincontroller.ListAllBookings)
router.delete('/deletebooking/:id',AuthAdminMiddleware,admincontroller.deleteBooking)





module.exports=router  
