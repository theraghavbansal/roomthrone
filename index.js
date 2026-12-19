const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const Chat = require("./models/chat");

const port = 8000;

const app = express();

app.use(express.urlencoded({extended:true}));
app.set("view engine" , "ejs");
app.set("views", path.join(__dirname , "views"));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));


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

// let chat1 = new Chat({
//     from:"Rohan",
//     to:"neha",
//     msg:"lagaan work is done",
//     created_at:new Date()
    
// });

// chat1.save()
// .then((res)=>{
//     console.log(res);
// });

//INDEX ROUTE

app.get("/chats", async (req,res)=>{
    let chats = await Chat.find();
    
    res.render("index.ejs", {chats});
})


app.get("/", (req,res)=>{
    res.redirect("/chats");
})

//Create Route
app.get("/chats/new", (req,res)=>{
    res.render("new.ejs");
});

app.post("/chats", (req,res)=>{
    let {from , msg, to} = req.body;
    Chat.insertOne({
        from: req.body.from,
        to: req.body.to,
        msg : req.body.msg,
        created_at:Date()
    });
    
    res.redirect("/chats");
});

//UPDATE ROUTE

app.get("/chats/:id/edit", async(req,res)=>{
    let {id}= req.params;
    let chat =  await Chat.findById(id);
    
    res.render("edit.ejs", {chat});
});

app.put("/chats/:id", async(req,res)=>{
    let {id} = req.params;
    let {newMsg} = req.body;

    let updatedChat =  await Chat.findByIdAndUpdate(id ,{msg:newMsg} , {runValidators: true}, {new:true});
    res.redirect("/chats");

});

//DELETE ROUTE

app.delete("/chats/:id/delete", async(req,res)=>{
    let {id} = req.params;
   await Chat.findByIdAndDelete(id, {runValidators:true});
    res.redirect("/chats");
});

app.listen(port, ()=>{
    console.log(`app is live on${port}`);
})