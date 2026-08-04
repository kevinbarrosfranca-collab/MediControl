import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, Moon, Sun, Pill, Info, AlertTriangle, X, ChevronRight, Activity, Clock, ShieldAlert, ShieldPlus, Baby, User, AlertCircle, HeartPulse, Brain, Droplet, Bug, Flame, Utensils, Wind, Bone, Eye, Flower, Zap, Shield, Scale, Thermometer, Box, Tag } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { medications } from './data/medications';
import { Medication } from './types';
import ChatBot from './components/ChatBot';

const getMedicationIcon = (med: Medication) => {
  const ind = med.indications.toLowerCase();

  if (ind.includes('coração') || ind.includes('hipertensão') || ind.includes('cardíaca') || ind.includes('angina') || ind.includes('pressão') || ind.includes('colesterol')) return HeartPulse;
  if (ind.includes('ansiedade') || ind.includes('depressão') || ind.includes('epilepsia') || ind.includes('esquizofrenia') || ind.includes('psicose') || ind.includes('bipolar') || ind.includes('toc') || ind.includes('neuropática')) return Brain;
  if (ind.includes('sono') || ind.includes('insônia')) return Moon;
  if (ind.includes('diabetes') || ind.includes('glicemia')) return Droplet;
  if (ind.includes('infecção') || ind.includes('bacteriana') || ind.includes('vírus') || ind.includes('fungo') || ind.includes('parasita') || ind.includes('amebíase') || ind.includes('hiv')) return Bug;
  if (ind.includes('dor') || ind.includes('febre') || ind.includes('inflamação') || ind.includes('artrite') || ind.includes('reumatismo') || ind.includes('cólica')) return Thermometer;
  if (ind.includes('estômago') || ind.includes('refluxo') || ind.includes('úlcera') || ind.includes('gastrointestinal') || ind.includes('náusea') || ind.includes('vômito') || ind.includes('biliar')) return Utensils;
  if (ind.includes('alergia') || ind.includes('rinite') || ind.includes('urticária') || ind.includes('asma') || ind.includes('tosse') || ind.includes('expectorante')) return Wind;
  if (ind.includes('osso') || ind.includes('osteoporose')) return Bone;
  if (ind.includes('olho') || ind.includes('glaucoma')) return Eye;
  if (ind.includes('hormon') || ind.includes('anticoncepcional') || ind.includes('menopausa') || ind.includes('tireoide') || ind.includes('ovulação') || ind.includes('prostática')) return Flower;
  if (ind.includes('trombose') || ind.includes('coagulação') || ind.includes('fibrilação')) return Activity;
  if (ind.includes('peso') || ind.includes('obesidade')) return Scale;
  if (ind.includes('imune') || ind.includes('lúpus') || ind.includes('melanoma')) return ShieldPlus;
  
  return Pill;
};

