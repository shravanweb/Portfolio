import { Box, Container, Typography, Link, IconButton, Stack, Divider } from '@mui/material';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiArrowUp } from 'react-icons/hi';
import { FaLinkedin, FaGithub, FaBehance } from 'react-icons/fa';
import useVisitorCount from '../hooks/useVisitorCount';
import { useThemeToggle } from '../app/ThemeToggleProvider';

/* ── Decorative UI/UX clipart SVGs rendered in the footer background ── */
const DesignCliparts = ({ darkMode }) => {
    const opacity = darkMode ? 0.07 : 0.055;
    const color = darkMode ? '#38bdf8' : '#0ea5e9';

    return (
        <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>

            {/* ── Wireframe browser window — top left ── */}
            <Box sx={{ position: 'absolute', top: 28, left: '3%', opacity }}>
                <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
                    <rect x="1" y="1" width="118" height="78" rx="6" stroke={color} strokeWidth="1.5" />
                    <rect x="1" y="1" width="118" height="16" rx="6" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1" />
                    <circle cx="12" cy="9" r="3" stroke={color} strokeWidth="1.2" />
                    <circle cx="22" cy="9" r="3" stroke={color} strokeWidth="1.2" />
                    <circle cx="32" cy="9" r="3" stroke={color} strokeWidth="1.2" />
                    <rect x="42" y="5" width="60" height="8" rx="4" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.08" />
                    <rect x="8" y="24" width="50" height="6" rx="2" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.06" />
                    <rect x="8" y="35" width="70" height="4" rx="2" stroke={color} strokeWidth="1" />
                    <rect x="8" y="44" width="55" height="4" rx="2" stroke={color} strokeWidth="1" />
                    <rect x="8" y="53" width="65" height="4" rx="2" stroke={color} strokeWidth="1" />
                    <rect x="8" y="62" width="40" height="10" rx="3" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.08" />
                </svg>
            </Box>

            {/* ── Pen/cursor tool — top center-left ── */}
            <Box sx={{ position: 'absolute', top: 20, left: '22%', opacity }}>
                <svg width="48" height="56" viewBox="0 0 48 56" fill="none">
                    <path d="M6 50 L18 14 L34 30 Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
                    <line x1="18" y1="14" x2="34" y2="30" stroke={color} strokeWidth="1.5" />
                    <circle cx="18" cy="14" r="2.5" stroke={color} strokeWidth="1.2" />
                    <circle cx="34" cy="30" r="2.5" stroke={color} strokeWidth="1.2" />
                    <line x1="6" y1="50" x2="12" y2="44" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
                </svg>
            </Box>

            {/* ── Color palette circles — top right area ── */}
            <Box sx={{ position: 'absolute', top: 24, right: '6%', opacity }}>
                <svg width="90" height="32" viewBox="0 0 90 32" fill="none">
                    <circle cx="10" cy="16" r="9" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.12" />
                    <circle cx="30" cy="16" r="9" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.06" />
                    <circle cx="50" cy="16" r="9" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.18" />
                    <circle cx="70" cy="16" r="9" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.04" />
                </svg>
            </Box>

            {/* ── Grid / layout guides — bottom left ── */}
            <Box sx={{ position: 'absolute', bottom: 30, left: '2%', opacity }}>
                <svg width="100" height="70" viewBox="0 0 100 70" fill="none">
                    <rect x="1" y="1" width="44" height="28" rx="3" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.05" />
                    <rect x="53" y="1" width="46" height="28" rx="3" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.05" />
                    <rect x="1" y="37" width="30" height="32" rx="3" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.05" />
                    <rect x="38" y="37" width="30" height="32" rx="3" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.05" />
                    <rect x="75" y="37" width="24" height="32" rx="3" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.05" />
                </svg>
            </Box>

            {/* ── Code brackets — bottom center ── */}
            <Box sx={{ position: 'absolute', bottom: 20, left: '40%', opacity }}>
                <svg width="80" height="44" viewBox="0 0 80 44" fill="none">
                    <path d="M22 4 L6 22 L22 40" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M58 4 L74 22 L58 40" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="36" y1="2" x2="44" y2="42" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
                </svg>
            </Box>

            {/* ── Figma-style layers panel — bottom right ── */}
            <Box sx={{ position: 'absolute', bottom: 24, right: '4%', opacity }}>
                <svg width="100" height="72" viewBox="0 0 100 72" fill="none">
                    <rect x="1" y="1" width="98" height="70" rx="5" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.04" />
                    <rect x="6" y="8" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.1" />
                    <rect x="20" y="10" width="50" height="4" rx="2" stroke={color} strokeWidth="0.8" fill={color} fillOpacity="0.08" />
                    <rect x="6" y="22" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1" />
                    <rect x="20" y="24" width="38" height="4" rx="2" stroke={color} strokeWidth="0.8" fill={color} fillOpacity="0.06" />
                    <rect x="6" y="36" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.1" />
                    <rect x="20" y="38" width="60" height="4" rx="2" stroke={color} strokeWidth="0.8" fill={color} fillOpacity="0.08" />
                    <rect x="6" y="50" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1" />
                    <rect x="20" y="52" width="44" height="4" rx="2" stroke={color} strokeWidth="0.8" fill={color} fillOpacity="0.06" />
                    <rect x="80" y="8" width="14" height="54" rx="3" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.04" />
                    <rect x="82" y="16" width="10" height="20" rx="2" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="0.8" />
                </svg>
            </Box>

            {/* ── Bezier curve / path tool — top right middle ── */}
            <Box sx={{ position: 'absolute', top: '35%', right: '2%', opacity }}>
                <svg width="70" height="60" viewBox="0 0 70 60" fill="none">
                    <path d="M5 55 C 20 10, 50 50, 65 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
                    <circle cx="5" cy="55" r="3.5" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.1" />
                    <circle cx="65" cy="5" r="3.5" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.1" />
                    <circle cx="20" cy="10" r="2.5" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.08" strokeDasharray="2 1" />
                    <circle cx="50" cy="50" r="2.5" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.08" strokeDasharray="2 1" />
                    <line x1="5" y1="55" x2="20" y2="10" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
                    <line x1="65" y1="5" x2="50" y2="50" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
                </svg>
            </Box>

            {/* ── Typography / T icon — left middle ── */}
            <Box sx={{ position: 'absolute', top: '42%', left: '1%', opacity }}>
                <svg width="50" height="54" viewBox="0 0 50 54" fill="none">
                    <rect x="1" y="1" width="48" height="52" rx="5" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.04" />
                    <line x1="10" y1="14" x2="40" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
                    <line x1="25" y1="14" x2="25" y2="42" stroke={color} strokeWidth="2" strokeLinecap="round" />
                </svg>
            </Box>

            {/* ── Scatter dots — subtle depth ── */}
            <Box sx={{ position: 'absolute', top: '50%', left: '30%', opacity: opacity * 0.8 }}>
                <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
                    {[10,25,40,55,70,85,100,115].map((x, i) => (
                        <circle key={i} cx={x} cy={i % 2 === 0 ? 18 : 42} r="2" fill={color} />
                    ))}
                </svg>
            </Box>

        </Box>
    );
};

