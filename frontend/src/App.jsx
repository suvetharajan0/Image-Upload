import React, { useState } from 'react'
import './App.css'
import BrowseFile from './assets/browse.png'
import Placeholders from './assets/image.png'
import axios from 'axios'

const App = () => {
  const [files,setFiles]=useState([]);
  const [preview,setPreview]=useState([])
  const [message,setMessage]=useState("")
  const [isUploadAttempted,setIsUploadAttempted]=useState(false)
  const [uploading,setUploading]=useState(false)
  const [uploadProgress,setUploadProgress]=useState(0)
  const [isError,setIsError]=useState(false)

  const handleFileChange=(e)=>{
     const selectedFiles=Array.from(e.target.files);
     setFiles(selectedFiles);
     setPreview(selectedFiles.map((file)=>URL.createObjectURL(file)))
  }
  const handleRemoveFile=(index)=>{
     const updatedFiles=files.filter((_,i)=>i !== index);
     const updatedPreviews=preview.filter((_,i)=>i !== index);
     URL.revokeObjectURL(preview[index]);
     setFiles(updatedFiles);
     setPreview(updatedPreviews)
  }

const handleUpload=async()=>{
  if(files.length===0){
    setMessage("No files selected to upload")
    setIsUploadAttempted(true)
    setIsError(true)
    return
  }
  setUploading(true)
  const formData=new FormData();
  files.forEach((file)=>formData.append("images",file))
  try{
   const response=await axios.post("http://localhost:3000/upload/files",formData,{
    headers:{"content-type": "multipart/form-data"},
    onUploadProgress:(progressEvent)=>{
        const percentCompleted=Math.round((progressEvent.loaded * 100) / progressEvent.total)
        setUploadProgress(percentCompleted)
    }
   })
   setMessage(response.data.message)
   setIsError(false)
   setIsUploadAttempted(true)
  }catch(error){
   console.error(error);
   setIsUploadAttempted(true)
   setMessage(error.response?.data || "Upload Failed")
   setIsError(true)
  }
  finally{
    setUploading(false)
  }
}


  return (
    <div className='upload-container'>
      <h2>File Upload App in React</h2>
      <div className="file-input-wrapper">
        <input type="file" id='file-upload'className='file-input' multiple onChange={handleFileChange}/>
        <label htmlFor="file-upload" className='browse-btn'>Browse File
          <img src={BrowseFile} className='drop'></img>
        </label>
        <span className='file-count'>{files.length> 0 ? `${files.length} file${files.length === 1 ? "" : "s"} selected` : "No Files Selected"}</span>
      </div>
      <div className="preview-container">
        {preview.map((src,index)=>
         (<div key={index} className="preview-wrapper">
          <img src={src} alt="images"className='preview-image' />
          <button className='remove-btn' onClick={()=>handleRemoveFile(index)}>&times;</button>
        </div>   
         )       
)}
      
     </div>
       <button className='upload-button' onClick={handleUpload} disabled={uploading}>Upload Files</button>
      {uploading && 
       <div className="progress-container">
        <div className="progress-bar" style={{width:`${uploadProgress}%`}}></div><br />
        <span className='progress-text'>{uploadProgress}%</span>
        </div>}
     
          
          
       {isUploadAttempted && <p className={`message ${isError ? "error" : "success" }`}>{message}</p>}
    </div>
  )
}

export default App