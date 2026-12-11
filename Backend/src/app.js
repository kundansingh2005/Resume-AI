const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err)
    }

    if (err.name === "MulterError") {
        const message = err.code === "LIMIT_FILE_SIZE"
            ? "Resume file size must be 3MB or less."
            : err.message
        return res.status(400).json({ message })
    }

    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid resource ID." })
    }

    const statusCode = err.statusCode || err.status || 500
    return res.status(statusCode).json({
        message: err.message || "Internal server error."
    })
})


module.exports = app