import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const personnel = [
    {
        id: 'leader-lenin',
        name: 'Vladimir Lenin',
        rank: 'Founder of the Soviet State',
        dob: '1870-04-22',
        status: '1922 - 1924',
        serviceNumber: 'LDR-1922-VL',
        awards: ['Order of the Red Banner of Labour'],
        biography: 'ผู้ก่อตั้งสหภาพโซเวียตและผู้นำการปฏิวัติบอลเชวิค (Founder of the Soviet Union and leader of the Bolshevik Revolution).',
        specialization: 'Political Leadership / Ideology'
    },
    {
        id: 'leader-stalin',
        name: 'Joseph Stalin',
        rank: 'General Secretary',
        dob: '1878-12-18',
        status: '1924 - 1953',
        serviceNumber: 'LDR-1924-JS',
        awards: ['Hero of the Soviet Union', 'Hero of Socialist Labour', 'Order of Victory (2x)'],
        biography: 'นำโซเวียตชนะสงครามโลกครั้งที่ 2 และเริ่มยุคสงครามเย็น (Led the Soviet Union to victory in WWII and initiated the Cold War era).',
        specialization: 'Supreme Command / Industrialization'
    },
    {
        id: 'leader-khrushchev',
        name: 'Nikita Khrushchev',
        rank: 'First Secretary',
        dob: '1894-04-15',
        status: '1953 - 1964',
        serviceNumber: 'LDR-1953-NK',
        awards: ['Hero of the Soviet Union', 'Hero of Socialist Labour (3x)'],
        biography: 'ยุค "ผ่อนคลาย" (De-Stalinization) และวิกฤตการณ์ขีปนาวุธคิวบา (De-Stalinization era and the Cuban Missile Crisis).',
        specialization: 'Political Leadership / Reform'
    },
    {
        id: 'leader-brezhnev',
        name: 'Leonid Brezhnev',
        rank: 'General Secretary',
        dob: '1906-12-19',
        status: '1964 - 1982',
        serviceNumber: 'LDR-1964-LB',
        awards: ['Hero of the Soviet Union (4x)', 'Hero of Socialist Labour'],
        biography: 'ยุคที่โซเวียตขยายอิทธิพลทางทหารสูงสุดแต่เศรษฐกิจเริ่มชะงักงัน (Era of maximum military expansion but economic stagnation).',
        specialization: 'Political Leadership / Military Expansion'
    },
    {
        id: 'leader-andropov',
        name: 'Yuri Andropov',
        rank: 'General Secretary',
        dob: '1914-06-15',
        status: '1982 - 1984',
        serviceNumber: 'LDR-1982-YA',
        awards: ['Hero of Socialist Labour'],
        biography: 'อดีตหัวหน้า KGB (ครองอำนาจสั้นๆ ก่อนเสียชีวิต) (Former KGB Chairman, brief rule before his death).',
        specialization: 'Intelligence / State Security'
    },
    {
        id: 'leader-chernenko',
        name: 'Konstantin Chernenko',
        rank: 'General Secretary',
        dob: '1911-09-24',
        status: '1984 - 1985',
        serviceNumber: 'LDR-1984-KC',
        awards: ['Hero of Socialist Labour (3x)'],
        biography: 'ครองอำนาจเพียง 1 ปี (เสียชีวิตขณะดำรงตำแหน่ง) (Ruled for only 1 year, died in office).',
        specialization: 'Party Administration'
    },
    {
        id: 'leader-gorbachev',
        name: 'Mikhail Gorbachev',
        rank: 'General Secretary / President',
        dob: '1931-03-02',
        status: '1985 - 1991',
        serviceNumber: 'LDR-1985-MG',
        awards: ['Nobel Peace Prize', 'Order of Lenin (3x)'],
        biography: 'ผู้ริเริ่มนโยบาย Glasnost และ Perestroika จนนำไปสู่การล่มสลายของโซเวียต (Initiated Glasnost and Perestroika, leading to the dissolution of the USSR).',
        specialization: 'Political Reform / Glasnost'
    },
    {
        id: 'zhukov-g-k',
        name: 'Georgy Zhukov',
        rank: 'Marshal of the Soviet Union',
        dob: '1896-12-01',
        status: 'DECEASED (1974)',
        serviceNumber: '00001-GZ',
        awards: ['Hero of the Soviet Union (4x)', 'Order of Victory (2x)'],
        biography: 'Chief of General Staff, Deputy Commander-in-Chief, Minister of Defence. Instrumental in the defense of Leningrad, Moscow, and Stalingrad. Led the final assault on Berlin.',
        specialization: 'Strategic Command / Armored Warfare'
    },
    {
        id: 'zaitsev-v-g',
        name: 'Vasily Zaitsev',
        rank: 'Captain',
        dob: '1915-03-23',
        status: 'DECEASED (1991)',
        serviceNumber: 'SN-225-VZ',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Legendary sniper of the 62nd Army. During the Battle of Stalingrad, he killed 225 soldiers and officers of the Wehrmacht and other Axis armies, including 11 enemy snipers.',
        specialization: 'Sharpshooter / Reconnaissance'
    },
    {
        id: 'pavlichenko-l-m',
        name: 'Lyudmila Pavlichenko',
        rank: 'Major',
        dob: '1916-07-12',
        status: 'DECEASED (1974)',
        serviceNumber: 'SN-309-LP',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Lady Death. The most successful female sniper in history with 309 confirmed kills. Served in the Red Army during the Siege of Odessa and the Siege of Sevastopol.',
        specialization: 'Sharpshooter / Instructor'
    },
    {
        id: 'gagarin-y-a',
        name: 'Yuri Gagarin',
        rank: 'Colonel',
        dob: '1934-03-09',
        status: 'DECEASED (1968)',
        serviceNumber: 'COS-001-YG',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Soviet Air Forces pilot and cosmonaut who became the first human to journey into outer space. His Vostok 1 spacecraft completed one orbit of Earth on 12 April 1961.',
        specialization: 'Cosmonaut / Test Pilot'
    },
    {
        id: 'kalashnikov-m-t',
        name: 'Mikhail Kalashnikov',
        rank: 'Lieutenant General',
        dob: '1919-11-10',
        status: 'DECEASED (2013)',
        serviceNumber: 'ENG-047-MK',
        awards: ['Hero of Socialist Labour (2x)', 'Hero of the Russian Federation'],
        biography: 'Russian lieutenant general, inventor, military engineer, writer, and small arms designer. He is most famous for developing the AK-47 assault rifle and its improvements.',
        specialization: 'Small Arms Design'
    },

    {
        id: 'kliment-voroshilov',
        name: 'Kliment Voroshilov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1935',
        serviceNumber: 'MSU-1935-KV',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1935.',
        specialization: 'Strategic Command'
    },
    {
        id: 'mikhail-tukhachevsky',
        name: 'Mikhail Tukhachevsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1935',
        serviceNumber: 'MSU-1935-MT',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1935.',
        specialization: 'Strategic Command'
    },
    {
        id: 'alexander-yegorov',
        name: 'Alexander Yegorov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1935',
        serviceNumber: 'MSU-1935-AY',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1935.',
        specialization: 'Strategic Command'
    },
    {
        id: 'semyon-budyonny',
        name: 'Semyon Budyonny',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1935',
        serviceNumber: 'MSU-1935-SB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1935.',
        specialization: 'Strategic Command'
    },
    {
        id: 'vasily-blyukher',
        name: 'Vasily Blyukher',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1935',
        serviceNumber: 'MSU-1935-VB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1935.',
        specialization: 'Strategic Command'
    },
    {
        id: 'semyon-timoshenko',
        name: 'Semyon Timoshenko',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1940',
        serviceNumber: 'MSU-1940-ST',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1940.',
        specialization: 'Strategic Command'
    },
    {
        id: 'grigory-kulik',
        name: 'Grigory Kulik',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1940',
        serviceNumber: 'MSU-1940-GK',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1940.',
        specialization: 'Strategic Command'
    },
    {
        id: 'boris-shaposhnikov',
        name: 'Boris Shaposhnikov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1940',
        serviceNumber: 'MSU-1940-BS',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1940.',
        specialization: 'Strategic Command'
    },
    {
        id: 'aleksandr-vasilevsky',
        name: 'Aleksandr Vasilevsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1943',
        serviceNumber: 'MSU-1943-AV',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1943.',
        specialization: 'Strategic Command'
    },
    {
        id: 'joseph-stalin',
        name: 'Joseph Stalin',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1943',
        serviceNumber: 'MSU-1943-JS',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1943.',
        specialization: 'Strategic Command'
    },
    {
        id: 'ivan-konev',
        name: 'Ivan Konev',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1944',
        serviceNumber: 'MSU-1944-IK',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1944.',
        specialization: 'Strategic Command'
    },
    {
        id: 'leonid-govorov',
        name: 'Leonid Govorov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1944',
        serviceNumber: 'MSU-1944-LG',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1944.',
        specialization: 'Strategic Command'
    },
    {
        id: 'konstantin-rokossovsky',
        name: 'Konstantin Rokossovsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1944',
        serviceNumber: 'MSU-1944-KR',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1944.',
        specialization: 'Strategic Command'
    },
    {
        id: 'rodion-malinovsky',
        name: 'Rodion Malinovsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1944',
        serviceNumber: 'MSU-1944-RM',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1944.',
        specialization: 'Strategic Command'
    },
    {
        id: 'fyodor-tolbukhin',
        name: 'Fyodor Tolbukhin',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1944',
        serviceNumber: 'MSU-1944-FT',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1944.',
        specialization: 'Strategic Command'
    },
    {
        id: 'kirill-meretskov',
        name: 'Kirill Meretskov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1944',
        serviceNumber: 'MSU-1944-KM',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1944.',
        specialization: 'Strategic Command'
    },
    {
        id: 'lavrentiy-beria',
        name: 'Lavrentiy Beria',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1945',
        serviceNumber: 'MSU-1945-LB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1945.',
        specialization: 'Strategic Command'
    },
    {
        id: 'vasily-sokolovsky',
        name: 'Vasily Sokolovsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1946',
        serviceNumber: 'MSU-1946-VS',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1946.',
        specialization: 'Strategic Command'
    },
    {
        id: 'nikolai-bulganin',
        name: 'Nikolai Bulganin',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1947',
        serviceNumber: 'MSU-1947-NB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1947.',
        specialization: 'Strategic Command'
    },
    {
        id: 'ivan-bagramyan',
        name: 'Ivan Bagramyan',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1955',
        serviceNumber: 'MSU-1955-IB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1955.',
        specialization: 'Strategic Command'
    },
    {
        id: 'sergey-biryuzov',
        name: 'Sergey Biryuzov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1955',
        serviceNumber: 'MSU-1955-SB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1955.',
        specialization: 'Strategic Command'
    },
    {
        id: 'andrei-grechko',
        name: 'Andrei Grechko',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1955',
        serviceNumber: 'MSU-1955-AG',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1955.',
        specialization: 'Strategic Command'
    },
    {
        id: 'andrei-yeryomenko',
        name: 'Andrei Yeryomenko',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1955',
        serviceNumber: 'MSU-1955-AY',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1955.',
        specialization: 'Strategic Command'
    },
    {
        id: 'kirill-moskalenko',
        name: 'Kirill Moskalenko',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1955',
        serviceNumber: 'MSU-1955-KM',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1955.',
        specialization: 'Strategic Command'
    },
    {
        id: 'vasily-chuikov',
        name: 'Vasily Chuikov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1955',
        serviceNumber: 'MSU-1955-VC',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1955.',
        specialization: 'Strategic Command'
    },
    {
        id: 'matvei-zakharov',
        name: 'Matvei Zakharov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1959',
        serviceNumber: 'MSU-1959-MZ',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1959.',
        specialization: 'Strategic Command'
    },
    {
        id: 'filipp-golikov',
        name: 'Filipp Golikov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1961',
        serviceNumber: 'MSU-1961-FG',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1961.',
        specialization: 'Strategic Command'
    },
    {
        id: 'nikolai-krylov',
        name: 'Nikolai Krylov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1962',
        serviceNumber: 'MSU-1962-NK',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1962.',
        specialization: 'Strategic Command'
    },
    {
        id: 'ivan-yakubovsky',
        name: 'Ivan Yakubovsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1967',
        serviceNumber: 'MSU-1967-IY',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1967.',
        specialization: 'Strategic Command'
    },
    {
        id: 'pavel-batitsky',
        name: 'Pavel Batitsky',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1968',
        serviceNumber: 'MSU-1968-PB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1968.',
        specialization: 'Strategic Command'
    },
    {
        id: 'pyotr-koshevoy',
        name: 'Pyotr Koshevoy',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1968',
        serviceNumber: 'MSU-1968-PK',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1968.',
        specialization: 'Strategic Command'
    },
    {
        id: 'leonid-brezhnev',
        name: 'Leonid Brezhnev',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1976',
        serviceNumber: 'MSU-1976-LB',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1976.',
        specialization: 'Strategic Command'
    },
    {
        id: 'dmitriy-ustinov',
        name: 'Dmitriy Ustinov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1976',
        serviceNumber: 'MSU-1976-DU',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1976.',
        specialization: 'Strategic Command'
    },
    {
        id: 'viktor-kulikov',
        name: 'Viktor Kulikov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1977',
        serviceNumber: 'MSU-1977-VK',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1977.',
        specialization: 'Strategic Command'
    },
    {
        id: 'nikolai-ogarkov',
        name: 'Nikolai Ogarkov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1977',
        serviceNumber: 'MSU-1977-NO',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1977.',
        specialization: 'Strategic Command'
    },
    {
        id: 'sergei-sokolov',
        name: 'Sergei Sokolov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1978',
        serviceNumber: 'MSU-1978-SS',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1978.',
        specialization: 'Strategic Command'
    },
    {
        id: 'sergei-akhromeyev',
        name: 'Sergei Akhromeyev',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1983',
        serviceNumber: 'MSU-1983-SA',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1983.',
        specialization: 'Strategic Command'
    },
    {
        id: 'semyon-kurkotkin',
        name: 'Semyon Kurkotkin',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1983',
        serviceNumber: 'MSU-1983-SK',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1983.',
        specialization: 'Strategic Command'
    },
    {
        id: 'vasily-petrov',
        name: 'Vasily Petrov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1983',
        serviceNumber: 'MSU-1983-VP',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1983.',
        specialization: 'Strategic Command'
    },
    {
        id: 'dmitry-yazov',
        name: 'Dmitry Yazov',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed 1990',
        serviceNumber: 'MSU-1990-DY',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in 1990.',
        specialization: 'Strategic Command'
    }
];

