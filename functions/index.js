const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config(); // Load .env variables
const stripe = require("stripe")(process.env.STRIPE_KEY);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// GET method
app.get("/", (req, res) => {
  res.status(200).json({
    Message: "success",
  });
});

// POST method
app.post("/payment/create", async (req, res) => {
  const total = Number(req.query.total); // ensure numeric
  if (total > 0) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: total * 100, // convert dollars to cents
        currency: "usd",
      });
      console.log(paymentIntent);
      res.status(201).json({
        clientSecret:paymentIntent.client_secret,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ Message: "Payment failed", error: error.message });
    }
  } else {
    res.status(403).json({
      Message: "total must be greater than zero",
    });
  }
});

exports.api = onRequest(app);
