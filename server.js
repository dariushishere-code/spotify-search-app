require("dotenv").config();

const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

async function getAccessToken() {

    try {

        const response = await axios.post(
            "https://accounts.spotify.com/api/token",

            "grant_type=client_credentials",

            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },

                auth: {
                    username: process.env.SPOTIFY_CLIENT_ID,
                    password: process.env.SPOTIFY_CLIENT_SECRET
                }
            }
        );

        return response.data.access_token;
    } catch (error) {

        console.error("Error Message:", error.message);

        if (error.response) {
            console.error("Spotify Response:", error.response.data);
        } else {
            console.error("Full Error:", error);
        }
    }
}

app.get("/", (req,res)=>{

    res.sendFile(__dirname+"/public/index.html");

});

app.get("/api/test",(req,res)=>{

    res.json({

        success:true,

        message:"Welcome To Spotify Search",

        developer:"Alireza",

        version:"1.0"

    });

});

app.get("/api/token", async (req, res) => {

    const token = await getAccessToken();

    res.json({
        token: token
    });

});

app.listen(PORT,()=>{

    console.log(`Server Running On http://localhost:${PORT}`);

});