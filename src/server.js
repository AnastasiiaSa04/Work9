import express from "express"
import cors from "cors"

import notFoundHandler from "./middlewares/notFoundHAndler.js"
import errorHandler from "./middlewares/errorHandler.js"

import usersRouter from "./routes/users.router.js"
import { adminRouter } from "./routes/admin.router.js"


const startServer = () => {
    const app = express()

    app.use(cors())
    app.use(express.json())

    app.use("/api/users", usersRouter)

    app.use("/api/admin", adminRouter)

    app.use(notFoundHandler)
    app.use(errorHandler)


    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => console.log(`Server running on ${port} port`))
}

export default startServer