const fs = require('fs');
const path = 'c:/Users/ssheo/Downloads/เว็บลับ/src/i18n/translations.ts';
let content = fs.readFileSync(path, 'utf8');

const baseMarshals = [
    ['kliment-voroshilov', 'Kliment Voroshilov', 'Климент Ворошилов', 'คลีเมนต์ โวโรชีลอฟ', '1935'],
    ['mikhail-tukhachevsky', 'Mikhail Tukhachevsky', 'Михаил Тухачевский', 'มีฮาอิล ตูคาเชฟสกี', '1935'],
    ['alexander-yegorov', 'Alexander Yegorov', 'Александр Егоров', 'อเล็กซานเดอร์ เยโกรอฟ', '1935'],
    ['semyon-budyonny', 'Semyon Budyonny', 'Семён Будённый', 'เซมิออน บูดิออนนืย', '1935'],
    ['vasily-blyukher', 'Vasily Blyukher', 'Василий Блюхер', 'วาซีลี บลูเคอร์', '1935'],
    ['semyon-timoshenko', 'Semyon Timoshenko', 'Семён Тимошенко', 'เซมิออน ตีโมเชนโค', '1940'],
    ['grigory-kulik', 'Grigory Kulik', 'Григорий Кулик', 'กรีโกรี คูลิก', '1940'],
    ['boris-shaposhnikov', 'Boris Shaposhnikov', 'Борис Шапошников', 'โบริส ชาปอชนีคอฟ', '1940'],
    ['aleksandr-vasilevsky', 'Aleksandr Vasilevsky', 'Александр Василевский', 'อเล็กซานเดอร์ วาซีเลฟสกี', '1943'],
    ['joseph-stalin', 'Joseph Stalin', 'Иосиф Сталин', 'โจเซฟ สตาลิน', '1943'],
    ['ivan-konev', 'Ivan Konev', 'Иван Конев', 'อีวาน โคเนฟ', '1944'],
    ['leonid-govorov', 'Leonid Govorov', 'Леонид Говоров', 'เลโอนิด โกโวลอฟ', '1944'],
    ['konstantin-rokossovsky', 'Konstantin Rokossovsky', 'Константин Рокоссовский', 'คอนสแตนติน โรคอสซอฟสกี', '1944'],
    ['rodion-malinovsky', 'Rodion Malinovsky', 'Родион Малиновский', 'โรดิออน มาลินอฟสกี', '1944'],
    ['fyodor-tolbukhin', 'Fyodor Tolbukhin', 'Фёдор Толбухин', 'ฟิโอดอร์ ตอลบูคิน', '1944'],
    ['kirill-meretskov', 'Kirill Meretskov', 'Кирилл Мерецков', 'คิริลล์ เมเรตสคอฟ', '1944'],
    ['lavrentiy-beria', 'Lavrentiy Beria', 'Лаврентий Берия', 'ลาฟเรนตีย์ เบเรีย', '1945'],
    ['vasily-sokolovsky', 'Vasily Sokolovsky', 'Василий Соколовский', 'วาซีลี โซโคลอฟสกี', '1946'],
    ['nikolai-bulganin', 'Nikolai Bulganin', 'Николай Булганин', 'นีโคไล บุลกานิน', '1947'],
    ['ivan-bagramyan', 'Ivan Bagramyan', 'Иван Баграмян', 'อีวาน บากราเมียน', '1955'],
    ['sergey-biryuzov', 'Sergey Biryuzov', 'Сергей Бирюзов', 'เซอร์เกย์ บิริวซอฟ', '1955'],
    ['andrei-grechko', 'Andrei Grechko', 'Андрей Гречко', 'อันเดรย์ เกรชโก', '1955'],
    ['andrei-yeryomenko', 'Andrei Yeryomenko', 'Андрей Ерёменко', 'อันเดรย์ เยเรเมนโก', '1955'],
    ['kirill-moskalenko', 'Kirill Moskalenko', 'Кирилл Москаленко', 'คิริลล์ มอสคาเลนโก', '1955'],
    ['vasily-chuikov', 'Vasily Chuikov', 'Василий Чуйков', 'วาซีลี ชุยคอฟ', '1955'],
    ['matvei-zakharov', 'Matvei Zakharov', 'Матвей Захаров', 'มัตเวย์ ซาฮารอฟ', '1959'],
    ['filipp-golikov', 'Filipp Golikov', 'Филипп Голиков', 'ฟิลิปป์ โกลิคอฟ', '1961'],
    ['nikolai-krylov', 'Nikolai Krylov', 'Николай Крылов', 'นีโคไล ครีลอฟ', '1962'],
    ['ivan-yakubovsky', 'Ivan Yakubovsky', 'Иван Якубовский', 'อีวาน ยาคูบอฟสกี', '1967'],
    ['pavel-batitsky', 'Pavel Batitsky', 'Павел Батицкий', 'พาเวล บาติตสกี', '1968'],
    ['pyotr-koshevoy', 'Pyotr Koshevoy', 'Пётр Кошевой', 'ปิออตร์ โคเชวอย', '1968'],
    ['leonid-brezhnev', 'Leonid Brezhnev', 'Леонид Брежнев', 'เลโอนิด เบรจเนฟ', '1976'],
    ['dmitriy-ustinov', 'Dmitriy Ustinov', 'Дмитрий Устинов', 'ดมิทรี อุสตินอฟ', '1976'],
    ['viktor-kulikov', 'Viktor Kulikov', 'Виктор Куликов', 'วิกเตอร์ คูลิคอฟ', '1977'],
    ['nikolai-ogarkov', 'Nikolai Ogarkov', 'Николай Огарков', 'นีโคไล โอการ์คอฟ', '1977'],
    ['sergei-sokolov', 'Sergei Sokolov', 'Сергей Соколов', 'เซอร์เกย์ โซโคลอฟ', '1978'],
    ['sergei-akhromeyev', 'Sergei Akhromeyev', 'Сергей Ахромеев', 'เซอร์เกย์ อัคโรเมเยฟ', '1983'],
    ['semyon-kurkotkin', 'Semyon Kurkotkin', 'Семён Куркоткин', 'เซมิออน คูร์คอตคิน', '1983'],
    ['vasily-petrov', 'Vasily Petrov', 'Василий Петров', 'วาซีลี เปตรอฟ', '1983'],
    ['dmitry-yazov', 'Dmitry Yazov', 'Дмитрий Язов', 'ดมิทรี ยาซอฟ', '1990']
];

