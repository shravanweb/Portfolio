import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import {
    HiOutlineLightBulb,
    HiOutlineDeviceMobile,
    HiOutlineCode,
    HiOutlineArrowNarrowRight,
} from 'react-icons/hi';

const services = [
    {
        title: 'Creative Strategy',
        description:
            'Deep-dive analysis and architectural planning to ensure your digital product stands out in a crowded market.',
        icon: <HiOutlineLightBulb size={26} />,
        color: '#f59e0b',
        number: '01',
        bullets: ['Brand positioning', 'User research', 'Information architecture'],
    },
    {
        title: 'Responsive Design',
        description:
            'Pixel-perfect, adaptive interfaces that deliver a consistent and delightful experience across all screen sizes.',
        icon: <HiOutlineDeviceMobile size={26} />,
        color: '#2563eb',
        number: '02',
        bullets: ['Mobile-first UI', 'Design systems', 'Accessibility (WCAG)'],
    },
    {
        title: 'Full-Stack Development',
        description:
            'Scalable, high-performance web applications built with the latest technologies and engineering best practices.',
        icon: <HiOutlineCode size={26} />,
        color: '#7c3aed',
        number: '03',
        bullets: ['React / Next.js', 'REST & GraphQL APIs', 'CI/CD & Deployment'],
    },
];

const ServicesSection = () => {
    return (
        <Box
            id="services"
            sx={{
                py: { xs: 10, md: 16 },
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-color)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Decorative background blobs */}
            <Box sx={{
                position: 'absolute', top: -80, right: -80,
                width: 360, height: 360, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />
            <Box sx={{
                position: 'absolute', bottom: -60, left: -60,
                width: 280, height: 280, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            <Container maxWidth="lg">
                {/* ── Header ── */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    sx={{ textAlign: 'center', mb: { xs: 7, md: 9 } }}
                >
                    <span className="section-badge">Solutions</span>
                    <Typography variant="h2" className="section-title gradient-text" sx={{ mb: 2 }}>
                        Impactful Services
                    </Typography>
                    <Typography
                        sx={{
                            color: 'var(--text-muted)',
                            fontSize: '1.05rem',
                            maxWidth: 580,
                            mx: 'auto',
                            lineHeight: 1.8,
                        }}
                    >
                        Blending aesthetics with high-performance engineering to help brands
                        scale their digital presence.
                    </Typography>
                </Box>

                {/* ── Cards ── */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                        gap: 3.5,
                    }}
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={service.number}
                            initial={{ opacity: 0, y: 32 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            whileHover={{ y: -8 }}
                            style={{ height: '100%' }}
                        >
                            <Box
                                sx={{
                                    height: '100%',
                                    p: { xs: 3.5, md: 4 },
                                    borderRadius: 'var(--r-xl)',
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-sm)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 2.5,
                                    position: 'relative',
                                    overflow: 'hidden',
                                    transition: 'var(--transition-base)',
                                    '&:hover': {
                                        borderColor: `${service.color}44`,
                                        boxShadow: `0 20px 48px ${service.color}18`,
                                    },
                                    /* Large number watermark */
                                    '&::before': {
                                        content: `"${service.number}"`,
                                        position: 'absolute',
                                        top: -16,
                                        right: 20,
                                        fontSize: '7rem',
                                        fontWeight: 900,
                                        color: service.color,
                                        opacity: 0.05,
                                        lineHeight: 1,
                                        letterSpacing: '-4px',
                                        pointerEvents: 'none',
                                        userSelect: 'none',
                                    },
                                }}
                            >
                                {/* Icon box */}
                                <Box
                                    sx={{
                                        width: 52, height: 52,
                                        borderRadius: 'var(--r-md)',
                                        background: `${service.color}12`,
                                        border: `1px solid ${service.color}25`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: service.color,
                                        flexShrink: 0,
                                    }}
                                >
                                    {service.icon}
                                </Box>

                                <Typography sx={{ fontWeight: 800, fontSize: '1.18rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                                    {service.title}
                                </Typography>

                                <Typography sx={{ color: 'var(--text-muted)', lineHeight: 1.78, fontSize: '0.93rem' }}>
                                    {service.description}
                                </Typography>

                                {/* Bullet list */}
                                <Box sx={{ flex: 1 }}>
                                    {service.bullets.map((b) => (
                                        <Box key={b} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                            <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: service.color, flexShrink: 0 }} />
                                            <Typography sx={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{b}</Typography>
                                        </Box>
                                    ))}
                                </Box>

                                {/* Bottom accent */}
                                <Box
                                    sx={{
                                        mt: 'auto',
                                        pt: 2.5,
                                        borderTop: `1px solid ${service.color}20`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        color: service.color,
                                        fontSize: '0.78rem',
                                        fontWeight: 700,
                                        letterSpacing: '0.5px',
                                        textTransform: 'uppercase',
                                        cursor: 'default',
                                    }}
                                >
                                    <Box sx={{ width: 20, height: 2, background: service.color, borderRadius: 2 }} />
                                    {service.number}
                                    <HiOutlineArrowNarrowRight style={{ marginLeft: 'auto' }} />
                                </Box>
                            </Box>
                        </motion.div>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default ServicesSection;
