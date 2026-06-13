const mongoose = require("mongoose");
//define the person schema

const PersonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number
  },
  work: {
    type: String,
    required: true,
    enum: ["Hotel Manager", "Chef", "Waiter", "Cleaner"]
  },
  mobile: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true, 
    unique: true
  },
  address: {
    type: String
  },
  salary: {
    type: Number,
    required: true
  }
})

//create a model for the person schema
const Person = mongoose.model("Person", PersonSchema);

//export the person model
module.exports = Person;