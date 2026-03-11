const express = require("express");
const router = express.Router();
const job=require("../scheme/jobdes");
router.get("/job-desp",async(req,res)=>
{
    try{
        const jobs=await job.find();
        res.json(jobs)
    }
    catch(err){
        res.status(500).json({message:"server error"})
    }
});
module.exports=router;