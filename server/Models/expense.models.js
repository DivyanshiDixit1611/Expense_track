import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  userId: String,
  amount: Number,
  category: String,
  description: String,
  date: Date
});

export default mongoose.model("Expense", expenseSchema);