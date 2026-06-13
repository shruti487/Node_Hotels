const express = require('express');
const router = express.Router();
const Menu = require('../models/menu'); // Import the Menu model

router.post('/menu', async (req, res) => {
  try {
    const data = req.body;
    const menuItem = new Menu(data);
    const response = await menuItem.save();
    console.log("menu Item Saved");
    res.status(201).json(response);

  } catch (error) {
    console.log("Error saving menu item to database:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get('/menu', async (req, res) => {
  try {
    const data = await Menu.find();
    console.log("Menu Data Fetched");
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching menu from database:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


router.delete('/menu/:id', async (req, res) => {
  try {
    const id = req.params.id; // Get the menu item ID from the URL parameter  
    const response = await Menu.findByIdAndDelete(id); // Find the menu item by ID and delete it from the database
    if (response) {
      console.log("Menu Item Deleted");
      res.status(200).json({ message: "Menu item deleted successfully" });
    } else {
      res.status(404).json({ error: "Menu item not found" });
    }
  } catch (error) {
    console.error("Error deleting menu item from database:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});



module.exports = router;
