const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    jobId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"jobs"
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    email:String,
    jobTitle:String,
    status:{
        type:String,
        default:"pending"
    }
});

module.exports = mongoose.model("applications",applicationSchema);