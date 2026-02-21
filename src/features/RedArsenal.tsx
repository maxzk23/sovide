import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const weapons = [
    {
        id: 'ak-47',
        name: 'AK-47',
        type: 'weapon.ak-47.type',
        year: '1949',
        designer: 'weapon.ak-47.designer',
        status: 'weapon.ak-47.status',
        description: 'weapon.ak-47.desc',
        specs: {
            caliber: '7.62×39mm',
            rateOfFire: '600 rounds/min',
            range: '350m',
            weight: '3.47 kg',
        }
    },
    {
        id: 't-34',
        name: 'T-34/85',
        type: 'weapon.t-34.type',
        year: '1944',
        designer: 'weapon.t-34.designer',
        status: 'weapon.t-34.status',
        description: 'weapon.t-34.desc',
        specs: {
            armament: '85mm ZiS-S-53 gun',
            armor: '45-90mm',
            speed: '53 km/h',
            crew: '5',
        }
    },
    {
        id: 'mig-21',
        name: 'MiG-21 "Fishbed"',
        type: 'weapon.mig-21.type',
        year: '1959',
        designer: 'weapon.mig-21.designer',
        status: 'weapon.mig-21.status',
        description: 'weapon.mig-21.desc',
        specs: {
            maxSpeed: 'Mach 2.05',
            range: '1,210 km',
            ceiling: '17,800 m',
            armament: 'GSh-23L cannon',
        }
    },
    {
        id: 'tsar-bomba',
        name: 'AN602 "Tsar Bomba"',
        type: 'weapon.tsar-bomba.type',
        year: '1961',
        designer: 'weapon.tsar-bomba.designer',
        status: 'weapon.tsar-bomba.status',
        description: 'weapon.tsar-bomba.desc',
        specs: {
            yield: '50 Megatons',
            weight: '27,000 kg',
            length: '8 m',
            diameter: '2.1 m',
        }
    },
    {
        id: 'rpg-7',
        name: 'RPG-7',
        type: 'weapon.rpg-7.type',
        year: '1961',
        designer: 'weapon.rpg-7.designer',
        status: 'weapon.rpg-7.status',
        description: 'weapon.rpg-7.desc',
        specs: {
            caliber: '40mm (tube), 85mm (warhead)',
            effectiveRange: '330m',
            weight: '7 kg',
            rateOfFire: '4-6 rounds/min',
        }
    },
    {
        id: 'mi-24',
        name: 'Mi-24 "Hind"',
        type: 'weapon.mi-24.type',
        year: '1972',
        designer: 'weapon.mi-24.designer',
        status: 'weapon.mi-24.status',
        description: 'weapon.mi-24.desc',
        specs: {
            maxSpeed: '335 km/h',
            range: '450 km',
            armament: 'YakB-12.7 machine gun, rockets, bombs',
            crew: '2-3',
        }
    },
    {
        id: 'svd',
        name: 'Dragunov SVD',
        type: 'weapon.svd.type',
        year: '1963',
        designer: 'weapon.svd.designer',
        status: 'weapon.svd.status',
        description: 'weapon.svd.desc',
        specs: {
            caliber: '7.62×54mmR',
            effectiveRange: '800m',
            weight: '4.30 kg',
            action: 'Gas-operated, rotating bolt',
        }
    },
    {
        id: 'katyusha',
        name: 'BM-13 "Katyusha"',
        type: 'weapon.katyusha.type',
        year: '1939',
        designer: 'weapon.katyusha.designer',
        status: 'weapon.katyusha.status',
        description: 'weapon.katyusha.desc',
        specs: {
            caliber: '132mm',
            rockets: '16',
            range: '8.5 km',
            platform: 'ZIS-6 Truck',
        }
    },
    {
        id: 'ppsh-41',
        name: 'PPSh-41',
        type: 'weapon.ppsh-41.type',
        year: '1941',
        designer: 'weapon.ppsh-41.designer',
        status: 'weapon.ppsh-41.status',
        description: 'weapon.ppsh-41.desc',
        specs: {
            caliber: '7.62×25mm Tokarev',
            rateOfFire: '900 rounds/min',
            magazine: '71-round drum',
            weight: '3.63 kg',
        }
    },
    {
        id: 'mosin-nagant',
        name: 'Mosin-Nagant M91/30',
        type: 'weapon.mosin-nagant.type',
        year: '1891',
        designer: 'weapon.mosin-nagant.designer',
        status: 'weapon.mosin-nagant.status',
        description: 'weapon.mosin-nagant.desc',
        specs: {
            caliber: '7.62×54mmR',
            range: '500m (iron sights)',
            action: 'Bolt action',
            weight: '4.0 kg',
        }
    },
    {
        id: 't-72',
        name: 'T-72 "Ural"',
        type: 'weapon.t-72.type',
        year: '1973',
        designer: 'weapon.t-72.designer',
        status: 'weapon.t-72.status',
        description: 'weapon.t-72.desc',
        specs: {
            armament: '125mm 2A46M smoothbore',
            armor: 'Composite + ERA',
            speed: '60 km/h',
            crew: '3',
        }
    },
    {
        id: 'typhoon',
        name: 'Typhoon Class (Project 941)',
        type: 'weapon.typhoon.type',
        year: '1981',
        designer: 'weapon.typhoon.designer',
        status: 'weapon.typhoon.status',
        description: 'weapon.typhoon.desc',
        specs: {
            displacement: '48,000 tons (submerged)',
            length: '175 m',
            armament: '20x R-39 SLBMs',
            speed: '27 knots',
        }
    },
    {
        id: 'mig-29',
        name: 'MiG-29 "Fulcrum"',
        type: 'weapon.mig-29.type',
        year: '1982',
        designer: 'weapon.mig-29.designer',
        status: 'weapon.mig-29.status',
        description: 'weapon.mig-29.desc',
        specs: {
            maxSpeed: 'Mach 2.25',
            range: '1,430 km',
            ceiling: '18,000 m',
            armament: 'GSh-30-1 cannon, missiles',
        }
    },
];

