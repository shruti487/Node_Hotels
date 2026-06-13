const express = require('express');
const router = express.Router();
const Person = require('../models/person'); // Import the Person model

router.post('/person', async(req, res) =>{
  try {
    const data = req.body; // Asssume the request body contains the person data in JSON format

  //Create a new person document using the mongoose model
    const person = new Person(data);

  //Save the person document to the database
    const response = await person.save();
    console.log("Data Saved");
    res.status(201).json(response); // Send the saved person document as a response

  }catch (error) {
    console.error("Error saving person to database:", error);
    res.status(500).json({ error: "Internal ServerError" });
  }
});

//Get method to get the person
router.get('/person', async (req, res) => {
  try {
    const data = await Person.find();
    console.log("Data Fetched");
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching person from database:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/person/:work", async (req, res) => {
  try {
    const work = req.params.work; // get work parameter from the url
    if (work == "Hotel Manager" || work == "Chef" || work == "Waiter" || work == "Cleaner") {
      const data = await Person.find({ work: work });
      console.log(`Data Fetched for work: ${work}`);
      res.status(200).json(data);
    } else {
      res.status(404).json({ error: "Invalid work type. Valid types are: Hotel Manager, Chef, Waiter, Cleaner." });
    }
  } catch (error) {
    console.error("Error fetching person from database:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete('/person/:id', async (req, res) => {
  try {
    const id = req.params.id; // Get the person ID from the URL parameter
    const response = await Person.findByIdAndDelete(id); // Find the person by ID and delete it from the database 
    if (response) {
      console.log("Person Deleted");
      res.status(200).json({ message: "Person deleted successfully" });
    } else {
      res.status(404).json({ error: "Person not found" });
    } 
  } catch (error) {
    console.error("Error deleting person from database:", error);
    res.status(500).json({ error: "Internal Server Error" });
  } 
});


module.exports = router;
