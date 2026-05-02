const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE_PATH = "./data.json";

// Help json
const readData = () => {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};


// Get
app.get("/items", (req, res) => {
  const data = readData();
  res.json(data);
});


//Read single
app.get("/items/:id", (req, res) => {
  const data = readData();
  const item = data.find(i => i.id == req.params.id);

  if (!item) return res.status(404).json({ message: "Item not found" });

  res.json(item);
});


// POST 
app.post("/items", (req, res) => {
  const data = readData();

  const newItem = {
    id: Date.now(),
    ...req.body
  };

  data.push(newItem);
  writeData(data);

  res.status(201).json(newItem);
});


// PUT 
app.put("/items/:id", (req, res) => {
  let data = readData();

  const index = data.findIndex(i => i.id == req.params.id);

  if (index === -1)
    return res.status(404).json({ message: "Item not found" });

  data[index] = {
    id: data[index].id,
    ...req.body
  };

  writeData(data);
  res.json(data[index]);
});


// PATCH 
app.patch("/items/:id", (req, res) => {
  let data = readData();

  const index = data.findIndex(i => i.id == req.params.id);

  if (index === -1)
    return res.status(404).json({ message: "Item not found" });

  data[index] = {
    ...data[index],
    ...req.body
  };

  writeData(data);
  res.json(data[index]);
});


// DELETE 
app.delete("/items/:id", (req, res) => {
  let data = readData();

  const newData = data.filter(i => i.id != req.params.id);

  if (data.length === newData.length)
    return res.status(404).json({ message: "Item not found" });

  writeData(newData);
  res.json({ message: "Item deleted" });
});



app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

