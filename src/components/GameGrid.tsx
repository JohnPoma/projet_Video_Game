import React, { useState, useEffect } from 'react';
import apiClient from '../services/api-client';
import useGame from '../hooks/useGame';
import { SimpleGrid } from '@chakra-ui/react';
import GameCard from '../components/GameCard';
import GameCardSkeleton from '../components/GameCardSkeleton';


const GameGrid = () => {
 
  const {games,error,isLoading} = useGame();
  const skeletons=[1,2,3,4,5,6];
  return (
    <div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <SimpleGrid columns={{sm:1,md:2,lg:3,xl:5}} spacing={10}>
        {isLoading && skeletons.map((skeleton)=><GameCardSkeleton key={skeleton}/>)}
        {games.map((game) => (
          <GameCard key={game.id} game={game}/>
        ))}
      </SimpleGrid>
    </div>
  );
};

export default GameGrid;
