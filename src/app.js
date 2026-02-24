import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import remittanceRoutes from "./routes/remittanceRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/remittance", remittanceRoutes);

app.use(errorMiddleware);

export default app;
