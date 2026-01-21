import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Ban, 
  Zap, 
  Flame, 
  Ear, 
  HardHat, 
  Glasses, 
  DoorOpen, 
  ArrowRight, 
  Cigarette, 
  Skull, 
  Activity,
  ThumbsUp,
  Heart,
  RefreshCw,
  Trophy,
  CheckCircle2,
  XCircle,
  Info,
  Footprints,
  Biohazard,
  Radiation,
  Hand,
  ShieldAlert, 
  Syringe,
  Truck,
  Smartphone,
  Anchor,
  Droplets,
  Eye,
  Hammer,
  Volume2,
  Construction,
  Stethoscope,
  Trash2
} from 'lucide-react';

// --- COMPONENTE VISUAL DAS PLACAS ---
const SignDisplay = ({ type, icon: Icon }) => {
  // Configurações visuais baseadas na NR-26
  
  if (type === 'prohibition') {
    return (
      <div className="relative flex items-center justify-center w-32 h-32 bg-white border-8 border-red-600 rounded-full shadow-lg">
        <Icon className="w-16 h-16 text-black" />
        <div className="absolute w-full h-2 bg-red-600 rotate-45 transform origin-center"></div>
      </div>
    );
  }

  if (type === 'warning') {
    return (
      <div className="relative flex items-center justify-center w-32 h-28">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg text-yellow-400 fill-current">
           <path d="M50 5 L95 90 L5 90 Z" stroke="black" strokeWidth="3" />
        </svg>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/4">
          <Icon className="w-10 h-10 text-black" />
        </div>
      </div>
    );
  }

  if (type === 'mandatory') {
    return (
      <div className="flex items-center justify-center w-32 h-32 bg-blue-600 rounded-full border-4 border-white shadow-lg ring-4 ring-blue-600">
        <Icon className="w-16 h-16 text-white" />
      </div>
    );
  }

  if (type === 'safety') { // Verde (Segurança / Socorro)
    return (
      <div className="flex items-center justify-center w-32 h-32 bg-green-600 rounded-lg border-2 border-white shadow-lg ring-2 ring-green-600">
        <Icon className="w-16 h-16 text-white" />
      </div>
    );
  }

  if (type === 'information') { // Azul (Aviso Geral)
    return (
      <div className="flex items-center justify-center w-32 h-32 bg-blue-500 rounded-lg border-2 border-white shadow-lg ring-2 ring-blue-500">
        <Icon className="w-16 h-16 text-white" />
      </div>
    );
  }

  if (type === 'fire') { // Vermelho (Incêndio)
    return (
      <div className="flex items-center justify-center w-32 h-32 bg-red-600 rounded-lg border-2 border-white shadow-lg ring-2 ring-red-600">
        <Icon className="w-16 h-16 text-white" />
      </div>
    );
  }

  return null;
};