const indicationCategories = [
  { id: 'cardio', label: 'Cardiovascular', keywords: ['coração', 'hipertensão', 'cardíaca', 'angina', 'pressão', 'colesterol', 'trombose', 'coagulação', 'fibrilação'] },
  { id: 'mental', label: 'Saúde Mental', keywords: ['ansiedade', 'depressão', 'epilepsia', 'esquizofrenia', 'psicose', 'bipolar', 'toc', 'neuropática', 'sono', 'insônia'] },
  { id: 'metabolic', label: 'Diabetes/Metabolismo', keywords: ['diabetes', 'glicemia', 'peso', 'obesidade', 'tireoide'] },
  { id: 'infection', label: 'Infecções', keywords: ['infecção', 'bacteriana', 'vírus', 'fungo', 'parasita', 'amebíase', 'hiv'] },
  { id: 'pain', label: 'Dor e Inflamação', keywords: ['dor', 'febre', 'inflamação', 'artrite', 'reumatismo', 'cólica', 'osso', 'osteoporose'] },
  { id: 'gastro', label: 'Gastrointestinal', keywords: ['estômago', 'refluxo', 'úlcera', 'gastrointestinal', 'náusea', 'vômito', 'biliar'] },
  { id: 'respiratory', label: 'Respiratório/Alergia', keywords: ['alergia', 'rinite', 'urticária', 'asma', 'tosse', 'expectorante'] },
];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedIndication, setSelectedIndication] = useState<string | null>(null);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  // Welcome screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll when modal or welcome screen is open
  useEffect(() => {
    if (selectedMedication || showWelcome) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedMedication, showWelcome]);

  // Initialize dark mode (default to light mode)
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filteredMedications = useMemo(() => {
    return medications.filter((med) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = med.name.toLowerCase().includes(q) || 
                            med.activeIngredient.toLowerCase().includes(q) ||
                            med.commercialNames?.some(name => name.toLowerCase().includes(q));
      const matchesLetter = selectedLetter ? med.name.toUpperCase().startsWith(selectedLetter) : true;
      
      let matchesIndication = true;
      if (selectedIndication) {
        const category = indicationCategories.find(c => c.id === selectedIndication);
        if (category) {
          const ind = med.indications.toLowerCase();
          matchesIndication = category.keywords.some(kw => ind.includes(kw));
        }
      }

      return matchesSearch && matchesLetter && matchesIndication;
    });
  }, [searchQuery, selectedLetter, selectedIndication]);

  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return medications.filter((med) => {
      const q = searchQuery.toLowerCase();
      return med.name.toLowerCase().includes(q) || 
             med.activeIngredient.toLowerCase().includes(q) ||
             med.commercialNames?.some(name => name.toLowerCase().includes(q));
    }).slice(0, 5);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isExactMatch = searchQuery.trim() && medications.some(m => m.name.toLowerCase() === searchQuery.trim().toLowerCase());

  return (
    <>
      {/* Welcome Screen */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-mint-500 dark:bg-mint-900 text-white overflow-hidden"
          >
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <motion.div 
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/4 -right-1/4 w-96 h-96 bg-mint-400/30 dark:bg-mint-800/30 rounded-full blur-3xl"
              />
              <motion.div 
                animate={{ 
                  rotate: -360,
                  scale: [1, 1.5, 1],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-1/4 -left-1/4 w-[30rem] h-[30rem] bg-mint-300/20 dark:bg-mint-700/20 rounded-full blur-3xl"
              />
            </div>

            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="p-5 bg-white/20 dark:bg-black/20 rounded-3xl mb-6 backdrop-blur-md shadow-xl border border-white/30 dark:border-white/10"
              >
                <Pill className="w-20 h-20 text-white" strokeWidth={1.5} />
              </motion.div>
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-5xl sm:text-6xl font-black tracking-tight mb-3 text-center"
              >
                MediControl
              </motion.h1>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-mint-100 dark:text-mint-200 text-lg sm:text-xl font-medium text-center max-w-xs"
              >
                Sua bula digital inteligente e acessível
              </motion.p>
            </motion.div>
            
            {/* Loading dots */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute bottom-16 flex space-x-3"
            >
              {[0, 1, 2].map((i) => (
                <motion.div 
                  key={i}
                  animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }} 
                  transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2, ease: "easeInOut" }} 
                  className="w-3 h-3 bg-white rounded-full shadow-md" 
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col font-sans relative pb-20 sm:pb-0">
        {/* Header */}
      <header className="bg-mint-500 dark:bg-mint-900 text-white shadow-md transition-colors duration-300 fixed top-0 w-full z-20">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          animate={{ paddingTop: isScrolled ? '0.75rem' : '1rem', paddingBottom: isScrolled ? '0.75rem' : '1rem' }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <motion.div animate={{ scale: isScrolled ? 0.8 : 1 }} transition={{ duration: 0.3 }}>
                <Pill className="h-8 w-8 text-white" />
              </motion.div>
              <motion.h1 
                className="font-bold tracking-tight origin-left"
                animate={{ fontSize: isScrolled ? '1.25rem' : '1.5rem' }}
                transition={{ duration: 0.3 }}
              >
                MediControl
              </motion.h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <motion.div 
            animate={{ paddingTop: isScrolled ? '0.5rem' : '1.5rem', paddingBottom: isScrolled ? '0.25rem' : '0.5rem' }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="relative max-w-2xl mx-auto" ref={searchContainerRef}>
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
              </div>
              <input
                type="text"
                className={`block w-full pl-11 pr-4 border-0 rounded-2xl leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mint-300 dark:focus:ring-mint-700 shadow-sm transition-all duration-300 ${isScrolled ? 'py-2.5 text-base' : 'py-3.5 sm:text-lg'}`}
                placeholder="Buscar medicamento ou princípio ativo..."
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedLetter(null); // Clear letter filter when searching
                  setShowSuggestions(true);
                }}
              />
              
              {/* Autocomplete Suggestions */}
              <AnimatePresence>
                {showSuggestions && searchSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
                  >
                    <ul className="max-h-60 overflow-y-auto py-1">
                      {searchSuggestions.map((med) => {
                        const Icon = getMedicationIcon(med);
                        return (
                          <li key={med.id}>
                            <button
                              onClick={() => {
                                setSelectedMedication(med);
                                setShowSuggestions(false);
                                setSearchQuery(med.name);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-mint-50 dark:hover:bg-gray-700 flex items-center gap-3 transition-colors"
                            >
                              <div className="bg-mint-100 dark:bg-mint-900/30 p-2 rounded-lg text-mint-600 dark:text-mint-400">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-900 dark:text-white">
                                  {med.name}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                                  {med.activeIngredient}
                                </div>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-[176px] sm:pt-[184px] w-full">
        
        {/* Alphabet Filter */}
        <div className="mb-4 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex space-x-2 min-w-max px-1">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedLetter(null);
                setSearchQuery('');
              }}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-300 ${
                selectedLetter === null && !searchQuery
                  ? 'bg-mint-500 text-white shadow-md dark:bg-mint-600'
                  : 'bg-white text-gray-600 hover:bg-mint-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 shadow-sm'
              }`}
            >
              Todos
            </motion.button>
            {alphabet.map((letter) => (
              <motion.button
                key={letter}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedLetter(letter);
                  setSearchQuery(''); // Clear search when selecting a letter
                }}
                className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium text-sm transition-colors duration-300 shadow-sm ${
                  selectedLetter === letter
                    ? 'bg-mint-500 text-white shadow-md dark:bg-mint-600'
                    : 'bg-white text-gray-600 hover:bg-mint-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {letter}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Indication Filter */}
        <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex space-x-2 min-w-max px-1">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedIndication(null)}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-colors duration-300 shadow-sm ${
                selectedIndication === null
                  ? 'bg-mint-500 text-white shadow-md dark:bg-mint-600'
                  : 'bg-white text-gray-600 hover:bg-mint-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              Todas Indicações
            </motion.button>
            {indicationCategories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedIndication(category.id)}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-colors duration-300 shadow-sm whitespace-nowrap ${
                  selectedIndication === category.id
                    ? 'bg-mint-500 text-white shadow-md dark:bg-mint-600'
                    : 'bg-white text-gray-600 hover:bg-mint-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        {(!searchQuery.trim() || isExactMatch) && (
          <div className="mb-6 text-gray-600 dark:text-gray-400">
            Encontrados {filteredMedications.length} medicamentos
            {selectedLetter && ` com a letra "${selectedLetter}"`}
            {selectedIndication && ` em "${indicationCategories.find(c => c.id === selectedIndication)?.label}"`}
            {searchQuery && ` para "${searchQuery}"`}
          </div>
        )}

        {/* Medication Grid */}
        {searchQuery.trim() && !isExactMatch ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
             <Search className="h-16 w-16 text-gray-300 dark:text-gray-600 mb-4 mx-auto" />
             <p className="text-gray-500 dark:text-gray-400 text-lg">
               {searchSuggestions.length === 0 
                 ? "Medicamento ou princípio ativo não encontrado." 
                 : "Utilize as sugestões da barra de busca para encontrar a bula."}
             </p>
          </div>
        ) : filteredMedications.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.05
                }
              }
            }}
          >
            {filteredMedications.map((med) => (
              <motion.div
                key={med.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedMedication(med)}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col h-full group active:bg-mint-50/50 dark:active:bg-gray-700/50"
              >
                <div className="p-6 flex-1 relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-mint-50 dark:bg-mint-900/20 rounded-full blur-2xl group-hover:bg-mint-100 dark:group-hover:bg-mint-900/40 transition-colors duration-500"></div>
                  
                  {/* Decorative Background Icon */}
                  <div className="absolute -bottom-4 -right-4 text-mint-100 dark:text-mint-900/30 group-hover:text-mint-200 dark:group-hover:text-mint-800/40 transition-colors duration-500 transform rotate-12 group-hover:rotate-0 group-hover:scale-110">
                    {(() => {
                      const Icon = getMedicationIcon(med);
                      return <Icon className="w-32 h-32 opacity-40" strokeWidth={1} />;
                    })()}
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 bg-mint-100 dark:bg-mint-900/50 rounded-xl text-mint-600 dark:text-mint-400 shadow-sm group-hover:bg-mint-500 group-hover:text-white transition-colors duration-300">
                        {(() => {
                          const Icon = getMedicationIcon(med);
                          return <Icon className="w-5 h-5" />;
                        })()}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-mint-600 dark:group-hover:text-mint-400 transition-colors">{med.name}</h3>
                    </div>
                    <p className="text-sm text-mint-600 dark:text-mint-400 font-semibold mb-4 flex items-center gap-1.5">
                      <Activity className="w-4 h-4" />
                      {med.activeIngredient}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 leading-relaxed relative z-10">
                      {med.indications}
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center group-hover:bg-mint-500 dark:group-hover:bg-mint-600 transition-colors duration-300">
                  <span className="text-sm font-semibold text-mint-600 dark:text-mint-400 group-hover:text-white transition-colors duration-300">Ler bula completa</span>
                  <ChevronRight className="h-5 w-5 text-mint-500 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <Pill className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">Nenhum medicamento encontrado</h3>
            <p className="text-gray-500 dark:text-gray-400">Tente buscar por outro nome ou princípio ativo.</p>
          </motion.div>
        )}
      </main>

      {/* ChatBot Integration */}
      <ChatBot />

      {/* Medication Modal */}
      <AnimatePresence>
        {selectedMedication && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedMedication(null)}
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2, ease: "easeIn" } }}
              transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.8 }}
              className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden transition-colors duration-300"
            >
              
              {/* Modal Header */}
            <div className="relative shrink-0 p-6 sm:p-8 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-br from-mint-50 to-white dark:from-mint-900/20 dark:to-gray-800 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-mint-200/50 dark:bg-mint-700/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="relative z-10 pr-24 sm:pr-28">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-mint-100 dark:bg-mint-900/50 text-mint-700 dark:text-mint-300 text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4 shadow-sm">
                  {(() => {
                    const Icon = getMedicationIcon(selectedMedication);
                    return <Icon className="w-4 h-4" />;
                  })()}
                  Medicamento
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2 sm:mb-3 leading-snug break-words">{selectedMedication.name}</h2>
                <p className="text-sm sm:text-base md:text-lg text-mint-600 dark:text-mint-400 font-semibold flex items-start sm:items-center gap-2">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 sm:mt-0" />
                  <span>{selectedMedication.activeIngredient}</span>
                </p>
                {selectedMedication.commercialNames && selectedMedication.commercialNames.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedMedication.commercialNames.map((name, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/60 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 text-xs font-medium border border-gray-200/50 dark:border-gray-600/50 shadow-sm">
                        <Tag className="w-3 h-3 text-mint-500" />
                        {name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedMedication(null)}
                className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-sm"
              >
                <X className="h-6 w-6" />
              </motion.button>
            </div>

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10, transition: { duration: 0.15, ease: "easeIn" } }}
              transition={{ delay: 0.15, duration: 0.4, ease: "easeOut" }}
              className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-8 bg-white dark:bg-gray-800 transition-colors duration-300"
            >
              
              <section>
                <div className="flex items-center space-x-2.5 mb-3 text-mint-600 dark:text-mint-400">
                  <div className="p-2 bg-mint-50 dark:bg-mint-900/30 rounded-lg">
                    <Info className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Para que serve?</h3>
                </div>
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-700/30 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm">
                  {selectedMedication.indications}
                </div>
              </section>

              <section>
                <div className="flex items-center space-x-2.5 mb-4 text-mint-600 dark:text-mint-400">
                  <div className="p-2 bg-mint-50 dark:bg-mint-900/30 rounded-lg">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Como usar (Posologia)</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm flex flex-col">
                    <div className="flex items-center gap-2 mb-2 text-gray-900 dark:text-white font-bold">
                      <User className="w-4 h-4 text-mint-500" />
                      Adultos
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm flex-1">{selectedMedication.howToUse.adults}</p>
                  </div>
                  
                  {selectedMedication.howToUse.children && (
                    <div className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm flex flex-col">
                      <div className="flex items-center gap-2 mb-2 text-gray-900 dark:text-white font-bold">
                        <Baby className="w-4 h-4 text-mint-500" />
                        Crianças
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm flex-1">{selectedMedication.howToUse.children}</p>
                    </div>
                  )}
                  
                  {selectedMedication.howToUse.elderly && (
                    <div className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm flex flex-col">
                      <div className="flex items-center gap-2 mb-2 text-gray-900 dark:text-white font-bold">
                        <User className="w-4 h-4 text-mint-500 opacity-70" />
                        Idosos
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm flex-1">{selectedMedication.howToUse.elderly}</p>
                    </div>
                  )}
                  
                  {selectedMedication.howToUse.adjustments && (
                    <div className="bg-mint-50/50 dark:bg-mint-900/10 p-5 rounded-2xl border border-mint-100 dark:border-mint-900/30 shadow-sm flex flex-col sm:col-span-2">
                      <div className="flex items-center gap-2 mb-2 text-mint-700 dark:text-mint-400 font-bold">
                        <AlertCircle className="w-4 h-4" />
                        Ajustes e Condições Específicas
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm flex-1">{selectedMedication.howToUse.adjustments}</p>
                    </div>
                  )}
                </div>
              </section>

              <section>
                <div className="flex items-center space-x-2.5 mb-3 text-amber-500 dark:text-amber-400">
                  <div className="p-2 bg-amber-50 dark:bg-amber-900/30 rounded-lg">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Efeitos Colaterais</h3>
                </div>
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed bg-amber-50/50 dark:bg-amber-900/10 p-5 rounded-2xl border border-amber-100 dark:border-amber-900/30 shadow-sm">
                  {selectedMedication.sideEffects}
                </div>
              </section>

              <section>
                <div className="flex items-center space-x-2.5 mb-3 text-red-500 dark:text-red-400">
                  <div className="p-2 bg-red-50 dark:bg-red-900/30 rounded-lg">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Contraindicações</h3>
                </div>
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed bg-red-50/50 dark:bg-red-900/10 p-5 rounded-2xl border border-red-100 dark:border-red-900/30 shadow-sm">
                  {selectedMedication.contraindications}
                </div>
              </section>

              <section>
                <div className="flex items-center space-x-2.5 mb-3 text-blue-500 dark:text-blue-400">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <Box className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Como guardar (Armazenamento)</h3>
                </div>
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed bg-blue-50/50 dark:bg-blue-900/10 p-5 rounded-2xl border border-blue-100 dark:border-blue-900/30 shadow-sm">
                  {selectedMedication.storageInstructions || "Conservar em temperatura ambiente (entre 15 e 30°C), protegido da luz e umidade. Manter fora do alcance de crianças."}
                </div>
              </section>

            </motion.div>
            
            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-center transition-colors duration-300">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Atenção: As informações aqui contidas não substituem a orientação de um médico. Nunca se automedique.
              </p>
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>
      </div>
    </>
  );
}
