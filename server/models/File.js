const mongoose=require("mongoose");

const file=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    fileUrl: {
        type: String,
        required: true
    },
    operation: {
        type: String,
        enum: ["compress", "decompress"],
        required: true
    },
    originalName:{
        type:String,
        required:true
    },
    savedName:{
        type:String,
        required:true
    },
    originalSize:{type:Number},
    compressedSize:{type:Number},
    compressionRatio: Number,
    date:{
        type:Date,
        default:Date.now
    }
})

module.exports=mongoose.model("File",file);