// --- BANCO DE QUESTÕES COMPLETO (35 ITENS) ---
const ALL_QUESTIONS = [
  // --- ALERTA / RISCOS ---
  {
    id: 1, type: 'warning', icon: Biohazard, category: "Tipos de Riscos",
    question: "Placa amarela com este símbolo de três elos. Qual o tipo de risco?",
    options: ["Risco Físico", "Risco Biológico", "Risco de Radiação", "Risco Químico"],
    correct: 1, explanation: "RISCO BIOLÓGICO: Indica presença de vírus, bactérias ou material infectante."
  },
  {
    id: 2, type: 'warning', icon: Zap, category: "Tipos de Riscos",
    question: "O raio na placa amarela indica um risco de qual natureza?",
    options: ["Risco de Acidente (Eletricidade)", "Risco Ergonômico", "Risco Biológico", "Risco Químico"],
    correct: 0, explanation: "RISCO DE ACIDENTE: Eletricidade é um risco mecânico/acidental."
  },
  {
    id: 3, type: 'warning', icon: Skull, category: "Tipos de Riscos",
    question: "A caveira sinaliza perigo de morte, geralmente associada a:",
    options: ["Pisos molhados", "Substâncias Tóxicas", "Ruído", "Calor"],
    correct: 1, explanation: "RISCO QUÍMICO: Substâncias tóxicas que podem causar morte se ingeridas ou inaladas."
  },
  {
    id: 4, type: 'warning', icon: Radiation, category: "Tipos de Riscos",
    question: "Este símbolo (trifólio) preto no fundo amarelo alerta para:",
    options: ["Ventilação", "Radiação Ionizante", "Hélice", "Reciclagem"],
    correct: 1, explanation: "RISCO FÍSICO: Radiação ionizante exige monitoramento e isolamento."
  },
  {
    id: 5, type: 'warning', icon: Truck, category: "Sinalização de Alerta",
    question: "Um triângulo amarelo com um veículo industrial (empilhadeira) indica:",
    options: ["Estacionamento livre", "Trânsito de Empilhadeiras", "Oficina mecânica", "Proibido veículos"],
    correct: 1, explanation: "ALERTA: Cuidado com o trânsito de veículos industriais no local."
  },
  {
    id: 6, type: 'warning', icon: Anchor, category: "Sinalização de Alerta",
    question: "Sinal de um peso pendurado (carga suspensa). Qual o risco?",
    options: ["Risco de Esmagamento", "Área náutica", "Ponto de ancoragem", "Levantamento manual"],
    correct: 0, explanation: "ALERTA: Risco de queda de materiais ou esmagamento por carga suspensa."
  },
  {
    id: 7, type: 'warning', icon: Flame, category: "Tipos de Riscos",
    question: "Chama sobre fundo amarelo. Indica substância:",
    options: ["Inflamável", "Tóxica", "Corrosiva", "Radioativa"],
    correct: 0, explanation: "RISCO QUÍMICO/ACIDENTE: Materiais inflamáveis que pegam fogo facilmente."
  },
  {
    id: 8, type: 'warning', icon: Droplets, category: "Tipos de Riscos",
    question: "Símbolo de gotas pingando corroendo uma mão ou metal:",
    options: ["Água potável", "Substância Corrosiva", "Chuva ácida", "Vazamento"],
    correct: 1, explanation: "RISCO QUÍMICO: Ácidos ou bases fortes que causam queimaduras graves."
  },
  {
    id: 9, type: 'warning', icon: AlertTriangle, category: "Sinalização de Alerta",
    question: "Ponto de exclamação em triângulo amarelo:",
    options: ["Perigo Geral / Atenção", "Pare", "Siga em frente", "Informação"],
    correct: 0, explanation: "ALERTA: Usado para perigos diversos que não possuem símbolo específico."
  },
  
  // --- PROIBIÇÃO ---
  {
    id: 10, type: 'prohibition', icon: Cigarette, category: "Sinalização de Proibição",
    question: "Círculo vermelho com corte sobre cigarro:",
    options: ["Fumantes", "Cuidado fogo", "Proibido Fumar", "Venda proibida"],
    correct: 2, explanation: "PROIBIÇÃO: Estritamente proibido fumar no local."
  },
  {
    id: 11, type: 'prohibition', icon: Ban, category: "Sinalização de Proibição",
    question: "Placa vermelha cortada sinalizando restrição de acesso:",
    options: ["Entrada Livre", "Proibido Entrada / Acesso Restrito", "Saída", "Recepção"],
    correct: 1, explanation: "PROIBIÇÃO: Acesso permitido apenas a pessoas autorizadas."
  },
  {
    id: 12, type: 'prohibition', icon: Flame, category: "Sinalização de Proibição",
    question: "Círculo cortado sobre uma chama aberta:",
    options: ["Proibido fazer fogo / Chamas abertas", "Extintor", "Área de incêndio", "Inflamável"],
    correct: 0, explanation: "PROIBIÇÃO: Proibido qualquer fonte de ignição no local."
  },
  {
    id: 13, type: 'prohibition', icon: Smartphone, category: "Sinalização de Proibição",
    question: "Celular com corte vermelho. Onde é comum encontrar?",
    options: ["Área de Wi-Fi", "Proibido uso de Celular", "Loja de eletrônicos", "Recarga de bateria"],
    correct: 1, explanation: "PROIBIÇÃO: Comum em áreas com risco de explosão (postos) ou interferência."
  },
  {
    id: 14, type: 'prohibition', icon: Droplets, category: "Sinalização de Proibição",
    question: "Círculo cortado sobre água sendo jogada no fogo:",
    options: ["Proibido beber", "Não use água para apagar fogo", "Economize água", "Risco de afogamento"],
    correct: 1, explanation: "PROIBIÇÃO: Usado em incêndios elétricos ou químicos onde água piora a situação."
  },
  {
    id: 15, type: 'prohibition', icon: Footprints, category: "Sinalização de Proibição",
    question: "Sinal de proibição com pegadas/pessoas caminhando:",
    options: ["Proibido Trânsito de Pedestres", "Faixa de pedestre", "Caminhada permitida", "Use calçados"],
    correct: 0, explanation: "PROIBIÇÃO: Área exclusiva de máquinas, proibida para pessoas a pé."
  },
  {
    id: 16, type: 'prohibition', icon: Hand, category: "Sinalização de Proibição",
    question: "Mão com sinal de proibido:",
    options: ["Não toque / Proibido mexer", "Lave as mãos", "Use luvas", "Cumprimento proibido"],
    correct: 0, explanation: "PROIBIÇÃO: Equipamento ou peça que não deve ser tocada."
  },

  // --- OBRIGATÓRIO (EPI) ---
  {
    id: 17, type: 'mandatory', icon: HardHat, category: "EPI - Obrigatório",
    question: "Círculo azul com capacete. Qual a ação?",
    options: ["Venda de capacetes", "Cuidado cabeça", "Uso Obrigatório de Capacete", "Engenheiro"],
    correct: 2, explanation: "OBRIGATÓRIO: Proteção contra impactos na cabeça é mandatória."
  },
  {
    id: 18, type: 'mandatory', icon: Ear, category: "EPI - Obrigatório",
    question: "Símbolo de fones de ouvido em fundo azul:",
    options: ["Música permitida", "Protetor Auricular Obrigatório", "Silêncio", "Área de teste"],
    correct: 1, explanation: "OBRIGATÓRIO: Área com ruído acima do limite de tolerância."
  },
  {
    id: 19, type: 'mandatory', icon: Glasses, category: "EPI - Obrigatório",
    question: "Óculos em fundo azul. Indica proteção contra:",
    options: ["Sol", "Projeção de partículas (olhos)", "Cansaço visual", "Poeira apenas"],
    correct: 1, explanation: "OBRIGATÓRIO: Uso de óculos de segurança para proteger a visão."
  },
  {
    id: 20, type: 'mandatory', icon: Hand, category: "EPI - Obrigatório",
    question: "Luvas em fundo azul. Necessário para:",
    options: ["Higiene", "Frio", "Proteção das mãos (Uso Obrigatório)", "Cumprimentar"],
    correct: 2, explanation: "OBRIGATÓRIO: Proteção contra agentes químicos, cortantes ou térmicos."
  },
  {
    id: 21, type: 'mandatory', icon: Footprints, category: "EPI - Obrigatório",
    question: "Bota em fundo azul:",
    options: ["Limpe os pés", "Tire os sapatos", "Calçado de Segurança Obrigatório", "Proibido correr"],
    correct: 2, explanation: "OBRIGATÓRIO: Uso de botinas (biqueira) para proteção dos pés."
  },
  {
    id: 22, type: 'mandatory', icon: ShieldAlert, category: "EPI - Obrigatório",
    question: "Máscara respiratória em fundo azul:",
    options: ["Proteção Respiratória Obrigatória", "Proibido respirar", "Área livre de fumaça", "Hospital"],
    correct: 0, explanation: "OBRIGATÓRIO: Proteção contra poeiras, névoas, fumos ou gases."
  },
  {
    id: 23, type: 'mandatory', icon: Construction, category: "EPI - Obrigatório",
    question: "Cinto de segurança (paraquedista) em fundo azul. Obrigatório para:",
    options: ["Dirigir", "Trabalho em Altura", "Dormir", "Carregar peso"],
    correct: 1, explanation: "OBRIGATÓRIO: Essencial para trabalhos acima de 2 metros de altura."
  },

  // --- INCÊNDIO ---
  {
    id: 24, type: 'fire', icon: Flame, category: "Combate a Incêndio",
    question: "Qual cor indica localização de equipamentos de combate a incêndio?",
    options: ["Amarelo", "Azul", "Vermelho", "Verde"],
    correct: 2, explanation: "INCÊNDIO: Vermelho é a cor universal para extintores, hidrantes e alarmes."
  },
  {
    id: 25, type: 'fire', icon: Volume2, category: "Combate a Incêndio",
    question: "Botão ou campainha vermelha. Serve para:",
    options: ["Chamar elevador", "Alarme de Incêndio", "Tocar música", "Luz de emergência"],
    correct: 1, explanation: "INCÊNDIO: Acionador manual do alarme de emergência."
  },

  // --- INFORMAÇÃO / SEGURANÇA ---
  {
    id: 26, type: 'safety', icon: DoorOpen, category: "Sinalização de Emergência",
    question: "Placa VERDE retangular com indicação de porta:",
    options: ["Entrada", "Saída de Emergência", "Banheiro", "Refeitório"],
    correct: 1, explanation: "SEGURANÇA: Rota de fuga para evacuação rápida."
  },
  {
    id: 27, type: 'safety', icon: Heart, category: "Sinalização de Emergência",
    question: "Cruz ou coração branco em fundo verde:",
    options: ["Hospital próximo", "Primeiros Socorros / Enfermaria", "Farmácia", "Doação de sangue"],
    correct: 1, explanation: "SEGURANÇA: Localização de materiais de primeiros socorros."
  },
  {
    id: 28, type: 'safety', icon: Eye, category: "Sinalização de Emergência",
    question: "Olho com gotas d'água em fundo verde:",
    options: ["Oculista", "Lava-olhos de Emergência", "Água potável", "Chuveiro comum"],
    correct: 1, explanation: "SEGURANÇA: Equipamento para lavar olhos em caso de contato químico."
  },
  {
    id: 29, type: 'information', icon: Info, category: "Informação Geral",
    question: "Placa AZUL quadrada (diferente da circular). Serve para:",
    options: ["Obrigação", "Aviso / Informação", "Perigo", "Proibição"],
    correct: 1, explanation: "INFORMAÇÃO: Formas quadradas/retangulares passam mensagens informativas."
  },

  // --- CONCEITOS GERAIS NR ---
  {
    id: 30, type: 'prohibition', icon: Ban, category: "Conceitos NR-26",
    question: "Na NR-26, o VERMELHO em forma circular indica:",
    options: ["Atenção", "Proibição", "Informação", "Obrigação"],
    correct: 1, explanation: "CONCEITO: Círculo + Vermelho + Corte = Proibição."
  },
  {
    id: 31, type: 'warning', icon: AlertTriangle, category: "Conceitos NR-26",
    question: "A cor AMARELA é usada principalmente para:",
    options: ["Segurança", "Tubulação de água", "Cuidado / Alerta", "Combate a incêndio"],
    correct: 2, explanation: "CONCEITO: Amarelo tem alta visibilidade e indica 'Cuidado'."
  },
  {
    id: 32, type: 'safety', icon: DoorOpen, category: "Conceitos NR-26",
    question: "A cor VERDE caracteriza:",
    options: ["Segurança (Socorro/Emergência)", "Perigo", "Radiação", "Gases"],
    correct: 0, explanation: "CONCEITO: Verde é a cor da segurança (Safety)."
  },
  {
    id: 33, type: 'mandatory', icon: HardHat, category: "Conceitos NR-26",
    question: "Não usar um EPI sinalizado por placa azul é um:",
    options: ["Ato Seguro", "Ato Inseguro", "Condição Insegura", "Direito"],
    correct: 1, explanation: "CONCEITO: Descumprir normas é um Ato Inseguro."
  },
  {
    id: 34, type: 'warning', icon: Trash2, category: "Rotulagem",
    question: "O GHS (Sistema Global Harmonizado) padroniza:",
    options: ["Cores de capacete", "Rotulagem de Produtos Químicos", "Tamanho de portas", "Uniforme"],
    correct: 1, explanation: "GHS: Sistema de classificação e rotulagem de químicos (losangos vermelhos)."
  },
  {
    id: 35, type: 'information', icon: Stethoscope, category: "Saúde",
    question: "O PCMSO lida com a saúde. Placas de ambulatório seguem a cor:",
    options: ["Vermelha", "Preta", "Verde", "Amarela"],
    correct: 2, explanation: "SAÚDE: Instalações médicas e de socorro usam verde."
  }
];

