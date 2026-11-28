const express= require('express');
const userMiddleware = require('../middleware/userMiddleware');
const submitRouter= express.Router();


submitRouter.post("/submit/:id",userMiddleware,userSubmission);