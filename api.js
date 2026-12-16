import express from "express";

const app = express();

app.use(express.json());

let dataBase = [
  { id: "1", name: "Abdullah" },
  { id: "2", name: "Usman" },
];

app.get("/", (req, res) => {
  res.send("Welcome onboard.");
});

app.post("/products", (req, res) => {
  let product = {
    id: Date.now().toString(),
    color: req.body.color,
    category: req.body.category,
    size: req.body.size,
    qty: req.body.qty,
    price: req.body.price,
    batchNo: req.body.batchNo,
    manufacturer: req.body.manufacturer,
    colorCode: req.body.colorCode,
  };

  dataBase.push(product);

  res.status(201).json({ message: "Product created successfully.", product });
});

app.get("/products", (req, res) => {
  res.json(dataBase);
});

app.get("/products/:id", (req, res) => {
  let product = dataBase.find((product) => product.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }
  res.json(product);
});

app.put("/products/:id", (req, res) => {
  let productIndex = dataBase.findIndex(
    (product) => product.id === req.params.id,
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found." });
  }

  let updatedProduct = {
    ...dataBase[productIndex],
    ...req.body,
  };

  dataBase[productIndex] = updatedProduct;

  res.json({ 
    message: "This product has been updated successfully.",
    updatedProduct
  });
});

app.delete("/products/:id", (req, res) => {
  let productIndex = dataBase.findIndex(
    (product) => product.id === req.params.id,
  );

  if (productIndex === -1)
    return res.status(404).json({ message: "Product not found." });
  else dataBase.splice(productIndex, 1);

  res.json({ message: "Product deleted successfully." });
});

app.listen(8080, () => {
  console.log(`CRUD API is running  on http://localhost:${8080}`);
});
