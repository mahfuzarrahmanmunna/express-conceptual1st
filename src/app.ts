import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { logger } from "./middleware/logger";
import { globalErrorHandler } from "./middleware/globalErrorHandler";

const app: Application = express();

app.use(logger)

app.get("/", async (req: Request, res: Response) => {
  throw Error("server is dying.?")
  res.send("hello world");
});



app.use(globalErrorHandler)
export default app;