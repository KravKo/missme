import mongoose from "mongoose";

import {createHmac, randomBytes} from "node:crypto"

const UserSchema = new mongoose.Schema({
    username:{
        type: String,
        require: true
    },
    phone:{
        type: Number,
        require: true,
        unique: true
    },
    password:{
        type: String,
        require: true
    },
    salt:{
        type: String
    }
});

UserSchema.pre("save", function(next){
    const user = this;

    if(!user.isModified("password")){
        return next();
    }

    const secret = randomBytes(16).toString();

    const hashedPassword = createHmac("sha256", secret).update(user.password).digest("hex")
    this.salt = secret;
    this.password = hashedPassword;
    next();
})

const USER = mongoose.model("users", UserSchema);

export default USER;