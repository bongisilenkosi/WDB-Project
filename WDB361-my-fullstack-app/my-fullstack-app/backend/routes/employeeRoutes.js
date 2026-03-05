const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

function validateEmployee(data) {
  if (!data.name || data.name.trim() === "")
    return "Name is required";

  if (!data.surname || data.surname.trim() === "")
    return "Surname is required";

  if (!data.gender)
    return "Gender is required";

  if (!data.department)
    return "Department is required";

  if (data.salary === undefined || isNaN(data.salary) || Number(data.salary) < 0)
    return "Valid salary is required";

}

// GET ALL OR FILTER
router.get("/", async (req, res) => {
  try {
    const { department } = req.query;

    const filter = department ? { department } : {};
    const employees = await Employee.find(filter);
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADD EMPLOYEE
router.post("/", async (req, res) => {
  try {
    const error = validateEmployee(req.body);
    if (error) return res.status(400).json({ message: error });

    const employee = new Employee(req.body);
    const saved = await employee.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE EMPLOYEE
router.put("/:id", async (req, res) => {
  try {
    const error = validateEmployee(req.body);
    if (error) return res.status(400).json({ message: error });

    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Employee not found" });

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE EMPLOYEE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ message: "Employee not found" });

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;