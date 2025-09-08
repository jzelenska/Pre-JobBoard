
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();


const app = express();


app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});



// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOptions = {
    origin: "http://localhost:3000",
    credentials: true,
    
}
app.use(cors(corsOptions));

app.use(express.json());
let PORT = process.env.PORT || 5000;

//api routes
app.use("/user", userRoute);
app.use("/company", companyRoute);
app.use("/job", jobRoute);
app.use("/application", applicationRoute);

app.listen(PORT, () => {
    connectDB()
  console.log(` Server running at http://localhost:${PORT}  `);
});
