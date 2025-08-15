import axios from "axios"

export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key:'77baf0e7830b4f91b1b6ed717de32724'
    }
})   