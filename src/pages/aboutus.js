import { Box, Typography, Container, Stack } from '@mui/material';
import { useThemeToggle } from '../app/ThemeToggleProvider';
import { HiOutlineBriefcase, HiOutlineAcademicCap, HiOutlineCode } from 'react-icons/hi';
import { motion } from 'framer-motion';

const Pic = "/img.png";

const highlights = [
    { icon: <HiOutlineCode size={18} />, text: 'React, Next.js, TypeScript' },
    { icon: <HiOutlineBriefcase size={18} />, text: 'Enterprise & SaaS Products' },
    { icon: <HiOutlineAcademicCap size={18} />, text: 'UI/UX Strategy & Systems' },
];

const Aboutus = () => {
    const { darkMode } = useThemeToggle();

    return (
        <Box
            id="about"
            sx={{
                py: { xs: 10, md: 16 },
                backgroundColor: 'transparent',
                color: 'var(--text-color)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Subtle background blobs */}
            <Box sx={{
                position: 'absolute', top: -80, left: -100,
                width: 400, height: 400, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(37,99,235,0.04) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />
            <Box sx={{
                position: 'absolute', bottom: -60, right: -80,
                width: 320, height: 320, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124,58,237,0.04) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
                        gap: { xs: 6, md: 10 },
                        alignItems: 'center',
                    }}
                >
                    {/* ── Left: Photo ── */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        viewport={{ once: true }}
                    >
                        <Box sx={{ position: 'relative' }}>
                            {/* Floating border ring */}
                            <Box sx={{
                                position: 'absolute',
                                inset: '-18px',
                                border: '1.5px solid var(--accent-color)',
                                borderRadius: '40px',
                                opacity: 0.18,
                                animation: 'float 6s ease-in-out infinite',
                                zIndex: 0,
                            }} />

                            <Box
                                component="img"
                                src={Pic}
                                alt="Shravan Rasamalla"
                                sx={{
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: '28px',
                                    filter: darkMode ? 'brightness(0.88)' : 'none',
                                    boxShadow: 'var(--shadow-xl)',
                                    display: 'block',
                                    position: 'relative',
                                    zIndex: 1,
                                    transition: 'transform 0.4s ease',
                                    '&:hover': { transform: 'translateY(-8px)' },
                                }}
                            />

                            {/* Floating glass badge */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: -20,
                                    right: -20,
                                    p: '16px 20px',
                                    borderRadius: '20px',
                                    display: { xs: 'none', lg: 'block' },
                                    background: darkMode ? 'rgba(17,28,49,0.9)' : 'rgba(255,255,255,0.92)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid var(--border-color)',
                                    boxShadow: 'var(--shadow-lg)',
                                    zIndex: 2,
                                }}
                            >
                                <Typography sx={{ fontWeight: 800, color: 'var(--accent-color)', fontSize: '0.9rem', mb: 0.25 }}>
                                    Open to Work
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                                    Freelance & Full-time
                                </Typography>
                            </Box>
                        </Box>
                    </motion.div>

                    {/* ── Right: Content ── */}
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: 28 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        viewport={{ once: true }}
                    >
                        <Typography
                            variant="overline"
                            sx={{ color: 'var(--accent-color)', fontWeight: 800, letterSpacing: '3px', mb: 1.5, display: 'block' }}
                        >
                            About the Architect
                        </Typography>

                        <Typography
                            variant="h2"
                            className="section-title gradient-text"
                            sx={{ mb: 3, textAlign: 'left' }}
                        >
                            Transforming Vision into Digital Precision
                        </Typography>

                        <Typography
                            sx={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.85, mb: 2.5 }}
                        >
                            I'm <strong style={{ color: 'var(--text-primary)' }}>Shravan Rasamalla</strong> — a dedicated{' '}
                            <strong style={{ color: 'var(--text-primary)' }}>Frontend Architect</strong> and{' '}
                            <strong style={{ color: 'var(--text-primary)' }}>UI/UX Specialist</strong> with 7+ years building
                            scalable, lightning-fast applications that don't just work — they inspire.
                        </Typography>

                        <Typography
                            sx={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.85, mb: 5 }}
                        >
                            My expertise spans the full React ecosystem — combining performance optimization with
                            stunning visual aesthetics. Every line of code I write contributes to a seamless user journey.
                        </Typography>

                        {/* Highlights */}
                        <Stack spacing={1.5} sx={{ mb: 5 }}>
                            {highlights.map((h, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Box sx={{
                                        width: 32, height: 32, borderRadius: '8px',
                                        bgcolor: 'rgba(37,99,235,0.07)', border: '1px solid rgba(37,99,235,0.14)',
                                        color: 'var(--accent-color)', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', flexShrink: 0,
                                    }}>
                                        {h.icon}
                                    </Box>
                                    <Typography sx={{ color: 'var(--text-secondary)', fontSize: '0.92rem', fontWeight: 500 }}>
                                        {h.text}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>


                    </Box>
                </Box>
            </Container>

            <style>{`
                @keyframes float {
                    0%   { transform: translateY(0px) rotate(0deg); }
                    50%  { transform: translateY(-18px) rotate(1.5deg); }
                    100% { transform: translateY(0px) rotate(0deg); }
                }
            `}</style>
        </Box>
    );
};

export default Aboutus;
