import express from "express"
import {
    createPemesanan,
    getPemesanan,
    updatePemesanan,
    deletePemesanan
} from "../controller/pemesanan.js"

const router = express.Router()

router.post("/", createPemesanan)
router.get("/", getPemesanan)
router.put("/:id", updatePemesanan)
router.delete("/:id", deletePemesanan)

export default router