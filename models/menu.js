const mongoose = require("mongoose");

//define the menu schema
const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: { 
    type: String,
    required: true,
    enum: ["Appetizer", "Main Course", "Dessert", "Beverage"]   
  }
})

//create a model for the menu schema
const menu = mongoose.model("Menu", menuSchema);

//export the menu model
module.exports = menu;