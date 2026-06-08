const { spawn } = require("child_process");
const fs=require("fs");
const path=require("path");
const File=require("../models/File");
const {uploadToS3}=require("../utils/s3")
exports.compressFile=async (req,res)=>{
    try
    {    if (!req.file)
            return res.status(400).json({message:"file not upploaded"});
        const inPath=path.resolve(req.file.path)
        const outPath=inPath+".huff";


        const huffman=spawn("./a.exe", [
            "c", inPath, outPath
        ]);

        huffman.on("error",()=>{
            fs.unlinkSync(inPath);
            return res.status(500).json({message:"statement not executed"});
        })
        huffman.on("close",async (code)=>{
            if (code!=0)
            {
                fs.unlinkSync(inPath);
                return res.status(500).json({message:"compression failed"});
            }
            const originalSize=req.file.size;
            const newSize=fs.statSync(outPath).size;
            const compressionRatio=100*((originalSize-newSize)/originalSize);
            const s3Key = `users/${req.user.id}/${Date.now()}-${path.basename(outPath)}`;
            const url=await uploadToS3(outPath,s3Key);

            await File.create({
                userId:req.user.id,
                fileUrl:url,
                operation:"compress",
                originalName:req.file.originalname,
                savedName:path.basename(outPath),
                originalSize:originalSize,
                compressedSize:newSize,
                compressionRatio:compressionRatio
            })

            res.json({message:"file compressed",downloadUrl:url});
            fs.unlinkSync(inPath);
            fs.unlinkSync(outPath);
        })
    }
    catch(error){
        return res.status(500).json({message:"Server error"})
    }
}

exports.decompressFile=async(req,res)=>{
    try
    {
        if (!req.file)
            return res.status(400).json({message:"file not upploaded"});
        const inPath=path.resolve(req.file.path);
        const outPath=inPath.replace(/\.huff$/,"");

        const huffman=spawn('./a.exe',[
            'd',inPath,outPath
        ])
        huffman.on("error",()=>{
            fs.unlinkSync(inPath);
            return res.status(500).json({message:"statement not executed"});
        })
        huffman.on("close",async (code)=>{
            if (code!=0){
                fs.unlinkSync(inPath);
                return res.status(500).json({message:"decompression failed"})
            }
            const originalsize=req.file.size;
            const newSize=fs.statSync(outPath).size;
            const s3Key = `users/${req.user.id}/${Date.now()}-${path.basename(outPath)}`;
            const url=await uploadToS3(outPath,s3Key);
            await File.create({
                userId:req.user.id,
                fileUrl:url,
                operation:"decompress",
                originalName:req.file.originalname,
                savedName:path.basename(outPath),
                originalSize:originalsize,
                compressedSize:newSize,
                compressionRatio:null,

            })
            res.json({message:"file decompressed",downloadUrl:url});
            fs.unlinkSync(inPath);
            fs.unlinkSync(outPath);
        })
    }
    catch(error){
        return res.status(500).json({message:"Server error"})
    }
}

exports.getUserHistory=async(req,res)=>{
    try
    {
        const hist=await File.find({userId:req.user.id}).sort({date:-1}).select("-__v");
        res.json(hist);
    }
    catch(error)
    {
        res.status(500).json({message:"server error"});
    }
}