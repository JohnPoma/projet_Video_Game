import React from 'react'
import useGenre from '../hooks/useGenre'
import { HStack, Image, List, ListItem, Text } from '@chakra-ui/react';
import getCropedImageUrl from '../services/getCropedImageUrl';

const GenreList = () => {
    const { genres, error, isLoading } = useGenre();
  return (
    <div>
      <List>
        {genres.map((genre) => (
          <ListItem key={genre.id} padding='5px'>
            <HStack>
              <Image
                boxSize="32px"
                borderRadius={8}
                src={getCropedImageUrl(genre.image_background)}
                    />
                    <Text fontSize='lg'>{ genre.name}</Text>
            </HStack>
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default GenreList