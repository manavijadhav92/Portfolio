import React from 'react';
import { Box, Typography, Container, Paper } from '@mui/material';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <Box
      id="about"
      sx={{
        py: 8,
        bgcolor: 'background.paper',
      }}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h2"
            component="h2"
            sx={{
              textAlign: 'center',
              mb: 6,
              fontWeight: 700,
            }}
          >
            About Me
          </Typography>
        </motion.div>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="h5" gutterBottom>
                  Who I Am
                </Typography>
                <Typography variant="body1" paragraph>
                  I am a passionate Full Stack Developer with a strong foundation in web development
                  and a keen eye for creating elegant solutions to complex problems. My journey in
                  software development has equipped me with a diverse set of skills and a deep
                  understanding of both front-end and back-end technologies.
                </Typography>
                <Typography variant="body1">
                  I believe in writing clean, maintainable code and creating user-friendly
                  applications that make a positive impact. When I'm not coding, you can find me
                  exploring new technologies, contributing to open-source projects, or sharing my
                  knowledge with the developer community.
                </Typography>
              </Paper>
            </motion.div>
          </Box>

          <Box sx={{ flex: 1 }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="h5" gutterBottom>
                  What I Do
                </Typography>
                <Typography variant="body1" paragraph>
                  As a Full Stack Developer, I specialize in building responsive web applications
                  using modern technologies. I have experience with:
                </Typography>
                <Box component="ul" sx={{ pl: 2 }}>
                  <Typography component="li" variant="body1" paragraph>
                    Developing responsive and interactive user interfaces
                  </Typography>
                  <Typography component="li" variant="body1" paragraph>
                    Building robust backend systems and APIs
                  </Typography>
                  <Typography component="li" variant="body1" paragraph>
                    Implementing database solutions and data management
                  </Typography>
                  <Typography component="li" variant="body1">
                    Optimizing application performance and user experience
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
