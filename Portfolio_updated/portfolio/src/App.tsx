import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Container, Box } from '@mui/material';
import { Link as ScrollLink } from 'react-scroll';
import theme from './theme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar />
        <Container maxWidth="lg">
          <Box component="main">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
