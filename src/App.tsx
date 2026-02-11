import { useEffect, useState } from 'react';
import IntroScreen from './components/IntroScreen';
import Header from './components/Header';
import Profile from './components/Profile';
import LinkCard from './components/LinkCard';
import BottomIcons from './components/BottomIcons';

function App() {
    const [contentVisible, setContentVisible] = useState(false);

    useEffect(() => {
        // Content becomes visible after intro animation sequences
        const timer = setTimeout(() => {
            setContentVisible(true);
        }, 2600);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <IntroScreen />

            <Header />

            <div className="flex justify-center">
                <main
                    id="content"
                    className={`w-full max-w-[420px] -mt-20 pb-10 transition-all duration-700 ${contentVisible ? 'animate-pageFade opacity-100' : 'opacity-0'
                        }`}
                >
                    <Profile />

                    {/* LINKS */}
                    <div className="px-6 mt-8 space-y-4">
                        <LinkCard
                            href="https://wa.me/918608470520"
                            icon="/icons/whatsapp.png"
                            label="WhatsApp"
                        />
                        <LinkCard
                            href="https://www.instagram.com/hello_digirfu/"
                            icon="/icons/instagram.png"
                            label="Instagram"
                        />
                        <LinkCard
                            href="https://www.digirfu.com/"
                            icon="/icons/website.png"
                            label="Website"
                        />
                    </div>

                    <BottomIcons />
                </main>
            </div>
        </>
    );
}

export default App;
