import { Request, Response } from 'express';
import { Book } from '../models/Books';

export const getBook = (req: Request, res: Response) => {
   
    return res.json({success: false, message: "No Books Found"})
}

const addBook = async (req: Request, res: Response) => {
    //req.body  se data lenge
}