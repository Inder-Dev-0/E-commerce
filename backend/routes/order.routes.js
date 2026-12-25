import express from 'express'
import { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrder, userOrder, updateStatus } from '../controllers/order.controller.js'
import adminAuth from '../middleware/adminAuth.middleware.js'
import authUser from '../middleware/auth.middleware.js'

const orderRouter = express.Router()

orderRouter.post('/list', adminAuth, allOrder)
orderRouter.post('/status', adminAuth, updateStatus)

orderRouter.post('/place', authUser, placeOrder)
orderRouter.post('/stripe', authUser, placeOrderStripe)
orderRouter.post('/razorpay', authUser, placeOrderRazorpay)

orderRouter.post('/userorders', authUser, userOrder)

export default orderRouter