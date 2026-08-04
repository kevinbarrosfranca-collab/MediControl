import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Minus, Maximize2, Minimize2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const isOpenRef = useRef(isOpen);

  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: 'Olá! Sou o assistente virtual do MediControl. Como posso ajudar você hoje?\n\n*Lembre-se: sou uma inteligência artificial e não substituo a avaliação de um médico ou farmacêutico.*' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const chatRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync isOpenRef and reset unread count when opening
  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  // Initialize Gemini Chat Session
  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    chatRef.current = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: 'Você é um assistente virtual do MediControl, um aplicativo de enciclopédia de medicamentos. Seu objetivo é ajudar pacientes a esclarecer dúvidas gerais sobre medicamentos, saúde e bem-estar. Seja sempre extremamente breve, objetivo, educado, claro, empático e conciso. Responda em poucas frases e vá direto ao ponto, evitando textos longos. IMPORTANTE: Sempre inclua um aviso de que você é uma inteligência artificial e que suas orientações não substituem a consulta com um médico ou farmacêutico. Não prescreva medicamentos, apenas forneça informações gerais e educacionais.',
      }
    });
  }, []);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      if (!chatRef.current) throw new Error('Chat não inicializado');

      // Add a placeholder for the model's response
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      const responseStream = await chatRef.current.sendMessageStream({ message: userMsg });
      
      let fullText = '';
      let isFirstChunk = true;
      for await (const chunk of responseStream) {
        if (isFirstChunk) {
          if (!isOpenRef.current) {
            setUnreadCount(prev => prev + 1);
          }
          isFirstChunk = false;
        }
        fullText += chunk.text;
        setMessages(prev => {
          const newMsgs = [...prev];
          newMsgs[newMsgs.length - 1] = { ...newMsgs[newMsgs.length - 1], text: fullText };
          return newMsgs;
        });
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1] = { ...newMsgs[newMsgs.length - 1], text: 'Desculpe, ocorreu um erro ao processar sua dúvida. Tente novamente mais tarde.' };
        return newMsgs;
      });
      if (!isOpenRef.current) {
        setUnreadCount(prev => prev + 1);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-mint-500 hover:bg-mint-600 text-white rounded-full shadow-lg transition-transform hover:scale-105 z-40 flex items-center justify-center ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        aria-label="Abrir chat de dúvidas"
      >
        <MessageCircle className="h-7 w-7" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-[10px] font-bold text-white items-center justify-center border-2 border-white dark:border-gray-900">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </span>
        )}
      </button>

      {/* Chat Window Modal/Popover */}
      <div 
        className={`fixed bottom-6 right-6 max-w-[calc(100vw-3rem)] max-h-[calc(100vh-3rem)] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200 dark:border-gray-700 transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4 pointer-events-none'
        } ${
          isExpanded 
            ? 'w-[calc(100vw-3rem)] h-[calc(100vh-3rem)] sm:w-[800px] sm:h-[80vh]' 
            : 'w-[350px] h-[500px] sm:w-[400px] sm:h-[600px]'
        }`}
      >
        {/* Header */}
        <div className="bg-mint-500 dark:bg-mint-700 p-4 flex items-center justify-between text-white shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-full">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold leading-tight">Tire Dúvidas</h3>
              <p className="text-xs text-mint-100">Assistente Virtual (IA)</p>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 hidden sm:block"
              aria-label={isExpanded ? "Restaurar tamanho" : "Expandir chat"}
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Minimizar chat"
            >
              <Minus className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50 scrollbar-hide">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => {
              // Se for a mensagem vazia do modelo enquanto carrega, mostra a animação de digitação
              if (msg.role === 'model' && msg.text === '' && isLoading) {
                return (
                  <motion.div 
                    key={`typing-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white dark:bg-gray-700 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3.5 flex items-center space-x-1.5 border border-gray-100 dark:border-gray-600 h-[42px]">
                      <motion.div className="w-2 h-2 bg-mint-500 dark:bg-mint-400 rounded-full" animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                      <motion.div className="w-2 h-2 bg-mint-500 dark:bg-mint-400 rounded-full" animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                      <motion.div className="w-2 h-2 bg-mint-500 dark:bg-mint-400 rounded-full" animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3 shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-mint-500 text-white rounded-tr-sm' 
                      : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm border border-gray-100 dark:border-gray-600'
                  }`}>
                    {msg.role === 'model' ? (
                      <div className="markdown-body text-sm leading-relaxed">
                        <Markdown>{msg.text}</Markdown>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div ref={messagesEndRef} className="h-1" />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
          <form 
            onSubmit={handleSend}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua dúvida..."
              className="flex-1 bg-gray-100 dark:bg-gray-900 border-transparent focus:border-mint-500 focus:ring-1 focus:ring-mint-500 rounded-full px-4 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 outline-none transition-all duration-300"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 bg-mint-500 hover:bg-mint-600 disabled:bg-mint-300 disabled:dark:bg-mint-800 disabled:cursor-not-allowed text-white rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-mint-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
              aria-label="Enviar mensagem"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
          <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 mt-2 px-2">
            A IA pode cometer erros. Consulte um médico antes de tomar qualquer decisão.
          </p>
        </div>
      </div>
    </>
  );
}
