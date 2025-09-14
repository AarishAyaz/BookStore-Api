require('dotenv').config()
const express = require('express')
const connectToDb = require('./database/db')
const bookRoutes = require('./routes/books-route')

const app = express();
const PORT = process.env.PORT || 3000;

//connecting database
connectToDb();

//middleware -> express
app.use(express.json());

//book routes here
app.use('/api/books', bookRoutes)

//PORT connection
app.listen(PORT, ()=>{
    console.log(`Server is now running on ${PORT}`)
})