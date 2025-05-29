require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.m3lhrmy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.m3lhrmy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const addRoomMateCollection = client
      .db("addRoomMateDB")
      .collection("addRoomMates");

    app.get("/addRoomMates", async (req, res) => {
      const result = await addRoomMateCollection.find().toArray();
      res.send(result);
    });

    app.get("/addRoomMates/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await addRoomMateCollection.findOne(query);
      res.send(result);
    });

    app.get("/addRoomMates/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await addRoomMateCollection.findOne(query);
      res.send(result);
    });

    app.post("/addRoomMates", async (req, res) => {
      const addRoomMate = req.body;
      console.log(addRoomMate);
      const result = await addRoomMateCollection.insertOne(addRoomMate);
      res.send(result);
    });

    app.put("/addRoomMates/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updatedRoommate = req.body;
      const updatedDoc = {
        $set: updatedRoommate,
      };
      const result = await addRoomMateCollection.updateOne(
        filter,
        updatedDoc,
        options
      );
      res.send(result);
    });

    app.patch("/addRoomMates/like/:id", async (req, res) => {
      const id = req.params.id;

      if (!ObjectId.isValid(id)) {
        return res.status(400).send({ error: "Invalid ID format" });
      }

      const objectId = new ObjectId(id);
      const post = await addRoomMateCollection.findOne({ _id: objectId });

      if (!post) {
        return res.status(404).send({ error: "Post not found" });
      }

      const currentLikes = typeof post.likes === "number" ? post.likes : 0;
      const updatedLikes = currentLikes + 1;

      const result = await addRoomMateCollection.updateOne(
        { _id: objectId },
        { $set: { likes: updatedLikes } }
      );

      res.send({ likes: updatedLikes, modifiedCount: result.modifiedCount });
    });

    app.delete("/addRoomMates/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await addRoomMateCollection.deleteOne(query);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("find your room mate.");
});

app.listen(port, () => {
  console.log(`Room Matey server is running on port ${port}`);
});