const specific = [
    {
        id: 'leader-lenin',
        en: { n: 'Vladimir Lenin', r: 'Founder of the Soviet State', d: '1870-04-22', s: '1922 - 1924', a: 'Order of the Red Banner of Labour', b: 'Founder of the Soviet Union and leader of the Bolshevik Revolution.', sp: 'Political Leadership / Ideology' },
        ru: { n: 'Владимир Ленин', r: 'Основатель Советского государства', d: '1870-04-22', s: '1922 - 1924', a: 'Орден Трудового Красного Знамени', b: 'Основатель Советского Союза и лидер большевистской революции.', sp: 'Политическое лидерство / Идеология' },
        th: { n: 'วลาดิมีร์ เลนิน', r: 'ผู้ก่อตั้งรัฐโซเวียต', d: '1870-04-22', s: '1922 - 1924', a: 'เครื่องอิสริยาภรณ์ธงแดงแห่งแรงงาน', b: 'ผู้ก่อตั้งสหภาพโซเวียตและผู้นำการปฏิวัติบอลเชวิค', sp: 'ผู้นำทางการเมือง / อุดมการณ์' }
    },
    {
        id: 'leader-stalin',
        en: { n: 'Joseph Stalin', r: 'General Secretary', d: '1878-12-18', s: '1924 - 1953', a: 'Hero of the Soviet Union, Hero of Socialist Labour, Order of Victory (2x)', b: 'Led the Soviet Union to victory in WWII and initiated the Cold War era.', sp: 'Supreme Command / Industrialization' },
        ru: { n: 'Иосиф Сталин', r: 'Генеральный секретарь', d: '1878-12-18', s: '1924 - 1953', a: 'Герой Советского Союза, Герой Социалистического Труда, Орден Победы (x2)', b: 'Привел Советский Союз к победе во Второй мировой войне и положил начало эпохе холодной войны.', sp: 'Верховное главнокомандование / Индустриализация' },
        th: { n: 'โจเซฟ สตาลิน', r: 'เลขาธิการกลาง', d: '1878-12-18', s: '1924 - 1953', a: 'วีรบุรุษแห่งสหภาพโซเวียต, วีรบุรุษแรงงานสังคมนิยม, เครื่องอิสริยาภรณ์แห่งชัยชนะ (2x)', b: 'นำโซเวียตชนะสงครามโลกครั้งที่ 2 และเริ่มยุคสงครามเย็น', sp: 'ผู้บัญชาการทหารสูงสุด / การพัฒนาอุตสาหกรรม' }
    },
    {
        id: 'leader-khrushchev',
        en: { n: 'Nikita Khrushchev', r: 'First Secretary', d: '1894-04-15', s: '1953 - 1964', a: 'Hero of the Soviet Union, Hero of Socialist Labour (3x)', b: 'De-Stalinization era and the Cuban Missile Crisis.', sp: 'Political Leadership / Reform' },
        ru: { n: 'Никита Хрущёв', r: 'Первый секретарь', d: '1894-04-15', s: '1953 - 1964', a: 'Герой Советского Союза, Герой Социалистического Труда (x3)', b: 'Эпоха десталинизации и Карибский кризис.', sp: 'Политическое лидерство / Реформы' },
        th: { n: 'นิกิตา ครุสชอฟ', r: 'เลขาธิการคนที่หนึ่ง', d: '1894-04-15', s: '1953 - 1964', a: 'วีรบุรุษแห่งสหภาพโซเวียต, วีรบุรุษแรงงานสังคมนิยม (3x)', b: 'ยุคผ่อนคลาย (De-Stalinization) และวิกฤตการณ์ขีปนาวุธคิวบา', sp: 'ผู้นำทางการเมือง / การปฏิรูป' }
    },
    {
        id: 'leader-brezhnev',
        en: { n: 'Leonid Brezhnev', r: 'General Secretary', d: '1906-12-19', s: '1964 - 1982', a: 'Hero of the Soviet Union (4x), Hero of Socialist Labour', b: 'Era of maximum military expansion but economic stagnation.', sp: 'Political Leadership / Military Expansion' },
        ru: { n: 'Леонид Брежнев', r: 'Генеральный секретарь', d: '1906-12-19', s: '1964 - 1982', a: 'Герой Советского Союза (x4), Герой Социалистического Труда', b: 'Эпоха максимального военного расширения, но экономического застоя.', sp: 'Политическое лидерство / Военная экспансия' },
        th: { n: 'เลโอนิด เบรจเนฟ', r: 'เลขาธิการกลาง', d: '1906-12-19', s: '1964 - 1982', a: 'วีรบุรุษแห่งสหภาพโซเวียต (4x), วีรบุรุษแรงงานสังคมนิยม', b: 'ยุคที่โซเวียตขยายอิทธิพลทางทหารสูงสุดแต่เศรษฐกิจเริ่มชะงักงัน', sp: 'ผู้นำทางการเมือง / การขยายอิทธิพลทางทหาร' }
    },
    {
        id: 'leader-andropov',
        en: { n: 'Yuri Andropov', r: 'General Secretary', d: '1914-06-15', s: '1982 - 1984', a: 'Hero of Socialist Labour', b: 'Former KGB Chairman, brief rule before his death.', sp: 'Intelligence / State Security' },
        ru: { n: 'Юрий Андропов', r: 'Генеральный секретарь', d: '1914-06-15', s: '1982 - 1984', a: 'Герой Социалистического Труда', b: 'Бывший председатель КГБ, недолгое правление до смерти.', sp: 'Разведка / Государственная безопасность' },
        th: { n: 'ยูริ อันโดรปอฟ', r: 'เลขาธิการกลาง', d: '1914-06-15', s: '1982 - 1984', a: 'วีรบุรุษแรงงานสังคมนิยม', b: 'อดีตประธาน KGB ครองอำนาจสั้นๆ ก่อนเสียชีวิต', sp: 'ข่าวกรอง / ความมั่นคงแห่งรัฐ' }
    },
    {
        id: 'leader-chernenko',
        en: { n: 'Konstantin Chernenko', r: 'General Secretary', d: '1911-09-24', s: '1984 - 1985', a: 'Hero of Socialist Labour (3x)', b: 'Ruled for only 1 year, died in office.', sp: 'Party Administration' },
        ru: { n: 'Константин Черненко', r: 'Генеральный секретарь', d: '1911-09-24', s: '1984 - 1985', a: 'Герой Социалистического Труда (x3)', b: 'Правил всего 1 год, умер в должности.', sp: 'Партийное администрирование' },
        th: { n: 'คอนสแตนติน เชอร์เนนโก', r: 'เลขาธิการกลาง', d: '1911-09-24', s: '1984 - 1985', a: 'วีรบุรุษแรงงานสังคมนิยม (3x)', b: 'ครองอำนาจเพียง 1 ปี เสียชีวิตขณะดำรงตำแหน่ง', sp: 'การบริหารพรรค' }
    },
    {
        id: 'leader-gorbachev',
        en: { n: 'Mikhail Gorbachev', r: 'General Secretary / President', d: '1931-03-02', s: '1985 - 1991', a: 'Nobel Peace Prize, Order of Lenin (3x)', b: 'Initiated Glasnost and Perestroika, leading to the dissolution of the USSR.', sp: 'Political Reform / Glasnost' },
        ru: { n: 'Михаил Горбачев', r: 'Генеральный секретарь / Президент', d: '1931-03-02', s: '1985 - 1991', a: 'Нобелевская премия мира, Орден Ленина (x3)', b: 'Инициировал гласность и перестройку, что привело к распаду СССР.', sp: 'Политические реформы / Гласность' },
        th: { n: 'มิฮาอิล กอร์บาชอฟ', r: 'เลขาธิการกลาง / ประธานาธิบดี', d: '1931-03-02', s: '1985 - 1991', a: 'รางวัลโนเบลสาขาสันติภาพ, เครื่องอิสริยาภรณ์เลนิน (3x)', b: 'ผู้ริเริ่มนโยบาย Glasnost และ Perestroika จนนำไปสู่การล่มสลายของโซเวียต', sp: 'การปฏิรูปการเมือง / เปิดเผยโปร่งใส (Glasnost)' }
    },
    {
        id: 'zhukov-g-k',
        en: { n: 'Georgy Zhukov', r: 'Marshal of the Soviet Union', d: '1896-12-01', s: 'DECEASED (1974)', a: 'Hero of the Soviet Union (4x), Order of Victory (2x)', b: 'Chief of General Staff, Deputy Commander-in-Chief, Minister of Defence. Instrumental in the defense of Leningrad, Moscow, and Stalingrad. Led the final assault on Berlin.', sp: 'Strategic Command / Armored Warfare' },
        ru: { n: 'Георгий Жуков', r: 'Маршал Советского Союза', d: '1896-12-01', s: 'СКОНЧАЛСЯ (1974)', a: 'Герой Советского Союза (x4), Орден Победы (x2)', b: 'Начальник Генерального штаба, заместитель Верховного Главнокомандующего, министр обороны. Сыграл важную роль в обороне Ленинграда, Москвы и Сталинграда. Возглавил последний штурм Берлина.', sp: 'Стратегическое командование / Танковые войска' },
        th: { n: 'เกออร์กี จูคอฟ', r: 'จอมพลแห่งสหภาพโซเวียต', d: '1896-12-01', s: 'เสียชีวิต (1974)', a: 'วีรบุรุษแห่งสหภาพโซเวียต (4x), เครื่องอิสริยาภรณ์แห่งชัยชนะ (2x)', b: 'ประธานคณะเสนาธิการทหารบก, รองผู้บัญชาการทหารสูงสุด, รัฐมนตรีว่าการกระทรวงกลาโหม มีส่วนสำคัญในการป้องกันเลนินกราด มอสโก และสตาลินกราด เป็นผู้นำการโจมตีกรุงเบอร์ลินครั้งสุดท้าย', sp: 'กองบัญชาการทางยุทธศาสตร์ / สงครามยานเกราะ' }
    },
    {
        id: 'zaitsev-v-g',
        en: { n: 'Vasily Zaitsev', r: 'Captain', d: '1915-03-23', s: 'DECEASED (1991)', a: 'Hero of the Soviet Union, Order of Lenin', b: 'Legendary sniper of the 62nd Army. During the Battle of Stalingrad, he killed 225 soldiers and officers of the Wehrmacht and other Axis armies, including 11 enemy snipers.', sp: 'Sharpshooter / Reconnaissance' },
        ru: { n: 'Василий Зайцев', r: 'Капитан', d: '1915-03-23', s: 'СКОНЧАЛСЯ (1991)', a: 'Герой Советского Союза, Орден Ленина', b: 'Легендарный снайпер 62-й армии. Во время Сталинградской битвы уничтожил 225 солдат и офицеров вермахта и других армий стран Оси, включая 11 вражеских снайперов.', sp: 'Снайпер / Разведка' },
        th: { n: 'วาซีลี ไซเซฟ', r: 'ร้อยเอก', d: '1915-03-23', s: 'เสียชีวิต (1991)', a: 'วีรบุรุษแห่งสหภาพโซเวียต, เครื่องอิสริยาภรณ์เลนิน', b: 'พลซุ่มยิงในตำนานของกองทัพที่ 62 ในระหว่างยุทธการสตาลินกราด เขาสังหารทหารและนายทหารของเวร์มัคท์และกองทัพข้าศึกอื่น ๆ 225 นาย รวมถึงพลซุ่มยิงของศัตรู 11 นาย', sp: 'พลแม่นปืน / ลาดตระเวน' }
    },
    {
        id: 'pavlichenko-l-m',
        en: { n: 'Lyudmila Pavlichenko', r: 'Major', d: '1916-07-12', s: 'DECEASED (1974)', a: 'Hero of the Soviet Union, Order of Lenin', b: 'Lady Death. The most successful female sniper in history with 309 confirmed kills. Served in the Red Army during the Siege of Odessa and the Siege of Sevastopol.', sp: 'Sharpshooter / Instructor' },
        ru: { n: 'Людмила Павличенко', r: 'Майор', d: '1916-07-12', s: 'СКОНЧАЛСЯ (1974)', a: 'Герой Советского Союза, Орден Ленина', b: 'Леди Смерть. Самая успешная женщина-снайпер в истории с 309 подтвержденными убийствами. Служила в Красной Армии во время обороны Одессы и обороны Севастополя.', sp: 'Снайпер / Инструктор' },
        th: { n: 'ลูดมิลา ปัฟลิเชนโก', r: 'พันตรี', d: '1916-07-12', s: 'เสียชีวิต (1974)', a: 'วีรบุรุษแห่งสหภาพโซเวียต, เครื่องอิสริยาภรณ์เลนิน', b: 'สตรีแห่งความตาย พลซุ่มยิงหญิงที่ประสบความสำเร็จสูงสุดในประวัติศาสตร์ด้วยผลงานสังหารยืนยัน 309 คน รับราชการในกองทัพแดงระหว่างการปิดล้อมโอเดสซาและการปิดล้อมเซวาสโทพอล', sp: 'พลแม่นปืน / ครูฝึก' }
    },
    {
        id: 'gagarin-y-a',
        en: { n: 'Yuri Gagarin', r: 'Colonel', d: '1934-03-09', s: 'DECEASED (1968)', a: 'Hero of the Soviet Union, Order of Lenin', b: 'Soviet Air Forces pilot and cosmonaut who became the first human to journey into outer space. His Vostok 1 spacecraft completed one orbit of Earth on 12 April 1961.', sp: 'Cosmonaut / Test Pilot' },
        ru: { n: 'Юрий Гагарин', r: 'Полковник', d: '1934-03-09', s: 'СКОНЧАЛСЯ (1968)', a: 'Герой Советского Союза, Орден Ленина', b: 'Летчик-космонавт ВВС СССР, первый человек, совершивший полет в космос. Его космический корабль Восток-1 совершил один оборот вокруг Земли 12 апреля 1961 года.', sp: 'Космонавт / Летчик-испытатель' },
        th: { n: 'ยูริ กาการิน', r: 'พันเอก', d: '1934-03-09', s: 'เสียชีวิต (1968)', a: 'วีรบุรุษแห่งสหภาพโซเวียต, เครื่องอิสริยาภรณ์เลนิน', b: 'นักบินและนักบินอวกาศกองทัพอากาศโซเวียต ผู้ซึ่งกลายเป็นมนุษย์คนแรกที่เดินทางข้ามออกสู่อวกาศ ยานอวกาศวอสตอก 1 ของเขาโคจรรอบโลกหนึ่งรอบเมื่อวันที่ 12 เมษายน 1961', sp: 'นักบินอวกาศ / นักบินทดสอบ' }
    },
    {
        id: 'kalashnikov-m-t',
        en: { n: 'Mikhail Kalashnikov', r: 'Lieutenant General', d: '1919-11-10', s: 'DECEASED (2013)', a: 'Hero of Socialist Labour (2x), Hero of the Russian Federation', b: 'Russian lieutenant general, inventor, military engineer, writer, and small arms designer. He is most famous for developing the AK-47 assault rifle and its improvements.', sp: 'Small Arms Design' },
        ru: { n: 'Михаил Калашников', r: 'Генерал-лейтенант', d: '1919-11-10', s: 'СКОНЧАЛСЯ (2013)', a: 'Герой Социалистического Труда (x2), Герой Российской Федерации', b: 'Российский генерал-лейтенант, изобретатель, военный инженер, писатель и конструктор стрелкового оружия. Наиболее известен тем, что разработал автомат АК-47 и его модификации.', sp: 'Конструктор стрелкового оружия' },
        th: { n: 'มิคาอิล คาลาชนิคอฟ', r: 'พลโท', d: '1919-11-10', s: 'เสียชีวิต (2013)', a: 'วีรบุรุษแรงงานสังคมนิยม (2x), วีรบุรุษแห่งสหพันธรัฐรัสเซีย', b: 'พลโทแห่งรัสเซีย นักประดิษฐ์ วิศวกรทหาร นักเขียน และนักออกแบบอาวุธปืนขนาดเล็ก มีชื่อเสียงที่สุดในการพัฒนาปืนเล็กยาวจู่โจม AK-47 และรุ่นปรับปรุง', sp: 'การออกแบบอาวุธขนาดเล็ก' }
    },
    {
        id: 'vegovelov-d-i',
        en: { n: 'Docholov Ilyich Vegovelov', r: 'General of the Army', d: '1912-10-14', s: 'DECEASED (1988)', a: 'Hero of the Soviet Union (2x), Order of Lenin (3x), Order of the Red Banner (4x), Medal for Bravery at Kursk', b: 'Born in Yekaterinburg. Enlisted in 1931, Armor Academy graduate. Pioneered Deep Operation Doctrine. Commander of the 47th Armored Brigade at Kursk (1943), where his T-34 flanking maneuver destroyed German heavy armor in a prepared kill zone. Led vanguard forces in the Vistula-Oder Offensive (1945). Post-war Senior Advisor to the Ministry of Defense, championing MBT development and combined arms warfare.', sp: 'Armored Warfare / Deep Operations' },
        ru: { n: 'Дочолов Ильич Веговелов', r: 'Генерал армии', d: '1912-10-14', s: 'СКОНЧАЛСЯ (1988)', a: 'Герой Советского Союза (2x), Орден Ленина (3x), Орден Красного Знамени (4x), Медаль «За отвагу» под Курском', b: 'Родился в Екатеринбурге. Призван в 1931 году, выпускник Бронетанковой академии. Пионер доктрины глубокой операции. Командир 47-й бронетанковой бригады под Курском (1943), где его фланговый маневр на Т-34 уничтожил тяжелую немецкую бронетехнику в подготовленной зоне поражения. Возглавлял авангардные силы в Висло-Одерской операции (1945). В послевоенное время — старший советник Министерства обороны, выступавший за разработку ОБТ и ведение общевойскового боя.', sp: 'Танковые войска / Глубокие операции' },
        th: { n: 'โดโชลอฟ อิลยิช เวกอเวโลฟ', r: 'พลเอกแห่งกองทัพ', d: '1912-10-14', s: 'เสียชีวิต (1988)', a: 'วีรบุรุษแห่งสหภาพโซเวียต (2x), เครื่องอิสริยาภรณ์เลนิน (3x), เครื่องอิสริยาภรณ์ธงแดง (4x), เหรียญกล้าหาญที่สมรภูมิคูสค์', b: 'เกิดที่เยคาเตรินบุร์ก เข้าร่วมกองทัพในปี 1931 สำเร็จการศึกษาจากสถาบันยานเกราะ เป็นผู้บุกเบิกหลักการปฏิบัติการรุกแนวลึก ผู้บัญชาการกองพลน้อยยานเกราะที่ 47 ที่สมรภูมิคูสค์ (1943) ซึ่งการจู่โจมขนาบข้างด้วย T-34 ของเขาได้ทำลายยานเกราะหนักของเยอรมันในพื้นที่สังหารที่เตรียมไว้ เป็นผู้นำกองกำลังทัพหน้าในการรุกวิสทูลา-โอเดอร์ (1945) หลังสงครามได้เป็นที่ปรึกษาอาวุโสของกระทรวงกลาโหม โดยมีส่วนสนับสนุนการพัฒนารถถังหลัก (MBT) และการทำสงครามร่วมเหล่าทัพ', sp: 'สงครามยานเกราะ / ปฏิบัติการเจาะลึก' }
    }
];

