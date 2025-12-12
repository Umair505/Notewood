// ============================
// SOSET Notes Backend (Cloudinary Integrated)
// ============================

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const fs = require("fs");
const { MongoClient, ObjectId, ServerApiVersion } = require("mongodb");
require("dotenv").config();

// ============================
// Cloudinary Setup
// ============================
const { v2: cloudinary } = require("cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Cloudinary Connected ✔");

// ============================

const app = express();
app.use(cors());
app.use(express.json());

// ============================
// Multer Memory Storage (required for Cloudinary)
// ============================
const storage = multer.memoryStorage();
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
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Connected to MongoDB ✔");

    const db = client.db("sosetNotesDB");
    const notesCollection = db.collection("notes");

    // ============================
    // POST Note (Upload to Cloudinary)
    // ============================
    app.post("/notes", upload.single("file"), async (req, res) => {
      try {
        const noteData = req.body;
        noteData.createdAt = new Date();

        // If file exists → upload to Cloudinary
        if (req.file) {
          const result = await cloudinary.uploader.upload_stream(
            { folder: "soset_notes" },
            (error, uploaded) => {
              if (error) return res.status(500).send({ message: "Cloudinary upload failed", error });

              noteData.fileUrl = uploaded.secure_url;
              notesCollection.insertOne(noteData).then(result => {
                res.send(result);
              });
            }
          );

          // Write buffer to Cloudinary stream
          result.end(req.file.buffer);
        } else {
          // No File → Save Note Normally
          const result = await notesCollection.insertOne(noteData);
          res.send(result);
        }

      } catch (err) {
        console.error("Error posting note:", err);
        res.status(500).send({ message: "Failed to post note" });
      }
    });

    // ============================
    // GET Notes (with optional filter)
    // ============================
    app.get("/notes", async (req, res) => {
      let query = {};
      if (req.query.email) {
        query = { userEmail: req.query.email };
      }
      const notes = await notesCollection.find(query).toArray();
      res.send(notes);
    });

    // ============================
    // DELETE Note
    // ============================
    app.delete("/notes/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await notesCollection.deleteOne(query);
      res.send(result);
    });

    // ============================
    // UPDATE Note (Cloudinary Supported)
    // ============================
    app.put("/notes/:id", upload.single("file"), async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        const updatedNote = req.body;

        const updateDoc = {
          $set: {
            title: updatedNote.title,
            description: updatedNote.description,
            category: updatedNote.category,
          }
        };

        if (req.file) {
          const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "soset_notes" },
            async (error, uploaded) => {
              if (error) return res.status(500).send({ message: "Cloudinary upload failed", error });

              updateDoc.$set.fileUrl = uploaded.secure_url;

              const result = await notesCollection.updateOne(filter, updateDoc);
              res.send(result);
            }
          );

          uploadStream.end(req.file.buffer);
        } else {
          const result = await notesCollection.updateOne(filter, updateDoc);
          res.send(result);
        }

      } catch (err) {
        console.log(err);
        res.status(500).send({ message: "Failed to update note" });
      }
    });

    // ============================
    // Root Endpoint
    // ============================
    app.get("/", (req, res) => {
      res.send("SOSET Notes Backend with Cloudinary Running...");
    });

  } catch (error) {
    console.log("MongoDB Connection Error: ", error);
  }
}

run().catch(console.dir);

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on PORT ${process.env.PORT || 5000}`);
});
