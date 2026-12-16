const express = require("express");

const router = express.Router();


const {registerUser} = require("../Controller/user-service");

router.post("/create-user", registerUser);

module.exports = router;