import React from 'react'
import {Badge,HStack } from "@chakra-ui/react";
interface Props{
    score:number
}
const CriticScore = ({score}:Props) => {
    let color = score > 75?'green':score>60?'yellow':''; 
  return (
    <Badge colorScheme={color} fontSize='14px' paddingX={1} borderRadius='4px'>{score}</Badge>
  )
}

export default CriticScore