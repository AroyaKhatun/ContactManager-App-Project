const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// ✅ GET - সব Contact দেখাবে
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// ✅ POST - নতুন Contact add করবে
router.post("/", async (req, res) => {
  const { name, phone, email } = req.body;

  const newContact = new Contact({
    name,
    phone,
    email
  });

  const savedContact = await newContact.save();
  res.json(savedContact);
});

// ✅ DELETE - Contact delete করবে
router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact deleted" });
});

module.exports = router;

// ✏️ UPDATE Contact
router.put("/:id", async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedContact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
