import { Analytics } from '@/components/Analytics';
import { GraphicPortfolio } from '@/components/GraphicPortfolio';
import { LanguageProvider } from '@/contexts/LanguageContext';

const App = () => <LanguageProvider><Analytics /><GraphicPortfolio /></LanguageProvider>;

export default App;
