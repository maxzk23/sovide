import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const StrategicMap: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const { t } = useLanguage();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="h-full flex flex-col font-mono">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 border-b-2 border-soviet-red pb-2 gap-4 md:gap-0">
                <h2 className="text-2xl md:text-3xl font-stencil text-soviet-red leading-none">
                    {t('map.title')}
                </h2>
                <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
                    <div className="text-right font-mono text-sm opacity-80">
                        OP-CLOCK: <span className="text-soviet-green">{currentTime.toISOString().split('T')[1].split('.')[0]} Z</span>
                    </div>
                    <button onClick={onBack} className="text-xs md:text-sm font-bold text-soviet-red border border-soviet-red hover:bg-soviet-red hover:text-black transition-colors px-4 py-1 uppercase tracking-wider bg-black/50 shrink-0">
                        {t('global.return')}
                    </button>
                </div>
            </div>

            {/* Mobile: Stacked Layout / Desktop: Overlaid Map */}
            <div className="flex-grow flex flex-col md:block relative border border-soviet-red bg-black/50 overflow-y-auto overflow-x-hidden md:overflow-hidden">

                {/* HUD Panel: Top Left (Satellite) */}
                <div className="order-1 md:absolute md:top-4 md:left-4 z-20 w-full md:w-auto p-4 md:p-0 bg-black/80 md:bg-transparent border-b border-soviet-red md:border-none">
                    <div className="bg-black/80 border border-soviet-red p-3 mb-2 flex items-center space-x-3 w-full md:w-56">
                        <div className="w-3 h-3 rounded-full bg-soviet-red animate-pulse"></div>
                        <span className="font-bold tracking-widest text-sm">{t('map.satellite')}</span>
                    </div>
                    <div className="text-xs font-mono opacity-60">FRQ: 8.442 GHz (Encrypted)</div>
                </div>

                {/* The Map Layer */}
                <div className="order-2 flex-grow relative overflow-hidden min-h-[300px]">
                    {/* Abstract Map Grid */}
                    <div className="absolute inset-0 z-0"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(204, 0, 0, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(204, 0, 0, 0.3) 1px, transparent 1px)',
                            backgroundSize: '40px 40px'
                        }}>
                    </div>

                    {/* Stylized "Map" using SVG */}
                    <svg viewBox="0 0 800 400" className="absolute inset-0 w-full h-full opacity-80 z-10 pointer-events-none">
                        {/* Rough outline of USSR/Warsaw pact regions - very abstract */}
                        <path d="M450,100 Q600,80 700,120 T780,200 T650,250 T500,220 T400,180 Q420,120 450,100" fill="rgba(204, 0, 0, 0.2)" stroke="#cc0000" strokeWidth="2" />
                        <path d="M300,150 Q350,140 400,180 T400,250 T320,280 T280,220 Q290,170 300,150" fill="rgba(204, 0, 0, 0.2)" stroke="#cc0000" strokeWidth="2" />

                        {/* "Western" targets */}
                        <circle cx="150" cy="180" r="5" fill="none" stroke="#cc0000" strokeWidth="2">
                            <animate attributeName="r" from="2" to="15" dur="1.5s" repeatCount="indefinite" />
                            <animate attributeName="opacity" from="1" to="0" dur="1.5s" repeatCount="indefinite" />
                        </circle>
                        <text x="160" y="185" fill="#cc0000" fontSize="10" className="font-mono">TARGET ALPHA</text>
                    </svg>
                </div>

                {/* HUD Panel: Bottom Left (Classified Facility) */}
                <div className="order-4 md:absolute md:bottom-4 md:left-4 z-20 w-full md:w-auto p-4 md:p-0 bg-black/80 md:bg-transparent border-t border-soviet-red md:border-none md:mt-0 mt-4">
                    <div className="bg-black/90 border-2 border-dashed border-soviet-red p-3 w-full md:w-72 relative group">

                        {/* Classified Tape Overlay */}
                        <div className="absolute -top-3 -left-3 bg-yellow-500 text-black font-bold text-[10px] px-2 py-0.5 transform -rotate-12 border border-black z-30 shadow-md">
                            {t('map.classified')}
                        </div>
                        <div className="relative flex flex-col gap-2">
                            <div className="flex justify-between items-center border-b border-soviet-red/50 pb-1">
                                <span className="text-soviet-red font-stencil text-sm tracking-wider">
                                    <div className="absolute top-1 right-2 w-1.5 h-1.5 bg-yellow-500 rounded-full animate-ping"></div>
                                </span>
                                <span className="font-stencil text-lg tracking-widest opacity-90 relative z-10">{t('map.restricted')}</span>
                            </div>

                            <div className="relative h-48 border border-soviet-red/30 overflow-hidden bg-black flex items-center justify-center p-2">
                                {/* Scanline effect */}
                                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] z-10 pointer-events-none"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-red-500/10 to-transparent animate-pulse pointer-events-none"></div>

                                <img
                                    src="/loced.png"
                                    alt="Classified Facility"
                                    className="object-contain w-full h-full opacity-60 mix-blend-luminosity filter contrast-125 sepia-[.3] hue-rotate-[-30deg]"
                                />

                                {/* Access Denied Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="border border-red-500/50 bg-black/60 px-2 py-1 transform -rotate-12 backdrop-blur-sm">
                                        <span className="text-red-500 font-stencil text-xl tracking-widest opacity-80 shadow-red-500 text-shadow-sm blur-[0.5px]">{t('map.access.denied')}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-2 text-[10px] md:text-xs">
                                <div className="flex justify-between border-b border-soviet-red/30 pb-1 mb-1 group-hover:blur-0 blur-sm transition-all duration-500">
                                    <span className="opacity-60">{t('map.designation')}</span>
                                    <span className="font-bold text-soviet-red">OBJ-705</span>
                                </div>
                                <div className="flex justify-between border-b border-soviet-red/30 pb-1 mb-1 group-hover:blur-0 blur-sm transition-all duration-500">
                                    <span className="opacity-60">{t('map.location')}</span>
                                    <span className="font-bold">SIBERIAN SECTOR 4</span>
                                </div>
                                <div className="flex justify-between group-hover:blur-0 blur-sm transition-all duration-500">
                                    <span className="opacity-60">{t('map.status')}</span>
                                    <span className="font-bold animate-pulse text-yellow-500">ACTIVE - LOCKDOWN</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* HUD Panel: Bottom Right (Defcon) */}
                <div className="order-3 md:absolute md:bottom-4 md:right-4 z-20 w-full md:w-auto p-4 md:p-0 bg-black/80 md:bg-transparent border-t border-soviet-red md:border-none">
                    <div className="bg-black/80 border border-soviet-red p-3 w-full md:w-48 text-center md:text-right">
                        <div className="text-xs opacity-70 mb-1">{t('map.defcon')}</div>
                        <div className="text-4xl font-stencil text-soviet-red animate-pulse">2</div>
                    </div>
                    <div className="mt-2 text-xs font-mono text-right hidden md:block">
                        <span className="opacity-60">{t('map.interceptors')}</span> <span className="text-yellow-500">{t('map.interceptors.status')}</span>
                    </div>
                    <div className="w-full bg-soviet-red/30 h-1 mt-2">
                        <motion.div
                            className="h-full bg-soviet-red"
                            animate={{ width: ["10%", "60%", "30%", "80%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StrategicMap;
