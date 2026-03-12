import {Router, Request, Response} from 'express';
import { getBook } from '../controller/bookController';

const bookRouter = Router();

bookRouter.get("/get-books", getBook)

export default bookRouter