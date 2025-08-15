import React,{useState,useEffect} from 'react'
import apiClient from '../services/api-client'
import useGame from '../hooks/useGame'


const GameTest = () => {
    const {games,error}=useGame();
    

  return (
    <div>
        <h1 >Le game test is correct</h1>
        <ul>
        {games.map((game=>
            <li key={game.id}>{game.name}</li>
        ))}
        </ul>
    </div>
  )
}

export default GameTest