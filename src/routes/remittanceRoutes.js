import express from "express";

import {
 createQuote,
 createTransaction
} from "../controllers/remittanceController.js";

const router = express.Router();

router.post("/quote", createQuote);

router.post("/transaction", createTransaction);

export default router;
