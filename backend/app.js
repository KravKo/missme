import express, { json } from 'express'
import AuthRoutes from './Routes/url.js'
import connectDb from './auth/db.js'


const PORT = 8888;
const app = express();

app.use(express.json());

connectDb();

app.listen(PORT, ()=>{
    console.log(`server started at the port http://localhost:${PORT}`)
})

app.use('/api/auth/', AuthRoutes)