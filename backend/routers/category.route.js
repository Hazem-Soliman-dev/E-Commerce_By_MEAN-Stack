const express = require("express");
const categoryController = require("../controllers/category.controller");
const auth = require("../utils/auth");

const router = express.Router();

router.get("/", categoryController.getCategories);
router.get("/:id", categoryController.getCategoryById);
router.post("/", auth.adminMW, categoryController.createCategory);
router.put("/:id", auth.adminMW, categoryController.updateCategory);
router.put("/status/:id", auth.adminMW, categoryController.changeStatus);
router.delete("/:id", auth.adminMW, categoryController.deleteCategory);

module.exports = router;
