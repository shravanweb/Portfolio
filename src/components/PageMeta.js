import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://portfolio-a3t6-three.vercel.app';

const PAGE_META = {
    '/': {
        title: 'Rasamalla Shravan - Frontend Developer & UI Designer | Portfolio',
        description:
            'Portfolio of Shravan Rasamalla - Professional Frontend Architect & UI Designer with 7+ years of expertise in creating premium digital experiences using React and modern web technologies.',
    },
    '/about': {
        title: 'About Shravan Rasamalla | Frontend Architect & UI Designer',
        description:
            'Learn about Shravan Rasamalla, a Frontend Architect and UI/UX specialist with 7+ years of experience building high-performance React applications and human-centric digital products.',
    },
    '/contact': {
        title: 'Contact Shravan Rasamalla | Hire a Frontend Developer',
        description:
            'Get in touch with Shravan Rasamalla for freelance projects, full-time opportunities, and strategic frontend development partnerships.',
    },
    '/privacy': {
        title: 'Privacy Policy | Shravan Rasamalla Portfolio',
        description: 'Privacy policy for the Shravan Rasamalla portfolio website.',
    },
    '/terms': {
        title: 'Terms and Conditions | Shravan Rasamalla Portfolio',
        description: 'Terms and conditions for using the Shravan Rasamalla portfolio website.',
    },
    '/disclaimer': {
        title: 'Disclaimer | Shravan Rasamalla Portfolio',
        description: 'Disclaimer for the Shravan Rasamalla portfolio website.',
    },
    '/cookie-policy': {
        title: 'Cookie Policy | Shravan Rasamalla Portfolio',
        description: 'Cookie policy for the Shravan Rasamalla portfolio website.',
    },
};

const resolveMeta = (pathname) => {
    if (PAGE_META[pathname]) {
        return PAGE_META[pathname];
    }

    if (pathname.startsWith('/privacy')) return PAGE_META['/privacy'];
    if (pathname.startsWith('/terms')) return PAGE_META['/terms'];
    if (pathname.startsWith('/contact')) return PAGE_META['/contact'];
    if (pathname.startsWith('/about')) return PAGE_META['/about'];
    if (pathname.startsWith('/cookie')) return PAGE_META['/cookie-policy'];

    return PAGE_META['/'];
};

const PageMeta = () => {
    const { pathname } = useLocation();
    const meta = resolveMeta(pathname);
    const canonical = `${SITE_URL}${pathname === '/' ? '' : pathname}`;

    return (
        <Helmet>
            <title>{meta.title}</title>
            <meta name="title" content={meta.title} />
            <meta name="description" content={meta.description} />
            <link rel="canonical" href={canonical} />
            <meta property="og:title" content={meta.title} />
            <meta property="og:description" content={meta.description} />
            <meta property="og:url" content={canonical} />
            <meta property="twitter:title" content={meta.title} />
            <meta property="twitter:description" content={meta.description} />
        </Helmet>
    );
};

export default PageMeta;
