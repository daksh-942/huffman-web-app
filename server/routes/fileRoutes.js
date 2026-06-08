const express=require("express")
const router=express.Router();

const authmiddle=require("../middleware/authMiddleware");
const filemiddle=require("../middleware/uploadMiddleware");
const {compressFile,decompressFile,getUserHistory} =require("../controllers/fileController");

router.post("/compress",authmiddle,filemiddle,compressFile);

router.post("/decompress",authmiddle,filemiddle,decompressFile);

router.get("/history",authmiddle,getUserHistory);

module.exports=router;