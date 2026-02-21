import fs from 'fs';

const data = `ปี ค.ศ. 1935 (กลุ่ม 5 จอมพลแรก)
คลีเมนต์ โวโรชีลอฟ (Kliment Voroshilov)
มีฮาอิล ตูคาเชฟสกี (Mikhail Tukhachevsky)
อเล็กซานเดอร์ เยโกรอฟ (Alexander Yegorov)
เซมิออน บูดิออนนืย (Semyon Budyonny)
วาซีลี บลูเคอร์ (Vasily Blyukher)
ปี ค.ศ. 1940
เซมิออน ตีโมเชนโค (Semyon Timoshenko)
กรีโกรี คูลิก (Grigory Kulik)
โบริส ชาปอชนีคอฟ (Boris Shaposhnikov)
ปี ค.ศ. 1943
เกออร์กี จูคอฟ (Georgy Zhukov)
อเล็กซานเดอร์ วาซีเลฟสกี (Aleksandr Vasilevsky)
โจเซฟ สตาลิน (Joseph Stalin)
ปี ค.ศ. 1944
อีวาน โคเนฟ (Ivan Konev)
เลโอนิด โกโวลอฟ (Leonid Govorov)
คอนสแตนติน โรคอสซอฟสกี (Konstantin Rokossovsky)
โรดิออน มาลินอฟสกี (Rodion Malinovsky)
ฟิโอดอร์ ตอลบูคิน (Fyodor Tolbukhin)
คิริลล์ เมเรตสคอฟ (Kirill Meretskov)
ปี ค.ศ. 1945
ลาฟเรนตีย์ เบเรีย (Lavrentiy Beria)
ปี ค.ศ. 1946
วาซีลี โซโคลอฟสกี (Vasily Sokolovsky)
ปี ค.ศ. 1947
นีโคไล บุลกานิน (Nikolai Bulganin)
ปี ค.ศ. 1955
อีวาน บากราเมียน (Ivan Bagramyan)
เซอร์เกย์ บิริวซอฟ (Sergey Biryuzov)
อันเดรย์ เกรชโก (Andrei Grechko)
อันเดรย์ เยเรเมนโก (Andrei Yeryomenko)
คิริลล์ มอสคาเลนโก (Kirill Moskalenko)
วาซีลี ชุยคอฟ (Vasily Chuikov)
ปี ค.ศ. 1959
มัตเวย์ ซาฮารอฟ (Matvei Zakharov)
ปี ค.ศ. 1961
ฟิลิปป์ โกลิคอฟ (Filipp Golikov)
ปี ค.ศ. 1962
นีโคไล ครีลอฟ (Nikolai Krylov)
ปี ค.ศ. 1967
อีวาน ยาคูบอฟสกี (Ivan Yakubovsky)
ปี ค.ศ. 1968
พาเวล บาติตสกี (Pavel Batitsky)
ปิออตร์ โคเชวอย (Pyotr Koshevoy)
ปี ค.ศ. 1976
เลโอนิด เบรจเนฟ (Leonid Brezhnev)
ดมิทรี อุสตินอฟ (Dmitriy Ustinov)
ปี ค.ศ. 1977
วิกเตอร์ คูลิคอฟ (Viktor Kulikov)
นีโคไล โอการ์คอฟ (Nikolai Ogarkov)
ปี ค.ศ. 1978
เซอร์เกย์ โซโคลอฟ (Sergei Sokolov)
ปี ค.ศ. 1983
เซอร์เกย์ อัคโรเมเยฟ (Sergei Akhromeyev)
เซมิออน คูร์คอตคิน (Semyon Kurkotkin)
วาซีลี เปตรอฟ (Vasily Petrov)
ปี ค.ศ. 1990 (คนสุดท้ายก่อนสหภาพโซเวียตล่มสลาย)
ดมิทรี ยาซอฟ (Dmitry Yazov)`;

const lines = data.split('\n');
let currentYear = '';
const marshals = [];

const existingPersonnelNames = [
    'Georgy Zhukov',
    'Vasily Zaitsev',
    'Lyudmila Pavlichenko',
    'Yuri Gagarin',
    'Mikhail Kalashnikov'
];

for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const yearMatch = line.match(/ปี ค\.ศ\. (\d{4})/);
    if (yearMatch) {
        currentYear = yearMatch[1];
        continue;
    }

    const nameMatch = line.match(/^(?:\d+\.\s+)?(.+?)\s+\((.+?)\)$/);
    if (nameMatch) {
        let thaiName = nameMatch[1].trim();
        let engName = nameMatch[2].trim();

        if (existingPersonnelNames.includes(engName)) {
            continue;
        }

        const id = engName.toLowerCase().replace(/\s+/g, '-');
        const initials = engName.split(' ').map(n => n[0]).join('').toUpperCase();

        marshals.push(`    {
        id: '${id}',
        name: '${engName}',
        rank: 'Marshal of the Soviet Union',
        dob: 'UNKNOWN',
        status: 'Appointed ${currentYear}',
        serviceNumber: 'MSU-${currentYear}-${initials}',
        awards: ['Hero of the Soviet Union', 'Order of Lenin'],
        biography: 'Appointed Marshal of the Soviet Union in ${currentYear}.',
        specialization: 'Strategic Command'
    }`);
    } else {
        console.log('UNMATCHED LINE:', line);
    }
}

const existing = `    {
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
    }`;

fs.writeFileSync('c:/Users/ssheo/Downloads/เว็บลับ/src/features/new_personnel_array.txt', 'const personnel = [\n' + existing + ',\n' + marshals.join(',\n') + '\n];');
console.log('Generated new_personnel_array.txt');
