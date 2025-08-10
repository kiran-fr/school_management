const express = require('express')
require('dotenv').config()
const schoolRoutes = require('./routes/schoolRoutes')

const app = express()
const PORT = process.env.PORT

app.use(express.json())

// routes
app.use('/api',schoolRoutes)
app.get('/',(req,res)=>{
    res.send("School management api running")
})

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})