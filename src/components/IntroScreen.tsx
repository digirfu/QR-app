import { useEffect, useState } from 'react';

const IntroScreen = () => {
    const [logoAnimated, setLogoAnimated] = useState(false);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        // Logo animates up after 300ms
        const logoTimeout = setTimeout(() => {
            setLogoAnimated(true);
        }, 300);

        // Intro fades out after 2200ms
        const fadeTimeout = setTimeout(() => {
            setFadeOut(true);
        }, 2200);

        return () => {
            clearTimeout(logoTimeout);
            clearTimeout(fadeTimeout);
        };
    }, []);

    return (
        <div
            id="intro"
            className={`fixed inset-0 bg-white z-50 flex items-center justify-center ${fadeOut ? 'animate-introFade' : ''}`}
        >
            <img
                id="introLogo"
                src="/Company logo.png"
                className={`w-56 transition-opacity duration-300 ${logoAnimated ? 'animate-logoUp opacity-100' : 'opacity-0'}`}
                alt="Intro Logo"
            />
        </div>
    );
};

export default IntroScreen;
