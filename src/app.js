//setup
require("dotenv").config();
const express=require("express");
const app=express();

const notFound=require("./middlewares/notFound");
const errorHandler=require("./middlewares/errorHandler")

//handlewares
app.use(express.json());
app.use(require("morgan")("dev"));
app.get("/api/health",(req,res)=> res.status(200).json("Server is Healthy"));
app.use("/api/users",require("./routes/users.route"));
app.use("/api/posts",require("./routes/posts.route"));
app.use("/api/comments",require("./routes/comments.route"));

app.use(errorHandler)
app.use(notFound);

//port
const PORT=process.env.PORT;
//mongodb_url
const MONGODB_URL=process.env.MONGODB_URL;

//mongoose
const mongoose=require("mongoose");

//listen
mongoose.connect(MONGODB_URL)
.then(()=>{
    console.log("Connected with MONGODB Successfully");
    app.listen(PORT,()=>{
        console.log(`Server is running successfully on http://localhost:${PORT}`);
    })
})
.catch(err=>{
    console.log("Error MONGODB",err.message);
})


