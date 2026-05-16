const express = require("express");

const router = express.Router();

const Task = require("../models/Task");


// CREATE TASK
router.post("/", async (req, res) => {

  try {

    const { title, description } = req.body;

    const newTask = new Task({
      title,
      description
    });

    await newTask.save();

    res.json({
      message: "Task Created Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }

});


// GET TASKS
router.get("/", async (req, res) => {

  try {

    const tasks = await Task.find();

    res.json(tasks);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }

});

module.exports = router;