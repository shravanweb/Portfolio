import { Box, Container, Typography, Link, Stack, IconButton } from '@mui/material';
import Footer from './footer';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineGlobeAlt } from 'react-icons/hi';
import { FaLinkedin, FaGithub, FaBehance } from 'react-icons/fa';
import { useThemeToggle } from '../app/ThemeToggleProvider';

const contactInfo = [
    {
        title: 'Email Address',
        value: 'rsravan40@gmail.com',
        link: 'mailto:rsravan40@gmail.com',
        icon: <HiOutlineMail size={24} />,
        subtitle: 'Direct line for inquiries',
        color: '#2563eb',
    },
    {
        title: 'Phone Number',
        value: '+91 76618 24166',
        link: 'tel:+917661824166',
        icon: <HiOutlinePhone size={24} />,
        subtitle: 'Mon–Fri, 9 am – 6 pm IST',
        color: '#7c3aed',
    },
    {
        title: 'Location',
        value: 'Hyderabad, India',
        link: null,
        icon: <HiOutlineLocationMarker size={24} />,
        subtitle: 'Available for remote work',
        color: '#059669',
    },
];

const socialLinks = [
    { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/shravan-rasamalla/', label: 'LinkedIn' },
    { icon: <FaGithub size={20} />, url: 'https://github.com/shravanweb', label: 'GitHub' },
    { icon: <FaBehance size={20} />, url: 'https://www.behance.net/shravanrasamalla', label: 'Behance' },
];

const ContactPage = () => {
    const { darkMode } = useThemeToggle();

    return (
        <Box
            component="main"
            id="main-content"
            sx={{
                pt: { xs: '120px', md: '160px' },
                pb: 0,
                backgroundColor: 'var(--bg-page)',
                color: 'var(--text-color)',
                minHeight: '100vh',
            }}
        >
            <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 14 } }}>
                {/* ── Header ── */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    sx={{ textAlign: 'center', mb: { xs: 8, md: 11 } }}
                >
                    <span className="section-badge">Get in Touch</span>
                    <Typography variant="h2" className="section-title gradient-text" sx={{ mb: 2.5 }}>
                        Let's Build Something Extraordinary
                    </Typography>
                    <Typography
                        sx={{
                            maxWidth: 640,
                            mx: 'auto',
                            color: 'var(--text-muted)',
                            lineHeight: 1.85,
                            fontSize: '1.08rem',
                        }}
                    >
                        Have a project in mind or just want to say hello? I'm always open to
                        exploring great ideas and meaningful collaborations.
                    </Typography>
                </Box>

                {/* ── Contact cards ── */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                        gap: 3,
                        mb: { xs: 8, md: 12 },
                    }}
                >
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={info.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Box
                                sx={{
                                    p: 3.5,
                                    height: '100%',
                                    borderRadius: 'var(--r-xl)',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-sm)',
                                    textAlign: 'center',
                                    transition: 'var(--transition-base)',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        borderColor: `${info.color}44`,
                                        boxShadow: `0 20px 48px ${info.color}18`,
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 56, height: 56,
                                        borderRadius: 'var(--r-lg)',
                                        bgcolor: `${info.color}10`,
                                        border: `1px solid ${info.color}22`,
                                        color: info.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        mx: 'auto',
                                        mb: 2.5,
                                    }}
                                >
                                    {info.icon}
                                </Box>

                                <Typography sx={{ fontWeight: 800, color: 'var(--text-primary)', mb: 0.5, fontSize: '1rem' }}>
                                    {info.title}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'var(--text-muted)', display: 'block', mb: 2 }}>
                                    {info.subtitle}
                                </Typography>

                                {info.link ? (
                                    <Link
                                        href={info.link}
                                        sx={{
                                            color: info.color,
                                            textDecoration: 'none',
                                            fontWeight: 700,
                                            fontSize: '0.95rem',
                                            '&:hover': { opacity: 0.8 },
                                        }}
                                    >
                                        {info.value}
                                    </Link>
                                ) : (
                                    <Typography sx={{ color: info.color, fontWeight: 700, fontSize: '0.95rem' }}>
                                        {info.value}
                                    </Typography>
                                )}
                            </Box>
                        </motion.div>
                    ))}
                </Box>

                {/* ── Bottom two-col ── */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gap: { xs: 4, md: 6 },
                        alignItems: 'start',
                    }}
                >
                    {/* Social / connect */}
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: 'var(--text-primary)', mb: 1.5 }}>
                            Connect Globally
                        </Typography>
                        <Typography sx={{ color: 'var(--text-muted)', lineHeight: 1.85, mb: 4, fontSize: '0.95rem' }}>
                            Digital boundaries don't exist in my workspace. I collaborate with teams
                            across all time zones through robust communication and agile workflows.
                        </Typography>

                        <Stack direction="row" spacing={1.5}>
                            {socialLinks.map((social) => (
                                <IconButton
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    sx={{
                                        color: 'var(--text-muted)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '12px',
                                        width: 46, height: 46,
                                        transition: 'var(--transition-base)',
                                        '&:hover': {
                                            color: 'var(--accent-color)',
                                            borderColor: 'var(--accent-color)',
                                            bgcolor: 'rgba(37,99,235,0.05)',
                                            transform: 'translateY(-3px)',
                                        },
                                    }}
                                >
                                    {social.icon}
                                </IconButton>
                            ))}
                        </Stack>
                    </Box>

                    {/* Availability card */}
                    <Box
                        sx={{
                            p: { xs: 3, md: 4 },
                            borderRadius: 'var(--r-xl)',
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-sm)',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                            <Box sx={{
                                width: 36, height: 36, borderRadius: '10px',
                                bgcolor: 'rgba(37,99,235,0.07)', border: '1px solid rgba(37,99,235,0.14)',
                                color: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <HiOutlineGlobeAlt size={18} />
                            </Box>
                            <Typography sx={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '1rem' }}>
                                Current Availability
                            </Typography>
                        </Box>

                        <Typography sx={{ color: 'var(--text-muted)', lineHeight: 1.8, mb: 3, fontSize: '0.92rem' }}>
                            I'm currently accepting select freelance projects and strategic partnerships.
                            Typical response time is within 24 hours.
                        </Typography>

                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 2,
                                py: 0.875,
                                borderRadius: '100px',
                                bgcolor: 'rgba(16,185,129,0.08)',
                                border: '1px solid rgba(16,185,129,0.25)',
                            }}
                        >
                            <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#10b981', boxShadow: '0 0 6px #10b981' }} />
                            <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 700, letterSpacing: '0.5px', fontSize: '0.72rem' }}>
                                Available for New Projects
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>

            <Footer />
        </Box>
    );
};

export default ContactPage;
