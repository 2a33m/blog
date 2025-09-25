const express = require("express");
require("./connection")
const cors = require("cors");
const DbModel = require("./model")


const app = express();
var PORT = 3001;
app.use(express.json());
app.use(cors());
//Write missing code here

//Write your POST API here
app.post("/add",async(req,res)=>{
    await DbModel(req.body).save()
    res.send("data added")
}
    )

app.get("/get", async (req, res) => {
  try {
    let data = await DbModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
  }
});


// GET one product
app.get("/get/:id", async (req, res) => {
  try {
    const product = await DbModel.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).send("Error fetching product");
  }
});

// update product
app.put("/editp/:id", async (req, res) => {
  try {
    await DbModel.findByIdAndUpdate(req.params.id, req.body);
    res.send("Product updated");
  } catch (err) {
    res.status(500).send("Error updating product");
  }
});

// delete product
app.delete("/removep/:id", async (req, res) => {
  try {
    await DbModel.findByIdAndDelete(req.params.id);
    res.send("Product deleted");
  } catch (err) {
    res.status(500).send("Error deleting product");
  }
});


app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