const Footer = () => {
    const { visitorCount, loading } = useVisitorCount();
    const { darkMode } = useThemeToggle();

    const socialLinks = [
        { icon: <FaLinkedin size={16} />, url: "https://www.linkedin.com/in/shravan-rasamalla/", label: "LinkedIn" },
        { icon: <FaGithub size={16} />, url: "https://github.com/shravanweb", label: "GitHub" },
        { icon: <FaBehance size={16} />, url: "https://www.behance.net/shravanrasamalla", label: "Behance" },
    ];

    const navLinks = [
        { name: "Home", url: "/" },
        { name: "About", url: "/about" },
        { name: "Contact", url: "/contact" },
    ];

    const legalLinks = [
        { name: "Privacy Policy", url: "/privacy" },
        { name: "Terms & Conditions", url: "/terms" },
        { name: "Disclaimer", url: "/disclaimer" },
        { name: "Cookie Policy", url: "/cookie-policy" },
    ];

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <Box
            id="footer"
            component="footer"
            sx={{
                backgroundColor: darkMode ? 'var(--bg-secondary)' : '#f8fafc',
                color: 'var(--text-color)',
                pt: { xs: 6, md: 8 },
                pb: 4,
                borderTop: '1px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Top gradient accent line */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '500px',
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)',
                    opacity: 0.6,
                }}
            />

            {/* UI/UX decorative background cliparts */}
            <DesignCliparts darkMode={darkMode} />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                {/* ── Main 3-col grid ── */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2.2fr 1.2fr 1.4fr' },
                        gap: { xs: 5, md: 6 },
                        mb: 5,
                    }}
                >
                    {/* ── Brand ── */}
                    <Box>
                        <Typography
                            variant="h5"
                            className="gradient-text"
                            sx={{ fontWeight: 900, mb: 0.5, fontSize: { xs: '1.4rem', md: '1.6rem' } }}
                        >
                            Shravan Rasamalla
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                color: 'var(--accent-color)',
                                fontWeight: 600,
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                fontSize: '0.65rem',
                                display: 'block',
                                mb: 2.5,
                            }}
                        >
                            UI/UX Designer &amp; Frontend Developer
                        </Typography>

                        {/* Availability badge */}
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 1.5,
                                py: 0.6,
                                borderRadius: '20px',
                                border: '1px solid rgba(16, 185, 129, 0.35)',
                                bgcolor: 'rgba(16, 185, 129, 0.06)',
                                mb: 2.5,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    bgcolor: '#10b981',
                                    boxShadow: '0 0 7px #10b981',
                                    animation: 'footerPulse 2s infinite',
                                    flexShrink: 0,
                                }}
                            />
                            <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 600, fontSize: '0.7rem', letterSpacing: '0.3px' }}>
                                Available for work
                            </Typography>
                        </Box>

                        <Typography
                            variant="body2"
                            sx={{
                                color: 'var(--text-muted)',
                                mb: 3,
                                lineHeight: 1.85,
                                maxWidth: '360px',
                                fontSize: '0.9rem',
                            }}
                        >
                            Crafting high-performance web experiences with clean code and thoughtful design. Let's build something remarkable together.
                        </Typography>

                        {/* Social icons with labels */}
                        <Stack direction="row" spacing={1}>
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 0.75,
                                        px: 1.5,
                                        py: 0.75,
                                        borderRadius: '8px',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-muted)',
                                        textDecoration: 'none',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        transition: 'all 0.22s ease',
                                        '&:hover': {
                                            color: 'var(--accent-color)',
                                            borderColor: 'var(--accent-color)',
                                            bgcolor: 'rgba(56,189,248,0.06)',
                                            transform: 'translateY(-2px)',
                                        },
                                    }}
                                >
                                    {social.icon}
                                    {social.label}
                                </Link>
                            ))}
                        </Stack>
                    </Box>

                    {/* ── Navigation + Legal ── */}
                    <Box>
                        <Typography variant="overline" sx={{ fontWeight: 700, mb: 2, display: 'block', color: 'var(--text-color)', letterSpacing: '1.5px', fontSize: '0.65rem' }}>
                            Navigation
                        </Typography>
                        <Stack spacing={1.5} sx={{ mb: 3.5 }}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.url}
                                    sx={{
                                        color: 'var(--text-muted)',
                                        textDecoration: 'none',
                                        fontSize: '0.88rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        transition: 'all 0.2s ease',
                                        '&:hover': { color: 'var(--accent-color)', paddingLeft: '4px' },
                                    }}
                                >
                                    <Box component="span" sx={{ width: 12, height: '1.5px', bgcolor: 'var(--accent-color)', display: 'inline-block', opacity: 0.4, borderRadius: 1 }} />
                                    {link.name}
                                </Link>
                            ))}
                        </Stack>

                        <Typography variant="overline" sx={{ fontWeight: 700, mb: 2, display: 'block', color: 'var(--text-color)', letterSpacing: '1.5px', fontSize: '0.65rem' }}>
                            Legal
                        </Typography>
                        <Stack spacing={1.5}>
                            {legalLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.url}
                                    sx={{
                                        color: 'var(--text-muted)',
                                        textDecoration: 'none',
                                        fontSize: '0.83rem',
                                        transition: 'color 0.2s ease',
                                        '&:hover': { color: 'var(--accent-color)' },
                                    }}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </Stack>
                    </Box>

                    {/* ── Contact ── */}
                    <Box>
                        <Typography variant="overline" sx={{ fontWeight: 700, mb: 2, display: 'block', color: 'var(--text-color)', letterSpacing: '1.5px', fontSize: '0.65rem' }}>
                            Get In Touch
                        </Typography>
                        <Stack spacing={2.5}>
                            {[
                                {
                                    icon: <HiOutlineMail size={15} />,
                                    label: 'Email',
                                    value: 'rsravan40@gmail.com',
                                    href: 'mailto:rsravan40@gmail.com',
                                },
                                {
                                    icon: <HiOutlinePhone size={15} />,
                                    label: 'Phone',
                                    value: '+91 76618 24166',
                                    href: 'tel:+917661824166',
                                },
                                {
                                    icon: <HiOutlineLocationMarker size={15} />,
                                    label: 'Location',
                                    value: 'Hyderabad, India',
                                    href: null,
                                },
                            ].map((item) => (
                                <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Box
                                        sx={{
                                            width: 32,
                                            height: 32,
                                            borderRadius: '8px',
                                            bgcolor: 'rgba(56,189,248,0.07)',
                                            border: '1px solid rgba(56,189,248,0.15)',
                                            color: 'var(--accent-color)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {item.icon}
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.68rem', lineHeight: 1.2 }}>
                                            {item.label}
                                        </Typography>
                                        {item.href ? (
                                            <Link
                                                href={item.href}
                                                sx={{ color: 'var(--text-color-2)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 500, '&:hover': { color: 'var(--accent-color)' } }}
                                            >
                                                {item.value}
                                            </Link>
                                        ) : (
                                            <Typography variant="body2" sx={{ color: 'var(--text-color-2)', fontSize: '0.85rem', fontWeight: 500 }}>
                                                {item.value}
                                            </Typography>
                                        )}
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: 'var(--border-color)', opacity: 0.5 }} />

                {/* ── Bottom bar ── */}
                <Box
                    sx={{
                        mt: 3,
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Typography variant="caption" sx={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                        © {new Date().getFullYear()} Shravan Rasamalla. All rights reserved.
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                        {!loading && visitorCount !== null && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                                <Box
                                    sx={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: '50%',
                                        bgcolor: '#10b981',
                                        boxShadow: '0 0 6px #10b981',
                                        animation: 'footerPulse 2s infinite',
                                        flexShrink: 0,
                                    }}
                                />
                                <Typography variant="caption" sx={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.73rem' }}>
                                    {visitorCount.toLocaleString()} visitors
                                </Typography>
                            </Box>
                        )}

                        <IconButton
                            onClick={scrollToTop}
                            size="small"
                            aria-label="Back to top"
                            title="Back to top"
                            sx={{
                                color: 'var(--text-muted)',
                                border: '1px solid var(--border-color)',
                                width: 30,
                                height: 30,
                                transition: 'all 0.22s ease',
                                '&:hover': {
                                    color: 'var(--accent-color)',
                                    borderColor: 'var(--accent-color)',
                                    transform: 'translateY(-2px)',
                                    bgcolor: 'rgba(56,189,248,0.06)',
                                },
                            }}
                        >
                            <HiArrowUp size={13} />
                        </IconButton>
                    </Box>
                </Box>
            </Container>

            <style>{`
                @keyframes footerPulse {
                    0%   { opacity: 1; transform: scale(1); }
                    50%  { opacity: 0.45; transform: scale(1.35); }
                    100% { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </Box>
    );
};

export default Footer;
