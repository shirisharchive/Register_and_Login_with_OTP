const express = require("express");
const authRouter = require("./auth.routes");
const router = express.Router();

router.use(authRouter)



module.exports=router;