const express = require('express')

const expressProxyServer = require('express-http-proxy')


const app =  express()

app.use('/users', expressProxyServer('http://localhost:3001'))
app.use('/captain', expressProxyServer('http://localhost:3002'))
app.use('/ride', expressProxyServer('http://localhost:3003'))

app.listen(3000, ()=>{
    console.log('Gateway is running on PORT : 3000');
    
})