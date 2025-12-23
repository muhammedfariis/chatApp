
import dotenv from "dotenv"
dotenv.config()
import express from "express"
import http from "http"
import authroute from "../backend/routers/authRoute.js"
import chatRoute from "../backend/routers/chatRoute.js"
import spinner from "./design/ora.js"
import cors from "cors"
import database from "../backend/config/database.js"
import {Server} from "socket.io" 
import sockets from "../backend/sockets/chatSocket.js"
import user from "./routers/userRoute.js"


// ports and servers creating

const app = express()
database()

// using middlewares 

app.use(cors())
app.use(express.json())
app.use("/api/authentication" , authroute)
app.use("/api/chat" , chatRoute)
app.use("/api/users" , user)

// settupping automatic server 

const server = http.createServer(app)

const io = new Server(server ,{
    cors : {
      origin : "*"
    }
})

io.on("connection" , (socket)=>{
    console.log("user connected :", socket.id);
    sockets(socket,io)
})

// starting server  

server.listen(process.env.PORT,()=>{
    console.log("SERVER RUNNING...");
    
    spinner.start()

})