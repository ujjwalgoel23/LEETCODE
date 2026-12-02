const express= require('express');
const userMiddleware = require('../middleware/userMiddleware');
const {submitRouter,runCode}= express.Router();
const submitCode=require("../controllers/userSubmission");


submitRouter.post("/submit/:id",userMiddleware,submitCode);
submitRouter.post("/run/:id",userMiddleware,runCode)

module.exports= submitRouter;