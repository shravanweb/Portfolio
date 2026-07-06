import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { cleanupAdSense, isAdSenseAllowedPath } from '../utils/adsenseGuard';

const useAdSenseRouteGuard = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        if (!isAdSenseAllowedPath(pathname)) {
            cleanupAdSense();
        }
    }, [pathname]);
};

export default useAdSenseRouteGuard;
