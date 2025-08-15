import {useState,useEffect} from 'react';
import apiClient from '../services/api-client';
import { CanceledError } from "axios";

export interface Platform{
    id:number;
    name:string;
    slug:string;
}
export interface Game{
    id:number;
    name:string;
    background_image:string;
    parent_platforms:Platform[];
    metacritic:number;
}

interface FecthGameResponse{
    count:number,
    results:Game[]
}

const useGame = ()=>{
    const [games,setGames] = useState<Game[]>([]);
    const [error,setError] = useState<string>('');
    const [isLoading,setIsLoading] =useState(false);
    useEffect(()=>{
        setIsLoading(true);
        
        const controller = new AbortController();
        apiClient.get<FecthGameResponse>('/games',{signal: controller.signal})
        .then((res)=>{
            console.log(res.data.results)
            setGames(res.data.results)
            setIsLoading(false);
        })
        .catch((error)=>{
            if (error instanceof CanceledError) return;  
            setError(error.message)
            setIsLoading(false);
        })
        return () => controller.abort();
    },[])

    return {games,error,isLoading}

}
export default useGame;