import React from 'react';


interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="h-screen w-screen bg-soviet-green text-soviet-accent font-mono relative overflow-hidden flex flex-col">
            {/* CRT Overlay Effects */}
            <div className="crt-screen pointer-events-none fixed inset-0 z-50"></div>

            {/* Vignette */}
            <div className="pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]"></div>

            {/* Main Content */}
            <main className="relative z-10 p-4 md:p-8 flex-1 flex flex-col min-h-0 overflow-hidden">
                <header className="mb-4 md:mb-8 border-b-2 border-soviet-red pb-4 flex justify-between items-center shrink-0">
                    <div>
                        <h1 className="text-2xl md:text-6xl font-stencil text-soviet-red tracking-wider uppercase text-glow">
                            KGB ARCHIVE
                        </h1>
                        <p className="text-[10px] md:text-base text-soviet-dark-red opacity-80 mt-1">
                            MINISTRY OF DEFENSE // USSR // TOP SECRET
                        </p>
                    </div>
                    <div className="hidden md:block text-right">
                        <p className="text-xs text-crt-green">SYSTEM STATUS: ONLINE</p>
                        <p className="text-xs text-crt-green">ENCRYPTION: MAX</p>
                    </div>
                </header>

                <div className="flex-grow flex flex-col min-h-0 relative overflow-hidden">
                    {children}
                </div>

                <footer className="mt-4 md:mt-8 border-t border-soviet-green pt-4 text-center text-xs opacity-60 shrink-0">
                    <p>UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED. VIOLATORS WILL BE PROSECUTED.</p>
                    <p className="mt-1 font-sans">© 198X SOVIET UNION</p>
                </footer>
            </main>
        </div>
    );
};

export default Layout;
