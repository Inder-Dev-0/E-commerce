import User from '../models/user.model.js';

const addToCart = async (req, res) => {
    try {
        const { userId, itemId, size } = req.body;

        if (!userId || !itemId || !size) {
            return res.status(400).json({ message: 'User ID, Item ID, and Size are required.' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        let cartData = user.cartData;
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1;
        }

        await User.findByIdAndUpdate(
            { _id: userId },
            { $set: { cartData: cartData } }
        );

        res.status(200).json({ message: 'Product added to cart successfully.' });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}

const getUserCart = async (req, res) => {
    try {
        const { userId } = req.body;

        const userData = await User.findById(userId);
        if (!userData) {
            return res.status(404).json({ message: 'User not found.' });
        }

        let cartData = userData.cartData;
        res.status(200).json({ message: 'Cart retrieved successfully.', cartData });
    } catch (error) {
        console.error('Error retrieving cart:', error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}

const updateCart = async (req, res) => {
    try {
        const { userId, itemId, size, quantity } = req.body;

        if (!userId || !itemId || !size || quantity === undefined || quantity === null) {
            return res.status(400).json({ message: 'User ID, Item ID, Size, and Quantity are required.' });
        }

        const userData = await User.findById(userId);
        if (!userData) {
            return res.status(404).json({ message: 'User not found.' });
        }
        let cartData = userData.cartData;

        cartData[itemId][size] = quantity;

        await User.findByIdAndUpdate({ _id: userId }, { $set: { cartData: cartData } }, { new: true });

        res.status(200).json({ message: 'Cart updated successfully.' });
    } catch (error) {
        console.log('Error updating cart:', error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}

export {
    addToCart,
    getUserCart,
    updateCart
}