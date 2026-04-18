import express from "express";

const router = express.Router();


router.post("/signup", (req, res) => {
    res.send("you have  signed up successfully");
});

router.get("/signin", (req, res) => {
    res.send("you have  signed in successfully");
});

router.get("/signout", (req, res) => {
    res.send("you have  signed out successfully");
});

export default router;