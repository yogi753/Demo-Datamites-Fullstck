const mongoose  = require('mongoose');
const expenseSchema = new mongoose.Schema({
    amount: Number,
    desc : String,  
    id: Number,
    title : String,
    price: Number,
    description: String,
    category: String,
    image: String, 
    rating: [{
        value: Number, 
        comment: String 
    }]

});
const Expense = mongoose.model('products',expenseSchema);
module.exports = Expense;