import express from "express";
import {
    createApplication,
    getMyApplications,
    updateApplicationStatus,
    deleteApplication,
    getApplicationByJob, //NEW
} from "../controllers/application.controller.js"; //application FIXED
import  isAuthenticated  from "../middlewares/isAuthenticated.js";

const router = express.Router();


router.post("/createApp", isAuthenticated, createApplication);
router.get("/myApp", isAuthenticated, getMyApplications);
router.get("/job/:jobId", isAuthenticated, getMyApplications); //NEW
router.put("/status/:id", isAuthenticated, updateApplicationStatus);
router.delete("/:id", isAuthenticated, deleteApplication);

export default router;
