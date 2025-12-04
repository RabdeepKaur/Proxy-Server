const express = require('express');
const router = express.Router();
const needle =require('needle');
const apicahce=require('apicache');

//initialize cache
let cache=apicahce.middleware;

const API_BASE_URL=process.env.API_BASE_URL || 'https://api.example.com';
const API_KEY_NAME=process.env.API_KEY || 'your_default'
const API_KEY_VALUE=process.env.API_KEY_VALUE || 'your_default_value';

router.get('/',cache ('2 minutes'),async(res,req)=>{
    try{
        //url serch params
        const params=new URLSearchParams({
[API_KEY_NAME]:API_KEY_VALUE,
...url.parse(req.url,true).query
        })
    const apiUrl=await needle('get',`${API_BASE_URL}?${params}`);
    const data=apiUrl.body;
    res.json(data);
    }catch(error){
console.error('Error fetching data from external API:',error);
res.status(500).json({error:'Failed to fetch data from external API'});
    }
})


//export the api router 
module.exports=router;
