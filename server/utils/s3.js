const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const fs = require("fs");

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY
    }
});

exports.uploadToS3 = async (filePath, key) => {
    const fileStream = fs.createReadStream(filePath);

    const params = {
        Bucket: process.env.S3_BUCKET,
        Key: key,
        Body: fileStream
    };

    await s3.send(new PutObjectCommand(params));

    return `https://${process.env.S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
};