const RedArsenal: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedWeapon, setSelectedWeapon] = useState<typeof weapons[0] | null>(null);
    const { t } = useLanguage();

    return (
        <div className="h-full flex flex-col">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 border-b-2 border-soviet-red pb-2 gap-4 md:gap-0">
                <h2 className="text-2xl md:text-3xl font-stencil text-soviet-red leading-none">
                    {t('arsenal.title')}
                </h2>
                <button onClick={onBack} className="text-xs md:text-sm font-bold text-soviet-red border border-soviet-red hover:bg-soviet-red hover:text-black transition-colors px-4 py-1 uppercase tracking-wider bg-black/50">
                    {t('global.return')}
                </button>
            </div>

            <div className="flex flex-col md:grid md:grid-cols-3 gap-6 flex-grow overflow-hidden pr-2">
                {/* Weapon List */}
                <div className="h-[40%] md:h-full md:col-span-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar border-b md:border-b-0 md:border-r border-soviet-red/30 pb-4 md:pb-0">
                    {weapons.map((weapon) => (
                        <motion.div
                            key={weapon.id}
                            whileHover={{ scale: 1.02, x: 5 }}
                            onClick={() => setSelectedWeapon(weapon)}
                            className={`p-4 border border-soviet-red cursor-pointer transition-colors ${selectedWeapon?.id === weapon.id ? 'bg-soviet-red text-white' : 'bg-black/40 hover:bg-black/60 text-soviet-paper'}`}
                        >
                            <div className="flex justify-between items-start">
                                <span className="font-bold text-lg">{weapon.name}</span>
                                <span className="text-xs opacity-70 border border-current px-1">{t(weapon.type as any)}</span>
                            </div>
                            <p className={`text-xs mt-2 font-mono ${selectedWeapon?.id === weapon.id ? 'text-soviet-paper/80' : 'text-soviet-paper/50'}`}>
                                {t('arsenal.ref')} {weapon.id.toUpperCase()}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Weapon Details (Index Card) */}
                <div className="h-[60%] md:h-full md:col-span-2 overflow-y-auto custom-scrollbar">
                    {selectedWeapon ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={selectedWeapon.id}
                            className="border-2 border-soviet-paper bg-soviet-paper text-black p-6 shadow-[0_0_15px_rgba(0,0,0,0.5)] relative rotate-0 md:rotate-1"
                        >
                            {/* Paper texture overlay could go here */}
                            <div className="absolute top-4 right-4 border-4 border-soviet-red text-soviet-red font-stencil text-xl px-2 opacity-80 -rotate-12">
                                {t('arsenal.topSecret')}
                            </div>

                            <h3 className="text-2xl font-bold font-serif border-b-2 border-black mb-4 pb-2">
                                {selectedWeapon.name}
                            </h3>

                            <div className="grid grid-cols-2 gap-4 mb-6 font-mono text-sm">
                                <div>
                                    <span className="font-bold block">{t('arsenal.designation')}</span> {t(selectedWeapon.type as any)}
                                </div>
                                <div>
                                    <span className="font-bold block">{t('arsenal.year')}</span> {selectedWeapon.year}
                                </div>
                                <div>
                                    <span className="font-bold block">{t('arsenal.designBureau')}</span> {t(selectedWeapon.designer as any)}
                                </div>
                                <div>
                                    <span className="font-bold block">{t('arsenal.status')}</span> {t(selectedWeapon.status as any)}
                                </div>
                            </div>

                            <div className="mb-6">
                                <span className="font-bold block font-mono text-sm mb-1">{t('arsenal.description')}</span>
                                <p className="font-serif leading-relaxed text-justice">
                                    {t(selectedWeapon.description as any)}
                                </p>
                            </div>

                            <div className="bg-black/5 p-4 border border-black font-mono text-xs">
                                <h4 className="font-bold border-b border-black mb-2 pb-1">{t('arsenal.techSpecs')}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                                    {Object.entries(selectedWeapon.specs).map(([key, value]) => (
                                        <div key={key} className="flex justify-between border-b border-black/10 pb-1 md:border-none md:pb-0">
                                            <span className="uppercase opacity-70">
                                                {key.replace(/([A-Z])/g, ' $1').trim()}:
                                            </span>
                                            <span className="font-bold">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button className="flex items-center space-x-2 text-soviet-red font-bold text-sm uppercase tracking-wider hover:underline bg-transparent border-none p-0">
                                    <span className="material-icons text-lg">download</span>
                                    <span>{t('arsenal.export')}</span>
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="h-full flex items-center justify-center border border-soviet-red opacity-30">
                            <p className="text-soviet-accent font-stencil text-2xl tracking-widest animate-pulse">{t('arsenal.select')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RedArsenal;
