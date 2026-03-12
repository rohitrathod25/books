// let make a server

// 1. Import the express
import express, {Express, Request, Response} from 'express'
import {config} from 'dotenv'
import cors from "cors"
import { connectDb } from './utils/db'
import routes from './routes'
// 2. Initialize the express
const app: Express = express()

config()
// 3. create a port
const port = process.env.PORT || 8080

// DB Connection
connectDb()

// MIddleware
app.use(cors({
   origin : process.env.HOST_URL || "*"
   // origin matlab mere request kahase ani chahiye
}))

// app.use("/api/books", bookRouter)
app.use("/api", routes)

// GET POST PUT PATCH DELETE
// Basic Endpoint

app.get("/", (req: Request, res: Response) => {
   // res.send("Heloo World jiii!");
   res.json({success:true, message: "Heloo bhosidike"})
})

// 4. listen a port
app.listen(port,() => console.log(`Server running on port ${port}`))