const multer=require("multer")
const path=require("path")
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./uploads");
    },
    filename:(req,file,cb)=>{
        const extension=path.extname(file.originalname);
        const newName=`${Date.now()}${extension}`;
        cb(null,newName)
    }
});

let file_size=1*1024*1024;

const fileFilter=(req,file,cb)=>{
  const allowedTypes=/jpeg|jpg|png/;
  const isAllowed=allowedTypes.test(file.mimetype);
  if(isAllowed){
    cb(null,true);
  }
  else{
    cb(new Error("Only jpeg|jpg|png are allowed",false))
  }
}
 module.exports=multer({
    storage:storage,
    limits:{fileSize:file_size},
    fileFilter:fileFilter,
})