// Função para embaralhar array (Fisher-Yates shuffle)
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function App() {
  const [gameState, setGameState] = useState('start'); 
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Inicia o jogo sorteando 10 perguntas das 35 disponíveis
  const handleStart = () => {
    const shuffled = shuffleArray(ALL_QUESTIONS);
    const selected = shuffled.slice(0, 10); // Pega as 10 primeiras
    setActiveQuestions(selected);
    setCurrentQIndex(0);
    setScore(0);
    setGameState('playing');
    setShowExplanation(false);
    setSelectedOption(null);
  };

  const handleAnswer = (optionIndex) => {
    if (selectedOption !== null) return;

    setSelectedOption(optionIndex);
    const currentQuestion = activeQuestions[currentQIndex];
    const correct = optionIndex === currentQuestion.correct;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 1);
    }

    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQIndex < activeQuestions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowExplanation(false);
    } else {
      setGameState('finished');
    }
  };

  // Se não houver perguntas ativas (erro de estado), não renderiza nada crítico
  const currentQuestion = activeQuestions[currentQIndex];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col items-center py-8 px-4">
      
      {/* Header */}
      <header className="w-full max-w-md bg-white rounded-xl shadow-sm p-4 mb-6 flex items-center justify-between border-b-4 border-indigo-500">
        <div className="flex items-center gap-2">
          <HardHat className="text-indigo-600 w-8 h-8" />
          <h1 className="font-bold text-xl text-slate-700">Quiz Segurança</h1>
        </div>
        {gameState === 'playing' && (
          <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-bold">
            {currentQIndex + 1}/{activeQuestions.length}
          </div>
        )}
      </header>

      <main className="w-full max-w-md">
        
        {/* TELA INICIAL */}
        {gameState === 'start' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center animate-fade-in">
            <div className="bg-yellow-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Activity className="w-12 h-12 text-yellow-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Simulado Completo</h2>
            <div className="text-left bg-slate-50 p-4 rounded-lg mb-6 text-sm text-slate-600 border border-slate-200">
              <p className="font-bold mb-2 text-indigo-600">Banco de Questões (35 itens):</p>
              <ul className="list-disc pl-4 space-y-1 mb-2">
                <li>Sinalização (Alerta, Proibição, Obrigação)</li>
                <li>Tipos de Riscos e GHS</li>
                <li>EPIs e Segurança</li>
              </ul>
              <p className="text-xs text-slate-500 italic">
                *O sistema sorteará 10 perguntas diferentes a cada tentativa.
              </p>
            </div>
            <button 
              onClick={handleStart}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-md flex items-center justify-center gap-2"
            >
              Iniciar Simulado <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* JOGO */}
        {gameState === 'playing' && currentQuestion && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Tag da Categoria */}
            <div className="bg-slate-800 text-white text-xs font-bold py-2 px-4 text-center tracking-widest uppercase shadow-md">
              {currentQuestion.category}
            </div>

            {/* Área da Imagem */}
            <div className="bg-slate-100 h-48 flex flex-col items-center justify-center border-b border-slate-200 p-4 relative">
              <SignDisplay 
                type={currentQuestion.type} 
                icon={currentQuestion.icon} 
              />
            </div>

            {/* Pergunta */}
            <div className="p-6">
              <h3 className="text-lg font-bold mb-6 text-slate-800 leading-snug">
                {currentQuestion.question}
              </h3>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  let buttonStyle = "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50";
                  let icon = null;

                  if (selectedOption !== null) {
                    if (index === currentQuestion.correct) {
                      buttonStyle = "bg-green-100 border-green-500 text-green-800";
                      icon = <CheckCircle2 className="w-5 h-5 text-green-600" />;
                    } else if (index === selectedOption) {
                      buttonStyle = "bg-red-100 border-red-500 text-red-800";
                      icon = <XCircle className="w-5 h-5 text-red-600" />;
                    } else {
                      buttonStyle = "opacity-50 border-slate-100";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${buttonStyle}`}
                    >
                      <span className="font-medium">{option}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>

              {/* Explicação e Próxima */}
              {showExplanation && (
                <div className="mt-6 animate-fade-in-up">
                  <div className={`p-4 rounded-lg mb-4 text-sm ${isCorrect ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-orange-50 text-orange-800 border border-orange-200'}`}>
                    <p className="font-bold mb-1">{isCorrect ? 'Correto!' : 'Explicação:'}</p>
                    {currentQuestion.explanation}
                  </div>
                  <button 
                    onClick={nextQuestion}
                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition-colors"
                  >
                    {currentQIndex < activeQuestions.length - 1 ? 'Próxima Questão' : 'Ver Resultado Final'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TELA FINAL */}
        {gameState === 'finished' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center animate-fade-in">
            <div className="mb-6 flex justify-center">
              {score >= 7 ? (
                <div className="bg-yellow-100 p-4 rounded-full">
                  <Trophy className="w-16 h-16 text-yellow-500" />
                </div>
              ) : (
                <div className="bg-indigo-100 p-4 rounded-full">
                  <ThumbsUp className="w-16 h-16 text-indigo-500" />
                </div>
              )}
            </div>
            
            <h2 className="text-3xl font-bold mb-2 text-slate-800">
              {score === 10 ? 'Espetacular!' : score >= 7 ? 'Muito bem!' : 'Bom treino!'}
            </h2>
            
            <p className="text-slate-500 mb-6 text-lg">
              Você acertou <strong className="text-indigo-600">{score}</strong> de <strong className="text-slate-800">{activeQuestions.length}</strong> questões.
            </p>

            <div className="bg-pink-50 border border-pink-100 p-4 rounded-xl mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-pink-500 fill-current" />
                <span className="font-bold text-pink-700">Recado do Namorado</span>
              </div>
              <p className="text-pink-600 italic text-sm">
                "Parabéns pelo esforço! Cada vez que você clicar em 'Refazer', novas perguntas vão aparecer. Continue praticando, te amo!"
              </p>
            </div>

            <button 
              onClick={handleStart}
              className="w-full bg-white border-2 border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Refazer Simulado (Novas Perguntas)
            </button>
          </div>
        )}

      </main>

      <footer className="mt-8 text-slate-400 text-sm text-center">
        Segurança do Trabalho • Preparatório NR
      </footer>
    </div>
  );
}