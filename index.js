require("dotenv").config(); // MUST be first

const express = require("express");
const cors = require("cors");

const stripe = require("stripe")(process.env.STRIPE_KEY);

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "success" });
});

app.post("/payment/create", async (req, res) => {
  const total = req.query.total;

  if (total > 0) {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    return res.status(201).json({
      clientSecret: paymentIntent.client_secret,
    });
  }

  return res.status(403).json({
    message: "total must be greater than 0",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000", "http://localhost:5000");
});