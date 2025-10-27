const cloudinary = require('cloudinary').v2;
const { Public } = require('@mui/icons-material');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.Cloud_Name,
       api_key: process.env.Cloud_API_Key,
    api_secret: process.env.Cloud_API_Secret
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wanderlust_DEV',
        allowedFormats: ["png", "jpg", "jpeg", "pdf"],
    },
});

module.exports = {
    cloudinary,
    storage
};