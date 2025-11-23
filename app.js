import express from "express";
import cors from "cors";
import paymentRoutes from "./routes/paymentRoutes.js";
import dashboardRoutes from "./routes/dashboard.js";

const app = express();

app.use(cors());
app.use(express.json());

 // Routes  
 app.get("/", (req, res) => {
    res.send("Payment API is running");
});
app.use("/api/payment", paymentRoutes);
app.use("/api", dashboardRoutes);
export default app;
