const express = require("express")
const router = express.Router()
const auth = require('../middleware/auth');
const multer = require('../middleware/multer-config');
const bookCtrl = require("../controllers/book")

router.post("/", auth, multer, bookCtrl.rezizeImage, bookCtrl.createBook )
router.put("/:id", auth, multer, bookCtrl.rezizeImage, bookCtrl.modifyBook)
router.delete("/:id", auth, bookCtrl.deleteBook)
router.get("/bestrating", bookCtrl.getBestBook)
router.get("/:id", bookCtrl.getOneBook)
router.get("/", bookCtrl.getAllBook)
router.post("/:id/rating", auth, bookCtrl.addRating)

module.exports = router