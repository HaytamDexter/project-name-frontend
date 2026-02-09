import axios from "axios";

export const  axiosget= axios.create({

baseURL: "http://localhost:8000/api",
withCredentials: true,

})

/*
axios.interceptors.request.use( (config)=>{ 
    
    const token=localStorage.get('ACCESS_TOKEN')
    
    config.headers.Authorization= `Bearer ${token}`  

   return config;

})

axios.interceptors.response.use((response)=>{

return response;},(error)=>{
const {response} = error ;
if(response.status== 401){

localStorage.removeItem('ACCESS_TOKEN')

}
throw error;

})*/