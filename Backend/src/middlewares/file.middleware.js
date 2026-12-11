const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 3 * 1024 * 1024 // 3MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            return cb(null, true)
        }
        const error = new Error("Only PDF files are allowed.")
        error.statusCode = 400
        return cb(error, false)
    }
})


module.exports = upload