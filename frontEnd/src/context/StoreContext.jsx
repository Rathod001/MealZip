import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const url = "http://localhost:4000";

    const [food_list, setFoodList] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [token, setToken] = useState("");

    // ADD TO CART
    const addToCart = async (itemId) => {

        // Frontend State Update
        if (!cartItems[itemId]) {

            setCartItems((prev) => ({
                ...prev,
                [itemId]: 1
            }));

        } else {

            setCartItems((prev) => ({
                ...prev,
                [itemId]: prev[itemId] + 1
            }));
        }

        // Backend Update
        if (token) {

            await axios.post(
                url + "/api/cart/add",
                { itemId },
                { headers: { token } }
            );
        }
    };

    // REMOVE FROM CART
    const removeFromCart = async (itemId) => {

        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] - 1
        }));

        if (token) {

            await axios.post(
                url + "/api/cart/remove",
                { itemId },
                { headers: { token } }
            );
        }
    };

    // TOTAL CART AMOUNT
    const getTotalCartAmount = () => {

        let totalAmount = 0;

        for (const item in cartItems) {

            if (cartItems[item] > 0) {

                let itemInfo = food_list.find(
                    (product) => product._id === item
                );

                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }

        return totalAmount;
    };

    // FETCH FOOD LIST
    const fetchFoodList = async () => {

        const response = await axios.get(
            url + "/api/food/list"
        );

        setFoodList(response.data.data);
    };

    // LOAD CART DATA
    const loadCartData = async (token) => {

        const response = await axios.post(
            url + "/api/cart/get",
            {},
            { headers: { token } }
        );

        setCartItems(response.data.cartData);
    };

    // LOAD INITIAL DATA
    useEffect(() => {

        async function loadData() {

            await fetchFoodList();

            const storedToken = localStorage.getItem("token");

            if (storedToken) {

                setToken(storedToken);

                await loadCartData(storedToken);
            }
        }

        loadData();

    }, []);

    // CONTEXT VALUE
    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;