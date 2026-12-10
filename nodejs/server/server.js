import express from "express"
import cors from "cors"
import userRouter from "./routes/user.js"

const server = express();
const PORT = process.env.PORT || 8000

server.use(cors())

server.get("/",(req,res) => {
    res.json({"success": "rnning"})
})
server.use("/user",userRouter)

server.listen(PORT, () => {
    console.log("Server is running on port :",PORT)
})