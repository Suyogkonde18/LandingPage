const express = require("express");
const { addUser, getUsers, getUserById, updateUser, deleteUser } = require("../controllers/userController");

const router = express.Router();

// CRUD Routes
router.post("/", addUser);            
router.get("/", getUsers);            
router.get("/:id", getUserById);     
router.put("/:id", updateUser);       
router.delete("/:id", deleteUser);    

module.exports = router;