const topSecretPersonnel = {
    id: 'vegovelov-d-i',
    name: 'Docholov Ilyich Vegovelov',
    rank: 'General of the Army',
    dob: '1912-10-14',
    status: 'DECEASED (1988)',
    serviceNumber: '402-B-DIV',
    awards: [
        'Hero of the Soviet Union (2x)',
        'Order of Lenin (3x)',
        'Order of the Red Banner (4x)',
        'Medal for Bravery at Kursk'
    ],
    biography: 'Born in Yekaterinburg. Enlisted in 1931, Armor Academy graduate. Pioneered Deep Operation Doctrine. Commander of the 47th Armored Brigade at Kursk (1943), where his T-34 flanking maneuver destroyed German heavy armor in a prepared kill zone. Led vanguard forces in the Vistula-Oder Offensive (1945). Post-war Senior Advisor to the Ministry of Defense, championing MBT development and combined arms warfare.',
    specialization: 'Armored Warfare / Deep Operations'
};

const PersonnelArchive: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedPerson, setSelectedPerson] = useState<typeof personnel[0] | null>(null);
    const { t } = useLanguage();

    return (
        <div className="h-full flex flex-col font-mono text-soviet-paper">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 border-b-2 border-soviet-red pb-2 gap-4 md:gap-0">
                <h2 className="text-2xl md:text-3xl font-stencil text-soviet-red leading-none">
                    {t('personnel.title')}
                </h2>
                <button onClick={onBack} className="text-xs md:text-sm font-bold text-soviet-red border border-soviet-red hover:bg-soviet-red hover:text-black transition-colors px-4 py-1 uppercase tracking-wider bg-black/50">
                    {t('global.return')}
                </button>
            </div>

            <div className="flex flex-col md:grid md:grid-cols-3 gap-6 flex-grow overflow-hidden">
                {/* List */}
                <div className="h-[40%] md:h-full md:col-span-1 overflow-y-auto pr-2 space-y-4 border-b md:border-b-0 md:border-r border-soviet-red/30 pb-4 md:pb-0">

                    {/* Top Secret File */}
                    <div className="mb-4">
                        <motion.div
                            whileHover={{ scale: 1.02, x: 5 }}
                            onClick={() => setSelectedPerson(topSecretPersonnel)}
                            className={`p-3 border-2 border-dashed cursor-pointer transition-all ${selectedPerson?.id === topSecretPersonnel.id
                                ? 'border-soviet-red bg-soviet-red/20 text-white shadow-[0_0_10px_rgba(204,0,0,0.5)]'
                                : 'border-soviet-red bg-black/60 hover:bg-soviet-red/10 text-soviet-red'
                                }`}
                        >
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-stencil text-lg tracking-widest animate-pulse">{t('personnel.topSecret')}</span>
                                <span className="text-[10px] bg-soviet-red text-black px-1 font-bold">{t('map.classified')}</span>
                            </div>
                            <div className="flex justify-between items-baseline mt-2">
                                <span className="font-bold uppercase tracking-wider text-soviet-paper">
                                    {t(`personnel.${topSecretPersonnel.id}.name` as any) || topSecretPersonnel.name}
                                </span>
                            </div>
                            <div className="text-xs font-mono mt-1 opacity-60 text-soviet-red line-through">ID: {topSecretPersonnel.serviceNumber}</div>
                        </motion.div>
                    </div>

                    <div className="border-t border-soviet-red/30 pt-4 space-y-2">
                        <div className="text-xs text-soviet-red opacity-50 font-stencil mb-2">{t('personnel.standard')}</div>
                        {personnel.map((person) => (
                            <motion.div
                                key={person.id}
                                whileHover={{ scale: 1.02, x: 5 }}
                                onClick={() => setSelectedPerson(person)}
                                className={`p-3 border-l-4 cursor-pointer transition-all ${selectedPerson?.id === person.id
                                    ? 'border-soviet-red bg-white/10 text-white'
                                    : 'border-soviet-red/50 bg-black/40 hover:bg-black/60 hover:border-soviet-red text-soviet-paper/70'
                                    }`}
                            >
                                <div className="flex justify-between items-baseline">
                                    <span className="font-bold uppercase tracking-wider">
                                        {t(`personnel.${person.id}.name` as any) || person.name}
                                    </span>
                                    <span className="text-xs opacity-50">
                                        {t(`personnel.${person.id}.rank` as any) || person.rank}
                                    </span>
                                </div>
                                <div className="text-xs font-mono mt-1 opacity-60">ID: {person.serviceNumber}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Dossier View */}
                <div className="h-[60%] md:h-full md:col-span-2 overflow-y-auto">
                    {selectedPerson ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            key={selectedPerson.id}
                            className="bg-[#dcd0b9] text-black p-8 shadow-[0_0_20px_rgba(0,0,0,0.7)] relative min-h-[500px]"
                            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                        >
                            {/* Stamp */}
                            <div className="absolute top-8 right-8 border-4 border-soviet-red text-soviet-red font-stencil text-2xl px-4 py-1 opacity-70 -rotate-12 uppercase">
                                {t('personnel.confidential')}
                            </div>

                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="w-32 h-40 bg-gray-300 border border-black flex items-center justify-center shadow-inner shrink-0 leading-tight">
                                    <span className="text-xs text-center text-gray-500 font-mono whitespace-pre-line">{t('personnel.photo')}</span>
                                </div>
                                <div className="flex-grow">
                                    <h3 className="text-3xl font-bold font-serif border-b-2 border-black mb-2 uppercase tracking-wide">
                                        {t(`personnel.${selectedPerson.id}.name` as any) || selectedPerson.name}
                                    </h3>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-sm">
                                        <div><span className="font-bold">{t('personnel.rank')}</span> {t(`personnel.${selectedPerson.id}.rank` as any) || selectedPerson.rank}</div>
                                        <div><span className="font-bold">{t('personnel.serviceNo')}</span> {selectedPerson.serviceNumber}</div>
                                        <div><span className="font-bold">{t('personnel.dob')}</span> {t(`personnel.${selectedPerson.id}.dob` as any) || selectedPerson.dob}</div>
                                        <div><span className="font-bold">{t('personnel.status')}</span> {t(`personnel.${selectedPerson.id}.status` as any) || selectedPerson.status}</div>
                                        <div className="col-span-2"><span className="font-bold">{t('personnel.specialization')}</span> {t(`personnel.${selectedPerson.id}.spec` as any) || selectedPerson.specialization}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h4 className="font-bold border-b border-black mb-2 uppercase text-sm">{t('personnel.biography')}</h4>
                                <p className="font-serif leading-relaxed text-justify indent-8 whitespace-pre-line">
                                    {t(`personnel.${selectedPerson.id}.bio` as any) || selectedPerson.biography}
                                </p>
                            </div>

                            <div className="mt-6">
                                <h4 className="font-bold border-b border-black mb-2 uppercase text-sm">{t('personnel.awards')}</h4>
                                <ul className="list-disc list-inside font-serif text-sm">
                                    {(t(`personnel.${selectedPerson.id}.awards` as any) || selectedPerson.awards.join(', ')).split(',').map((award, i) => (
                                        <li key={i}>{award.trim()}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="absolute bottom-4 right-4 text-xs font-mono opacity-50">
                                ARCHIVE_REF: {selectedPerson.id.toUpperCase()} // CLASSIFIED_LEVEL_4
                            </div>
                        </motion.div>
                    ) : (
                        <div className="h-full flex items-center justify-center border-2 border-dashed border-soviet-red/30 opacity-50">
                            <p className="text-soviet-green font-stencil text-xl">{t('personnel.select')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PersonnelArchive;
