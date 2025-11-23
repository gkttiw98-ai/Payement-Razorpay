import razorpay from "../config/razorpay.js";
import { verifyPaymentSignature } from "../utils/verifySignature.js";
import dotenv from "dotenv";
dotenv.config();

// ---------------------------
// CREATE ORDER
// ---------------------------
export const createOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt#1",
    };

    const order = await razorpay.orders.create(options);

    return res.json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ---------------------------
// VERIFY PAYMENT
// ---------------------------
export const verifyPayment = (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const isValid = verifyPaymentSignature(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    process.env.RAZORPAY_KEY_SECRET
  );

  if (isValid) {
    return res.json({ success: true, message: "Payment Verified!" });
  } else {
    return res.json({ success: false, message: "Invalid Signature" });
  }
};
