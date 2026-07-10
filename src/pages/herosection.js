import { Typography, Button, Box, Container } from '@mui/material';
import { useThemeToggle } from '../app/ThemeToggleProvider';
import { FaLinkedin, FaGithub, FaBehance } from 'react-icons/fa';
import { HiArrowNarrowRight, HiDownload } from 'react-icons/hi';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import HeroBackground3D from '../components/HeroBackground3D';

const RESUME_PDF = '/Shravan Rasamalla - UI UX  Frontend developer.pdf';

const socials = [
    { icon: <FaLinkedin size={16} />, url: 'https://www.linkedin.com/in/shravan-rasamalla/', label: 'LinkedIn' },
    { icon: <FaGithub   size={16} />, url: 'https://github.com/shravanweb',                  label: 'GitHub'   },
    { icon: <FaBehance  size={16} />, url: 'https://www.behance.net/shravanrasamalla',        label: 'Behance'  },
];

const stats = [
    { value: '7+',  label: 'Years Exp.' },
    { value: '50+', label: 'Projects'   },
    { value: '12+', label: 'Partners'   },
];

const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const Herosection = () => {
    const { darkMode } = useThemeToggle();

    return (
        <Box
            id="home"
            sx={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                pt: { xs: '88px', md: '100px' },
                pb: { xs: 8, md: 6 },
            }}
        >
            <HeroBackground3D />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
                        gap: { xs: 6, lg: 8 },
                        alignItems: 'center',
                    }}
                >
                    {/* ── LEFT — Main copy ── */}
                    <Box>
                        {/* Tag line */}
                        <motion.div {...fade(0.1)}>
                            <Box
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    px: 2,
                                    py: 0.75,
                                    mb: 3.5,
                                    borderRadius: '100px',
                                    border: '1px solid var(--border-color)',
                                    bgcolor: darkMode ? 'rgba(37,99,235,0.08)' : 'rgba(37,99,235,0.05)',
                                }}
                            >
                                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'heroPulse 2s infinite' }} />
                                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-color)', letterSpacing: '2px', textTransform: 'uppercase' }}>
                                    Available for work
                                </Typography>
                            </Box>
                        </motion.div>

                        {/* Name */}
                        <motion.div {...fade(0.2)}>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: '3.2rem', sm: '4.2rem', md: '5.5rem' },
                                    letterSpacing: '-0.04em',
                                    lineHeight: 1.0,
                                    mb: 1,
                                    color: 'var(--text-primary)',
                                }}
                            >
                                Shravan
                            </Typography>
                            <Typography
                                variant="h1"
                                sx={{
                                    fontWeight: 900,
                                    fontSize: { xs: '3.2rem', sm: '4.2rem', md: '5.5rem' },
                                    letterSpacing: '-0.04em',
                                    lineHeight: 1.0,
                                    mb: 3,
                                    background: 'var(--gradient-brand)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Rasamalla
                            </Typography>
                        </motion.div>

                        {/* Typewriter role */}
                        <motion.div {...fade(0.32)}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1.5,
                                    mb: 3,
                                }}
                            >
                                <Box sx={{ width: 32, height: 2, background: 'var(--gradient-brand)', borderRadius: 2, flexShrink: 0 }} />
                                <Typography
                                    sx={{
                                        fontSize: { xs: '1rem', md: '1.2rem' },
                                        fontWeight: 600,
                                        color: 'var(--text-muted)',
                                        letterSpacing: '-0.01em',
                                    }}
                                >
                                    <TypeAnimation
                                        sequence={[
                                            'Senior Frontend Developer',
                                            2200,
                                            'UI/UX Design Strategist',
                                            2200,
                                            'React Ecosystem Expert',
                                            2200,
                                        ]}
                                        speed={55}
                                        repeat={Infinity}
                                    />
                                </Typography>
                            </Box>
                        </motion.div>

                        {/* Description */}
                        <motion.div {...fade(0.42)}>
                            <Typography
                                sx={{
                                    color: 'var(--text-muted)',
                                    fontSize: { xs: '0.95rem', md: '1.05rem' },
                                    lineHeight: 1.85,
                                    mb: 4.5,
                                    maxWidth: 480,
                                }}
                            >
                                7+ years building high-performance web products — from
                                enterprise SaaS platforms to creative design systems.
                                I bridge the gap between great design and solid engineering.
                            </Typography>
                        </motion.div>

                        {/* CTA buttons */}
                        <motion.div {...fade(0.52)}>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 5 }}>
                                <Button
                                    variant="contained"
                                    href="/contact"
                                    endIcon={<HiArrowNarrowRight />}
                                    sx={{
                                        px: 3.5,
                                        py: 1.5,
                                        fontSize: '0.92rem',
                                        fontWeight: 700,
                                        borderRadius: '12px',
                                        textTransform: 'none',
                                        background: 'var(--gradient-brand)',
                                        color: '#fff',
                                        boxShadow: 'var(--shadow-colored)',
                                        transition: 'var(--transition-base)',
                                        '&:hover': {
                                            transform: 'translateY(-3px)',
                                            boxShadow: '0 16px 36px rgba(37,99,235,0.35)',
                                            filter: 'brightness(1.07)',
                                        },
                                    }}
                                >
                                    Start a Conversation
                                </Button>
                                <Button
                                    variant="outlined"
                                    href={RESUME_PDF}
                                    download="Shravan Rasamalla - UI UX Frontend Developer.pdf"
                                    data-snap="false"
                                    startIcon={<HiDownload />}
                                    sx={{
                                        px: 3.5,
                                        py: 1.5,
                                        fontSize: '0.92rem',
                                        fontWeight: 700,
                                        borderRadius: '12px',
                                        textTransform: 'none',
                                        borderColor: 'var(--border-mid)',
                                        color: 'var(--text-secondary)',
                                        transition: 'var(--transition-base)',
                                        '&:hover': {
                                            borderColor: 'var(--accent-color)',
                                            color: 'var(--accent-color)',
                                            bgcolor: 'rgba(37,99,235,0.04)',
                                            transform: 'translateY(-3px)',
                                        },
                                    }}
                                >
                                    Download CV
                                </Button>
                            </Box>
                        </motion.div>

                        {/* Social links */}
                        <motion.div {...fade(0.6)}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Typography sx={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
                                    Follow
                                </Typography>
                                <Box sx={{ width: 20, height: 1, bgcolor: 'var(--border-mid)' }} />
                                {socials.map((s) => (
                                    <Box
                                        key={s.label}
                                        component="a"
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: 36, height: 36,
                                            borderRadius: '10px',
                                            border: '1px solid var(--border)',
                                            color: 'var(--text-muted)',
                                            textDecoration: 'none',
                                            transition: 'var(--transition-base)',
                                            '&:hover': {
                                                color: 'var(--accent-color)',
                                                borderColor: 'var(--accent-color)',
                                                bgcolor: 'rgba(37,99,235,0.05)',
                                                transform: 'translateY(-2px)',
                                            },
                                        }}
                                    >
                                        {s.icon}
                                    </Box>
                                ))}
                            </Box>
                        </motion.div>
                    </Box>

                    {/* ── RIGHT — Stats card + decorative panel ── */}
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        sx={{ display: { xs: 'none', lg: 'block' } }}
                    >
                        {/* Main card */}
                        <Box
                            sx={{
                                p: 4,
                                borderRadius: 'var(--r-2xl)',
                                background: darkMode
                                    ? 'linear-gradient(135deg, rgba(17,28,49,0.9) 0%, rgba(13,24,41,0.7) 100%)'
                                    : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,255,0.9) 100%)',
                                border: '1px solid var(--border)',
                                boxShadow: 'var(--shadow-xl)',
                                backdropFilter: 'blur(20px)',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            {/* Top gradient bar */}
                            <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--gradient-brand)', borderRadius: '32px 32px 0 0' }} />

                            {/* Header */}
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3.5 }}>
                                <Box>
                                    <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)', mb: 0.25 }}>
                                        Frontend Architect
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                        Hyderabad, India
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.5, py: 0.6, borderRadius: '100px', bgcolor: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }}>
                                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#10b981', boxShadow: '0 0 6px #10b981', animation: 'heroPulse 2s infinite' }} />
                                    <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#10b981', letterSpacing: '0.3px' }}>Open</Typography>
                                </Box>
                            </Box>

                            {/* Stats row */}
                            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2, mb: 3.5 }}>
                                {stats.map((s) => (
                                    <Box
                                        key={s.label}
                                        sx={{
                                            textAlign: 'center',
                                            p: 2,
                                            borderRadius: 'var(--r-lg)',
                                            border: '1px solid var(--border)',
                                            bgcolor: darkMode ? 'rgba(255,255,255,0.02)' : 'rgba(37,99,235,0.02)',
                                        }}
                                    >
                                        <Typography sx={{
                                            fontWeight: 900, fontSize: '1.8rem', lineHeight: 1,
                                            background: 'var(--gradient-brand)',
                                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                                        }}>
                                            {s.value}
                                        </Typography>
                                        <Typography sx={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, mt: 0.4 }}>
                                            {s.label}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>

                            {/* Skill bars */}
                            {[
                                { label: 'React / Next.js', pct: 92, color: '#2563eb' },
                                { label: 'UI/UX Design',    pct: 88, color: '#7c3aed' },
                                { label: 'TypeScript',      pct: 82, color: '#059669' },
                            ].map((skill) => (
                                <Box key={skill.label} sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.6 }}>
                                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{skill.label}</Typography>
                                        <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: skill.color }}>{skill.pct}%</Typography>
                                    </Box>
                                    <Box sx={{ height: 5, borderRadius: 3, bgcolor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${skill.pct}%` }}
                                            transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
                                            style={{ height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)` }}
                                        />
                                    </Box>
                                </Box>
                            ))}

                            {/* Tech stack chips */}
                            <Box sx={{ mt: 3, pt: 2.5, borderTop: '1px solid var(--border)' }}>
                                <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-subtle)', letterSpacing: '1.5px', textTransform: 'uppercase', mb: 1.5 }}>
                                    Tech Stack
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                                    {['React', 'Next.js', 'TypeScript', 'MUI', 'Figma', 'Node.js', 'GraphQL'].map((t) => (
                                        <Box key={t} sx={{
                                            px: 1.25, py: 0.4, borderRadius: '6px',
                                            border: '1px solid var(--border)',
                                            bgcolor: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(37,99,235,0.04)',
                                            fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)',
                                        }}>
                                            {t}
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>

            {/* Scroll indicator */}
            <Box sx={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', zIndex: 2, textAlign: 'center' }}>
                <motion.div
                    animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ cursor: 'pointer' }}
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <Typography sx={{ fontSize: '0.6rem', color: 'var(--text-subtle)', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', mb: 0.75 }}>
                        scroll
                    </Typography>
                    <Box sx={{ width: 1, height: 32, bgcolor: 'var(--border-mid)', mx: 'auto', borderRadius: 1 }} />
                </motion.div>
            </Box>

            <style>{`
                @keyframes heroPulse {
                    0%,100% { opacity:1; transform:scale(1); }
                    50%     { opacity:0.5; transform:scale(1.4); }
                }
            `}</style>
        </Box>
    );
};

export default Herosection;
