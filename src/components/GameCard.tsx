import React from 'react'
import type {Game} from '../hooks/useGame'
import { Card, CardBody, Heading, Image,Text,HStack } from "@chakra-ui/react";
import PlatformIcon from './PlatformIcon';
import CriticScore from './CriticScore';
import getCropedImageUrl from '../services/getCropedImageUrl'
interface Props{
    game:Game
}
const GameCard = ({game}:Props) => {
  return (
    <Card borderRadius={10} overflow = 'hidden' padding={10}>
        <Image src={getCropedImageUrl(game.background_image)}/>
        <CardBody>
            <Heading fontSize='2xl'>{game.name}</Heading>
            <HStack justifyContent='space-between'>
            <PlatformIcon platforms={game.parent_platforms.map(p=>p.platform)}/>
            <CriticScore score={game.metacritic}/>
            </HStack>
        </CardBody>
    </Card>
  )
}

export default GameCard