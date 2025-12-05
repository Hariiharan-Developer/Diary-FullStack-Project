import axios from 'axios'

const API_URL = '/api/user/'
const register = async(userData)=>{
        const res = await axios.post(`${API_URL}/register`,userData)
        if(res.data){
            localStorage.setItem('user', JSON.stringify(res.data.data))
        }
        return res.data
}

const login = async(userData)=>{
    const res =await axios.post(`${API_URL}/login`,userData)
    if(res.data){
        localStorage.setItem('user',JSON.stringify(res.data.data))
    }
    return res.data
}

const authService ={
    register,
    login
}

export default authService