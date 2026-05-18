import express from 'express'
import { addTocart, removeFromCart, getCart } from '../controllers/CartController.js'
import authmiddleware from '../middleware/auth.js';

const cartRouter = express.Router();

cartRouter.post('/add', authmiddleware, addTocart)
cartRouter.post('/remove', authmiddleware, removeFromCart)
cartRouter.post('/get', authmiddleware, getCart)


export default cartRouter