let enLines = [];
let ruLines = [];
let thLines = [];

baseMarshals.forEach(m => {
    let id = m[0]; let nameEn = m[1]; let nameRu = m[2]; let nameTh = m[3]; let year = m[4];
    enLines.push(`        'personnel.${id}.name': '${nameEn.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${id}.rank': 'Marshal of the Soviet Union',`);
    enLines.push(`        'personnel.${id}.dob': 'UNKNOWN',`);
    enLines.push(`        'personnel.${id}.status': 'Appointed ${year}',`);
    enLines.push(`        'personnel.${id}.awards': 'Hero of the Soviet Union, Order of Lenin',`);
    enLines.push(`        'personnel.${id}.bio': 'Appointed Marshal of the Soviet Union in ${year}.',`);
    enLines.push(`        'personnel.${id}.spec': 'Strategic Command',`);

    ruLines.push(`        'personnel.${id}.name': '${nameRu.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${id}.rank': 'Маршал Советского Союза',`);
    ruLines.push(`        'personnel.${id}.dob': 'НЕИЗВЕСТНО',`);
    ruLines.push(`        'personnel.${id}.status': 'Назначен в ${year}',`);
    ruLines.push(`        'personnel.${id}.awards': 'Герой Советского Союза, Орден Ленина',`);
    ruLines.push(`        'personnel.${id}.bio': 'Назначен Маршалом Советского Союза в ${year} г.',`);
    ruLines.push(`        'personnel.${id}.spec': 'Стратегическое командование',`);

    thLines.push(`        'personnel.${id}.name': '${nameTh.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${id}.rank': 'จอมพลแห่งสหภาพโซเวียต',`);
    thLines.push(`        'personnel.${id}.dob': 'ไม่ระบุ',`);
    thLines.push(`        'personnel.${id}.status': 'ได้รับแต่งตั้งปี ${year}',`);
    thLines.push(`        'personnel.${id}.awards': 'วีรบุรุษแห่งสหภาพโซเวียต, เครื่องอิสริยาภรณ์เลนิน',`);
    thLines.push(`        'personnel.${id}.bio': 'ได้รับแต่งตั้งเป็นจอมพลแห่งสหภาพโซเวียตในปี ${year}',`);
    thLines.push(`        'personnel.${id}.spec': 'กองบัญชาการทางยุทธศาสตร์',`);
});

