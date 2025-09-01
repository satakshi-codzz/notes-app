const express = require("express");
const mongoose = require("mongoose");
const Note = require("./models/Note");
require("dotenv").config();

const app = express();
app.use(express.json());


// Test Route 
app.get("/", (req, res) =>{
    res.send("Welcome to Node js home page");
});

// Create a new Note 
app.post("/notes", async (req, res)=>{
    try{
        const note = new Note(req.body);
        const savedNote = await note.save();
        res.status(201).json(savedNote); // success response
    }catch(err){
        res.status(500).json({ error: err.message }); // error response
    }
});

// Get all notes 
app.get("/notes", async(req,res) =>{
    const notes = await Note.find();
    res.json(notes);
});


// Get a single Note By Id 
app.get("/notes/:id", async(req,res)=>{
    try{
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({error: "Note not found"});
        res.json(note);
    }catch(err){
       res.status(400).json({ error: err.message });  
    }
});

// Update Note 
app.put("/notes/:id", async(req, res) =>{
    try{
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if(!updatedNote) return res.status(404).json({error: "Note Not found"});
        res.json(updatedNote);
    } catch(err){
        res.status(400).json({error: "Invalid ID"});
    }
});


// Delete note 
app.delete("/notes/:id", async(req, res)=>{
    try{
        const deleteNote = await Note.findByIdAndDelete(req.params.id);
        if(!deleteNote) return res.status(404).json({error: "Record with the given ID not found"});
        res.json({message: "Note Deleted"});
    }catch(err){
        res.status(400).json({error: "Invalid ID"});
    }
});

// Connect with db 
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Mongodb connected"))
.catch((err) => console.log("Mongodb not connected", err));

// Start Server 
const PORT = process.env.PORT || 5000; 
app.listen(PORT, () =>{
    console.log(`Server is started on PORT: ${PORT}`);
})