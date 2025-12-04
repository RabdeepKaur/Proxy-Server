const express= require('express');
const cors=require('cors');
require('dotenv').config();
const ratelimit=require('express-rate-limit');


const PORT=process.env.PORT || 3000;
//EXPRESS APP
const app=express();

//middleware for ratelimit
const limiter=ratelimit({
    windowMs:15*60*1000,//15 minutes also reset time
max:5 
})
app.use(limiter);
app.set('trust proxy',1);

//set satci fodler load the fontend fodler 
app.use(express.static('public'));

//ROUTES
//api routes from router folder
app.use('/api', require('./routes/indexroutes'));

//CORS 
app.use(cors());

app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));