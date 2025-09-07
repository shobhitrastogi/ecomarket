const connection = require('./db/db')
const express = require('express')
const instanceRoutes = require('./routes/instanceRoute')
const app = express()
app.use(express.json())

connection.getConnection((err)=>{
    if(err){
        console.log('database is not connected');
    }else{
        console.log('database is  connected ');
        
    }
})


app.get('/',(req,res)=>{
    res.send('hi')
})
app.use('/instance',instanceRoutes)
app.listen(3000,(req,res)=>[
    console.log('server is running')
])