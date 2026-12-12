const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
.then((res)=>{
    console.log("connection successfull");
})
.catch((err)=>{
    console.log(err);

});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/pr1");
};

Chat.insertMany([
    {
        from: "raghav",
        to:"unknown",
        msg:"lets play callbreak",
        created_at: new Date()

    },
    {
        from: "Steve",
        to:"victor",
        msg:"let me spend some time with peggy",
        created_at: new Date()

    },
    {
        from: "doom",
        to:"thor",
        msg:"I am doom",
        created_at: new Date()

    }


]);