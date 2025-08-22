const { default: mongoose } = require("mongoose");

const  userSchema= new mongoose.Schema ({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique:true,
        required: true,
    },
    password: {
        type: String,
        required:true,
        select: false,
    },
    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student", //as per declare in enum
    },
})
const User =mongoose.model ( "User", userSchema);
module.exports = User;