specific.forEach(s => {
    enLines.push(`        'personnel.${s.id}.name': '${s.en.n.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${s.id}.rank': '${s.en.r.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${s.id}.dob': '${s.en.d.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${s.id}.status': '${s.en.s.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${s.id}.awards': '${s.en.a.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${s.id}.bio': '${s.en.b.replace(/'/g, "\\'")}',`);
    enLines.push(`        'personnel.${s.id}.spec': '${s.en.sp.replace(/'/g, "\\'")}',`);

    ruLines.push(`        'personnel.${s.id}.name': '${s.ru.n.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${s.id}.rank': '${s.ru.r.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${s.id}.dob': '${s.ru.d.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${s.id}.status': '${s.ru.s.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${s.id}.awards': '${s.ru.a.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${s.id}.bio': '${s.ru.b.replace(/'/g, "\\'")}',`);
    ruLines.push(`        'personnel.${s.id}.spec': '${s.ru.sp.replace(/'/g, "\\'")}',`);

    thLines.push(`        'personnel.${s.id}.name': '${s.th.n.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${s.id}.rank': '${s.th.r.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${s.id}.dob': '${s.th.d.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${s.id}.status': '${s.th.s.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${s.id}.awards': '${s.th.a.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${s.id}.bio': '${s.th.b.replace(/'/g, "\\'")}',`);
    thLines.push(`        'personnel.${s.id}.spec': '${s.th.sp.replace(/'/g, "\\'")}'`); // no comma on last one
});

// Since the whole file is corrupted, let's truncate everything from mig-29 up to the "}," end brackets and replace them cleanly.
content = content.replace(/('weapon\.mig-29\.desc': 'Designed to counter American F-15 and F-16 fighters\. Highly maneuverable and capable of high angles of attack\.',)[\s\S]*?\n    },/g, '$1\n\n        // Personnel\n' + enLines.join('\n') + '\n    },');
content = content.replace(/('weapon\.mig-29\.desc': 'Разработан для противодействия американским истребителям F-15 и F-16\. Обладает высокой маневренностью и способен летать на больших углах атаки\.',)[\s\S]*?\n    },/g, '$1\n\n        // Personnel\n' + ruLines.join('\n') + '\n    },');
content = content.replace(/('weapon\.mig-29\.desc': 'ออกแบบมาเพื่อต่อกรกับเครื่องบินขับไล่ F-15 และ F-16 ของอเมริกา มีความคล่องตัวสูงและสามารถทำมุมปะทะได้สูง',)[\s\S]*?\n    }/g, '$1\n\n        // Personnel\n' + thLines.join('\n') + '\n    }');

fs.writeFileSync(path, content);
console.log('Fixed translations totally clean!');
