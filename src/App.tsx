import { useState } from 'react'
import Layout from './components/Layout'
import PersonnelArchive from './features/PersonnelArchive'
import RedArsenal from './features/RedArsenal'
import IronChronicle from './features/IronChronicle'
import StrategicMap from './features/StrategicMap'
import { useLanguage } from './contexts/LanguageContext'

type ViewState = 'dashboard' | 'arsenal' | 'chronicle' | 'map' | 'personnel';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="absolute top-4 right-4 flex gap-2 z-50">
      {(['en', 'ru', 'th'] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`px-2 py-1 text-xs font-mono border transition-colors ${language === lang
            ? 'bg-soviet-red text-white border-soviet-red'
            : 'bg-black/50 text-soviet-red border-soviet-red/50 hover:border-soviet-red hover:bg-soviet-red/20'
            }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
};



function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const { t } = useLanguage();

  const handleLogin = () => {
    if (passcode === 'USSR 191221') {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPasscode('');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'arsenal':
        return <RedArsenal onBack={() => setCurrentView('dashboard')} />;
      case 'personnel':
        return <PersonnelArchive onBack={() => setCurrentView('dashboard')} />;
      case 'chronicle':
        return <IronChronicle onBack={() => setCurrentView('dashboard')} />;
      case 'map':
        return <StrategicMap onBack={() => setCurrentView('dashboard')} />;
      case 'dashboard':
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
            {/* Dashboard Items */}
            <div
              onClick={() => setCurrentView('arsenal')}
              className="border border-soviet-red p-4 bg-black/40 hover:bg-black/60 transition-colors cursor-pointer group h-48 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl text-soviet-red font-stencil mb-2 group-hover:text-soviet-accent group-hover:underline decoration-soviet-accent underline-offset-4">{t('dashboard.arsenal.title')}</h3>
                <p className="text-sm text-soviet-paper/80">{t('dashboard.arsenal.desc')}</p>
              </div>
              <div className="text-right text-xs text-soviet-red group-hover:text-soviet-accent opacity-50 font-mono">
                            // ACCESS_LEVEL: 5
              </div>
            </div>

            <div
              onClick={() => setCurrentView('chronicle')}
              className="border border-soviet-green p-4 bg-black/40 hover:bg-black/60 transition-colors cursor-pointer group h-48 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl text-soviet-red font-stencil mb-2 group-hover:text-soviet-accent group-hover:underline decoration-soviet-accent underline-offset-4">{t('dashboard.chronicle.title')}</h3>
                <p className="text-sm text-soviet-paper/80">{t('dashboard.chronicle.desc')}</p>
              </div>
              <div className="text-right text-xs text-soviet-green group-hover:text-soviet-accent opacity-50 font-mono">
                            // ACCESS_LEVEL: 3
              </div>
            </div>

            <div
              onClick={() => setCurrentView('map')}
              className="border border-soviet-green p-4 bg-black/40 hover:bg-black/60 transition-colors cursor-pointer group h-48 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl text-soviet-red font-stencil mb-2 group-hover:text-soviet-accent group-hover:underline decoration-soviet-accent underline-offset-4">{t('dashboard.map.title')}</h3>
                <p className="text-sm text-soviet-paper/80">{t('dashboard.map.desc')}</p>
              </div>
              <div className="text-right text-xs text-soviet-green group-hover:text-soviet-accent opacity-50 font-mono">
                            // ACCESS_LEVEL: 9
              </div>
            </div>

            <div
              onClick={() => setCurrentView('personnel')}
              className="border border-soviet-green p-4 bg-black/40 hover:bg-black/60 transition-colors cursor-pointer group h-48 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl text-soviet-red font-stencil mb-2 group-hover:text-soviet-accent group-hover:underline decoration-soviet-accent underline-offset-4">{t('dashboard.personnel.title')}</h3>
                <p className="text-sm text-soviet-paper/80">{t('dashboard.personnel.desc')}</p>
              </div>
              <div className="text-right text-xs text-soviet-green group-hover:text-soviet-accent opacity-50 font-mono">
                            // ACCESS_LEVEL: 4
              </div>
            </div>
          </div>
        );
    }
  }

  return (
    <Layout>
      <LanguageSwitcher />
      {!isAuthenticated ? (
        <div className="flex flex-col items-center justify-center h-[60vh] border-2 border-soviet-red p-8 bg-black/20 backdrop-blur-sm relative z-10">
          <h2 className="text-2xl font-mono text-crt-green mb-6 typing-effect text-center">{t('login.title')}</h2>

          <div className="w-full max-w-md space-y-4">
            <div className="flex flex-col space-y-2">
              <label className="text-sm text-soviet-accent uppercase">{t('login.passcode')}</label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className={`bg-black border ${error ? 'border-red-500' : 'border-soviet-green'} text-crt-green p-2 focus:outline-none focus:border-soviet-red w-full font-mono text-xl tracking-widest placeholder-soviet-green/30`}
                placeholder={t('login.placeholder')}
                onKeyDown={(e) => { if (e.key === 'Enter') handleLogin(); }}
              />
              {error && <p className="text-red-500 text-xs font-mono animate-pulse">{t('login.denied')}</p>}
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-soviet-red hover:bg-soviet-dark-red text-white font-bold py-3 px-4 uppercase tracking-widest transition-all duration-300 border border-transparent hover:border-soviet-accent shadow-[0_0_10px_rgba(204,0,0,0.5)] hover:shadow-[0_0_20px_rgba(204,0,0,0.8)]"
            >
              {t('login.button')}
            </button>
          </div>
        </div>
      ) : (
        renderContent()
      )}
    </Layout>
  )
}

export default App
