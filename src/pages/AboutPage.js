import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import Aboutus from './aboutus';

const AboutPage = () => {
    return (
        <Box
            component="main"
            id="main-content"
            sx={{
                paddingTop: { xs: '120px', md: '160px' },
                minHeight: '100vh',
            }}
        >
            <Container maxWidth="lg" sx={{ mb: 6 }}>
                <Typography
                    variant="h2"
                    className="section-title gradient-text"
                    sx={{ mb: 3 }}
                >
                    About Shravan Rasamalla
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        color: 'var(--text-muted)',
                        lineHeight: 1.9,
                        fontSize: '1.1rem',
                        maxWidth: '900px',
                    }}
                >
                    I am a Frontend Architect and UI/UX specialist with more than seven years of experience
                    building scalable web products for startups, agencies, and enterprise teams. My work
                    spans product design, frontend engineering, and performance optimization across the
                    React ecosystem. I focus on creating interfaces that are fast, accessible, and easy to
                    maintain while helping teams ship reliable software on tight timelines.
                </Typography>
                <Typography
                    variant="body1"
                    sx={{
                        color: 'var(--text-muted)',
                        lineHeight: 1.9,
                        fontSize: '1.1rem',
                        maxWidth: '900px',
                        mt: 2,
                    }}
                >
                    Over the years I have delivered more than fifty projects, including career platforms,
                    SaaS dashboards, legal workflow systems, and creative studio websites. I collaborate
                    closely with product owners, designers, and backend engineers to translate business
                    requirements into polished digital experiences that users enjoy and stakeholders trust.
                </Typography>
            </Container>
            <Aboutus />
        </Box>
    );
};

export default AboutPage;
