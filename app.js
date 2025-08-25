const express = require("express");
const app = express();
const dotenv = require("dotenv");
const weatherServices = require("./services/weatherServices");
const PORT = process.env.PORT || 3000;
dotenv.config();

app.get("/weather", async (req,res)=>{
    const city = req.query.city;
    if(!city)
        return res.status(400).json({error : "city is required!"});

    try{
        const data = await weatherServices.getWeatherByCity(city);
        res.json(data);
    }catch(err){
        res.status(500).json({error : "error fetching weather"});
    }
});


app.listen(PORT,()=>{
    console.log(`port is running on ${PORT}`);
})