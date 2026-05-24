require('dotenv').config()

const express = require('express')
const cors = require('cors')
require('./connect/db')



const server = express()
const router = require('./routes/router')
const connectcloudinary = require('./config/cloudinary')
server.use(cors())
server.use(express.json())
server.use(router)
server.use('/api/cart', require('./routes/cartRouter'))

connectcloudinary()


const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
    console.log(`server is running at : ${PORT}`);

})


