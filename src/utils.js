import axios from "axios";

const baseUrl='http://localhost:8000/'

export const getCategories=async ()=>{
    try {
        const resp=await axios.get(baseUrl+'categories')
        return resp.data
        
    } catch (error) {
        console.log(error);
        
    }
}
export const getProducts=async (categId=null)=>{
    console.log(categId);
    
    try {
        const url=categId ? baseUrl+`products/${categId}` :  baseUrl+`products`
        console.log(url);
        
        const resp=await axios.get(url)
        return resp.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const getSearchResults= async(searchText) => {
    console.log(searchText)
    try {
        const url= baseUrl+`search/${searchText}`
        const resp=await axios.get(url)
        return resp.data
    } catch (error) {
        console.log(error);
    }
}

export const getCartItems = async() => {
    try {
        const url = baseUrl+'cart'
        const resp=await axios.get(url)
        return resp.data
    } catch (error) {
        console.log(error);
    }
}

export const AddCartItem = async(productId) => {
    try {
        const url = baseUrl+'cart'
        const resp = await axios.post(url, {productId})
        return resp
    } catch (error) {
        console.log(error);
    }
}

export const DeleteCartItem = async(productId) => {
    try {
        const url = baseUrl+`cart/${productId}`
        const resp = await axios.delete(url)
        return resp
    } catch (error) {
        console.log(error);
    }
}

export const PatchCartItem = async(productId, qty) => {
    try {
        const url = baseUrl+`cart/${productId}`
        const resp = await axios.patch(url, {qty})
        return resp
    } catch (error) {
        console.log(error);
    }
}

export const DeleteCart = async() => {
    try {
        const url = baseUrl+`cart`
        const resp = await axios.delete(url)
        return resp
    } catch (error) {
        console.log(error);
    }
}