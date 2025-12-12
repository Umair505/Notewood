// ============================
// SOSET Notes Backend 
// ============================

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const fs = require("fs"); 
const { MongoClient, ObjectId, ServerApiVersion } = require("mongodb");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Static folder for accessing uploaded files
app.use("/uploads", express.static("uploads"));


const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// ============================
// File Upload Setup (multer)
// ============================

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  },
});
const upload = multer({ storage });


// ============================
// MongoDB Setup
// ============================

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.a1zkrfm.mongodb.net/?appName=Cluster0`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // 1. Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    // 2. Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    const db = client.db("sosetNotesDB");
    const notesCollection = db.collection("notes");

    // ✔ Upload Note with File
    app.post("/notes",  upload.single("file"), async (req, res) => {
      try {
        const noteData = req.body;
        
        // Debugging: Console log to see what data is coming
        console.log("Received Data:", noteData);
        
        // uploaded file URL
        if (req.file) {
          noteData.fileUrl = `/uploads/${req.file.filename}`;
          console.log("File Uploaded:", req.file.filename);
        }

        noteData.createdAt = new Date();

        const result = await notesCollection.insertOne(noteData);
        res.send(result);
      } catch (err) {
        console.error("Error posting note:", err);
        res.status(500).send({ message: "Failed to post note" });
      }
    });

    // ✔ Get All Notes
    app.get("/notes", async (req, res) => {
      const notes = await notesCollection.find().toArray();
      res.send(notes);
    });


    
    app.get("/notes/user/:email", async (req, res) => {
        const userEmail = req.params.email;
        // The URL parameter is userEmail
        const query = { userEmail: userEmail };
        const notes = await notesCollection.find(query).toArray();
        res.send(notes);
    });

    // 2. DELETE Note
    app.delete("/notes/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await notesCollection.deleteOne(query);
      res.send(result);
    });

  // 3. UPDATE Note (Title, Description, Category, File)
app.put("/notes/:id", upload.single("file"), async (req, res) => {
  try {
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const updatedNote = req.body;

    const updateDoc = {
      $set: {
        title: updatedNote.title,
        description: updatedNote.description,
        category: updatedNote.category
      }
    };

    if (req.file) {
      updateDoc.$set.fileUrl = `/uploads/${req.file.filename}`;
    }

    const result = await notesCollection.updateOne(filter, updateDoc);
    res.send(result);
  } catch (err) {
    console.log(err);
    res.status(500).send({ message: "Failed to update note" });
  }
});

    // Root
    app.get("/", (req, res) => {
      res.send("SOSET Notes Backend Running...");
    });

  } catch (error) {
    console.log("MongoDB Connection Error: ", error);
  }
}

run().catch(console.dir);



app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on PORT ${process.env.PORT || 5000}`);
});