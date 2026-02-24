import inyoService from "../services/inyoService.js";
import { z } from "zod";

const quoteSchema = z.object({
 amount: z.number(),
 sourceCurrency: z.string(),
 destinationCurrency: z.string()
});

export const createQuote = async (req, res, next) => {

 try {

  const validated = quoteSchema.parse(req.body);

  const result = await inyoService.createQuote(validated);

  res.json(result);

 } catch (error) {

  next(error);

 }

};

export const createTransaction = async (req, res, next) => {

 try {

  const result = await inyoService.createTransaction(req.body);

  res.json(result);

 } catch (error) {

  next(error);

 }

};
