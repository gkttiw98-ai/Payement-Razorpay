import crypto from "crypto";

export const verifyPaymentSignature = (order_id, payment_id, signature, secret) => {
  const body = order_id + "|" + payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  return expectedSignature === signature;
};
