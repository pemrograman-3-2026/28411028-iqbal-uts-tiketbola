import express from "express"
import {
    registerUser,
    loginUser,
    getUser,
    updateUser,
    deleteUser
} from "../controller/user.controller.js"

const router = express.Router()

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/", getUser)
router.put("/:id", updateUser)
router.delete("/:id", deleteUser)

export default router