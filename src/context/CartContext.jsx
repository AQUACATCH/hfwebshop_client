import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { getCartItems } from "../utils";

export const CartContext = createContext()

export const CartProvider = ({children}) => {
    const [cartItems, setCartItems] = useState([])
    const refreshCart = async () => {
        const items = await getCartItems()
        setCartItems(items ?? [])
    }
    useEffect(() => {
      refreshCart()
    }, [])
    
    const cartCount = cartItems.reduce((acc, item) => acc+item.quantity, 0)

    return (
        <CartContext.Provider value={{cartItems, setCartItems, cartCount, refreshCart }}>
            {children}
        </CartContext.Provider>
    )
}