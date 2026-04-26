import express from "express";
import Expense from "../Models/expense.models.js";
import auth from "../Middleware/auth.middleware.js";

const router = express.Router();

router.get("/", auth, async (req,res)=>{
  const data = await Expense.find({userId:req.user.id});
  res.json(data);
});

router.post("/", auth, async (req,res)=>{
  const exp = await Expense.create({
    ...req.body,
    userId: req.user.id
  });
  res.json(exp);
});

router.delete("/:id", auth, async (req,res)=>{
  await Expense.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

export default router;