const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
.then(()=>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err)
});
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp")
}
let allChats=([
    {
    from:"nandini",
    to:"sneha",
    msg:"send me the password",
    created_at:new Date()
    },
      {
    from:"sonakshi",
    to:"prachi",
    msg:"send me your room password",
    created_at:new Date()
    },
      {
    from:"ashmita",
    to:"gungun",
    msg:"please come back",
    created_at:new Date()
    },
      {
    from:"raj",
    to:"aman",
    msg:"go there",
    created_at:new Date()
    },
      {
    from:"sonam",
    to:"rahul",
    msg:"give me the notebook",
    created_at:new Date()
    },
      {
    from:"rohit",
    to:"muskan",
    msg:"yo are my sister",
    created_at:new Date()
    }
]);
Chat.insertMany(allChats);