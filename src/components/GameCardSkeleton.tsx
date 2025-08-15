import React from 'react'
import { Card,Skeleton,SkeletonText,CardBody } from "@chakra-ui/react";

const GameCardSkeleton = () => {
  return (
    <Card borderRadius={10} overflow='hidden'>
        <Skeleton height="200px"/>
        <CardBody width='300px'>
            <SkeletonText/>
        </CardBody>
    </Card>
  )
}

export default GameCardSkeleton