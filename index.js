const express=require('express');
//this is like express is a stuff which has a lot of things in it which can be used by us later on so we are just including it in our code 
const app=express();//by this line we are initializing a app by express

const port=3000;//defining a port number

app.get('/',(req,res)=>{
    res.send('Hello World!');//this line is used to send a response to the client when they hit the root route
});
//this is a route handler for the root route '/'. When a GET request is made to this route, the callback function is executed which sends 'Hello World!' as a response to the client.

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})//this line is used to make our server listen on a particular port and the callback function will run when the server starts successfully

