const express=require("express")
const upload=require("./upload")
const path=require("path")
const multer=require("multer")
const cors=require("cors")
const app=express();
app.use(cors())
const folderLocation=path.join(__dirname,"uploads");
app.use("/uploads",express.static(folderLocation))

app.post("/upload/file", upload.single("image"),(req,res)=>{
    return res.json({message:"File Uploaded",
        data:req.file
    })
})
app.post("/upload/files" , upload.array("images",10), (req,res)=>{
    return res.json({message:"Files uploaded",
    data:req.files})
})
app.use((err,req,res,next)=>{
    if(err instanceof multer.MulterError){
        switch(err.code){
            case "LIMIT_FILE_SIZE":
                return res.status(400).send("Error File too large")
                default:
                    return res.status(400).send(`Multer Error:${err.message}`)
        }
    }
    else{
        return res.status(400).json({error:err.message});
    }
})
app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000");
});