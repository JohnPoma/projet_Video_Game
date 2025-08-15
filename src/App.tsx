import { Button, ButtonGroup, Card, CardBody, CardFooter, Divider, Grid, GridItem, Heading, Image, Stack, Text } from '@chakra-ui/react'
import Navbar from './components/Navbar';
import ColorModeSwitch from './components/ColorModeSwitch';
import GameGrid from './components/GameGrid';

import GenreList from './components/GenreList';

function App() {
 

  return (
    <Grid
      templateAreas={{
        base: `"nav main"`,
        lg: `"nav nav"
                  "aside main"`,
      }}
      templateColumns={{
        base: '1fr',
        lg:'200px 1fr'
      }}
     
    >
      <GridItem area="nav" bg="coral">
        <Navbar/>
        
      </GridItem>
      <GridItem area="aside" paddingX={5}>
        <GenreList/>
      </GridItem>
      <GridItem area="main">
        <GameGrid/>
      </GridItem>
    </Grid>
  );
}

export default App
