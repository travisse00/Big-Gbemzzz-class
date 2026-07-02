require("dotenv").config();
const express = require("express");
const cors = require("cors")
const app = express();
const connectDB = require("./config/database");
const Product = require("./model/productModel");
const productRoutes = require("./routes/productRoutes")
const authRoutes = require("./routes/authRoutes")
const path = require("path")


connectDB();

const PORT = process.env.PORT || 5001;

//middleware
app.use(cors())
app.use(express.json())


// app.use(cors({
//   origin:"*"
// }))
//middleware structure
//(req,res,next)

const logger = (req,res,next)=>{
  console.log(`Date: ${new Date().toISOString()}- Method: ${req.method}-URL: ${req.url}`)
  next()
}

app.use(logger)

// app.use((req,res,next)=>{
//   res.status(404).sendFile(__dirname + "/public/404.html")
//   next()
// })
app.use(express.static(path.join(__dirname,'public')));
//product routes

app.use("/api/products", productRoutes)

app.use("/api/auth", authRoutes)

// to generate random jwt token use > require("crypto").randomBytes(64).toString("hex")
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
