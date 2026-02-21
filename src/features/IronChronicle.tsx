import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const events = [
    { year: '1917', id: '1917', type: 'event' },
    { year: '1922', id: '1922', type: 'event' },
    { year: '1941', id: '1941', type: 'war' },
    { year: '1941-44', id: '1941_44', type: 'war' },
    { year: '1942-43', id: '1942_43', type: 'war' },
    { year: '1943', id: '1943', type: 'war' },
    { year: '1957', id: '1957', type: 'tech' },
    { year: '1961', id: '1961', type: 'tech' },
    { year: '1979-89', id: '1979_89', type: 'war' },
    { year: '1991', id: '1991', type: 'event' },
];

const IronChronicle: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
    const { t } = useLanguage();

    return (
        <div className="h-full flex flex-col font-mono">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 border-b-2 border-soviet-red pb-2 gap-4 md:gap-0">
                <h2 className="text-2xl md:text-3xl font-stencil text-soviet-red leading-none">
                    {t('chronicle.title')}
                </h2>
                <button onClick={onBack} className="text-xs md:text-sm font-bold text-soviet-red border border-soviet-red hover:bg-soviet-red hover:text-black transition-colors px-4 py-1 uppercase tracking-wider bg-black/50">
                    {t('global.return')}
                </button>
            </div>

            <div className="relative flex-grow flex flex-col md:flex-row overflow-hidden">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-soviet-red z-0 md:left-1/2 md:-ml-0.5"></div>

                <div className="overflow-y-auto flex-grow pr-4 relative z-10 space-y-8 py-4">
                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className={`flex items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                        >
                            <div className="w-full md:w-1/2 px-8">
                                <div
                                    className={`p-4 border-2 ${selectedEvent === event ? 'border-soviet-accent bg-soviet-accent/10' : 'border-soviet-red bg-black/80'} hover:border-soviet-accent transition-colors cursor-pointer relative`}
                                    onClick={() => setSelectedEvent(event)}
                                >
                                    <span className="absolute top-2 right-2 text-xs opacity-50">{t(`chronicle.type.${event.type}` as any)}</span>
                                    <h3 className="text-2xl font-bold text-soviet-red mb-1">{event.year}</h3>
                                    <h4 className="text-lg text-white font-bold">{t(`chronicle.events.${event.id}.title` as any)}</h4>
                                    <p className="text-sm text-soviet-paper mt-2 opacity-80">{t(`chronicle.events.${event.id}.desc` as any)}</p>
                                </div>
                            </div>
                            {/* Timeline Dot */}
                            <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-soviet-red border-2 border-white rounded-full"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IronChronicle;
