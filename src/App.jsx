import React from 'react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, ComposedChart
} from 'recharts';
import {
  Activity, Bed, Syringe, AlertTriangle,
  ShieldAlert, Stethoscope, Clock, CalendarDays, HeartPulse,
  Lightbulb, TrendingUp, Info, MapPin, Building2, TrendingDown, Users,
  Ambulance, RefreshCcw, ClipboardList, Hospital
} from 'lucide-react';

// --- Processamento de Dados com base nos CSVs fornecidos ---

const monthlyData = [
  { name: 'Jan', cirurgias: 390, internacoes: 301, txGeral: 99.1, txInfect: 0 },
  { name: 'Fev', cirurgias: 341, internacoes: 317, txGeral: 86.1, txInfect: 97.0 },
  { name: 'Mar', cirurgias: 318, internacoes: 287, txGeral: 93.9, txInfect: 95.1 },
  { name: 'Abr', cirurgias: 390, internacoes: 285, txGeral: 93.7, txInfect: 96.0 },
  { name: 'Mai', cirurgias: 366, internacoes: 297, txGeral: 95.1, txInfect: 94.9 },
  { name: 'Jun', cirurgias: 390, internacoes: 264, txGeral: 94.1, txInfect: 94.9 },
  { name: 'Jul', cirurgias: 399, internacoes: 284, txGeral: 94.7, txInfect: 97.1 },
  { name: 'Ago', cirurgias: 399, internacoes: 277, txGeral: 91.5, txInfect: 97.9 },
  { name: 'Set', cirurgias: 336, internacoes: 271, txGeral: 90.0, txInfect: 96.6 },
  { name: 'Out', cirurgias: 345, internacoes: 317, txGeral: 94.3, txInfect: 97.2 },
  { name: 'Nov', cirurgias: 319, internacoes: 275, txGeral: 93.4, txInfect: 96.6 },
  { name: 'Dez', cirurgias: 164, internacoes: 149, txGeral: 92.5, txInfect: 91.0 },
];

const data2026 = [
  { name: 'Jan/26', ocupacao: 94.22, ortopedia: 251, hanseniase: 15, geral: 6, totalCirurgias: 272 },
  { name: 'Fev/26', ocupacao: 94.51, ortopedia: 238, hanseniase: 12, geral: 13, totalCirurgias: 263 },
  { name: 'Mar/26', ocupacao: 93.72, ortopedia: 175, hanseniase: 9, geral: 14, totalCirurgias: 198 },
  // Dados a partir daqui incluídos com base em "Dados 2026.xlsx"
  { name: 'Abr/26', ocupacao: 95.28, ortopedia: 239, hanseniase: 16, geral: 16, totalCirurgias: 271 },
  { name: 'Mai/26', ocupacao: 92.82, ortopedia: 249, hanseniase: 9, geral: 20, totalCirurgias: 278 },
  { name: 'Jun/26', ocupacao: 94.68, ortopedia: 274, hanseniase: 15, geral: 25, totalCirurgias: 314 },
  { name: 'Jul/26', ocupacao: 92.01, ortopedia: 291, hanseniase: 14, geral: 5, totalCirurgias: 310 },
  { name: 'Ago/26', ocupacao: 58.60, ortopedia: 262, hanseniase: 2, geral: 0, totalCirurgias: 264 },
];

const especialidadesData = [
  { name: 'Ortopedia', value: 3711 },
  { name: 'Hanseníase', value: 390 },
  { name: 'Cir. Geral', value: 56 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b']; // Cores para o gráfico de pizza

// --- Novos dados 2026 (fonte: tabelas/Dados 2026.xlsx) ---

const ocupacao2026 = [
  { name: 'Jan/26', geral: 95.05, infectados: 93.40 },
  { name: 'Fev/26', geral: 93.61, infectados: 95.40 },
  { name: 'Mar/26', geral: 95.12, infectados: 94.04 },
  { name: 'Abr/26', geral: 95.28, infectados: 90.64 },
  { name: 'Mai/26', geral: 92.82, infectados: 94.39 },
  { name: 'Jun/26', geral: 94.68, infectados: 90.97 },
  { name: 'Jul/26', geral: 92.01, infectados: 79.42 },
  { name: 'Ago/26', geral: 58.60, infectados: 57.92 },
];

const altaComplexidade2026 = [
  { name: 'Jan/26', hbap: 49, hospitalCentral: 0, prontocordis: 8, institutoCoracao: 4, samar: 0 },
  { name: 'Fev/26', hbap: 27, hospitalCentral: 0, prontocordis: 2, institutoCoracao: 7, samar: 0 },
  { name: 'Mar/26', hbap: 42, hospitalCentral: 1, prontocordis: 3, institutoCoracao: 8, samar: 0 },
  { name: 'Abr/26', hbap: 32, hospitalCentral: 0, prontocordis: 1, institutoCoracao: 3, samar: 0 },
  { name: 'Mai/26', hbap: 34, hospitalCentral: 8, prontocordis: 0, institutoCoracao: 5, samar: 0 },
  { name: 'Jun/26', hbap: 24, hospitalCentral: 14, prontocordis: 0, institutoCoracao: 3, samar: 0 },
  { name: 'Jul/26', hbap: 43, hospitalCentral: 44, prontocordis: 3, institutoCoracao: 1, samar: 10 },
  { name: 'Ago/26', hbap: 37, hospitalCentral: 16, prontocordis: 0, institutoCoracao: 0, samar: 8 },
];

const DEST_COLORS = { hbap: '#3b82f6', hospitalCentral: '#10b981', prontocordis: '#f59e0b', institutoCoracao: '#8b5cf6', samar: '#ec4899' };

const examesPorTipo2026 = [
  { name: 'TC', value: 301 },
  { name: 'USG', value: 109 },
  { name: 'RX', value: 51 },
  { name: 'RNM', value: 48 },
  { name: 'ECO', value: 22 },
  { name: 'USG Doppler', value: 17 },
  { name: 'Endoscopia', value: 3 },
  { name: 'Cintilografia', value: 1 },
];

const totalEncaminhamentosAltaComplexidade = altaComplexidade2026.reduce(
  (acc, m) => acc + m.hbap + m.hospitalCentral + m.prontocordis + m.institutoCoracao + m.samar,
  0
);

// --- Componentes Auxiliares ---

const KPICard = ({ title, value, icon: Icon, subtitle, colorClass }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
      <div className={`p-3 rounded-lg ${colorClass}`}>
        <Icon size={20} />
      </div>
    </div>
    <div>
      <h2 className="text-3xl font-bold text-slate-800">{value}</h2>
      {subtitle && <p className="text-slate-400 text-sm mt-1">{subtitle}</p>}
    </div>
  </div>
);

const SESMTCard = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 flex flex-col h-full hover:shadow-md transition-shadow">
    <div className="flex items-center space-x-3 mb-4">
      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
        <Stethoscope size={24} />
      </div>
      <h3 className="text-xl font-bold text-slate-800">SESMT</h3>
    </div>
    
    <p className="text-slate-600 text-sm mb-5">
      Atividades de Segurança e Medicina do Trabalho consolidadas (Jan a Dez / 2025).
    </p>

    <div className="grid grid-cols-2 gap-4 mb-5">
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
        <p className="text-[10px] md:text-xs text-blue-700 font-bold mb-1 uppercase tracking-wider">Orientações Técnicas</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-blue-800">515</p>
          <span className="text-xs text-blue-600 font-medium">servidores</span>
        </div>
        <p className="text-xs text-blue-500 mt-1">Ações preventivas</p>
      </div>
      
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
        <p className="text-[10px] md:text-xs text-slate-600 font-bold mb-1 uppercase tracking-wider">Acidentes (RIAT)</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-slate-700">11</p>
          <span className="text-xs text-slate-500 font-medium">investigados</span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Com relatório causal</p>
      </div>
    </div>

    <div className="mt-auto">
      <h4 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider border-b pb-2">Outras Atividades de Destaque</h4>
      <ul className="space-y-2.5">
        <li className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Documentos, Ofícios e Memorandos</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">58</span>
        </li>
        <li className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Serviços Técnicos e Checklists</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">56</span>
        </li>
        <li className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Sinalizações e Avaliações de Ambiente</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">24</span>
        </li>
        <li className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Palestras, Treinamentos e DDS</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">22</span>
        </li>
      </ul>
    </div>
  </div>
);

const NSSCard = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 flex flex-col h-full hover:shadow-md transition-shadow lg:col-span-2">
    <div className="flex items-center space-x-3 mb-4">
      <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
        <Users size={24} />
      </div>
      <h3 className="text-xl font-bold text-slate-800">Núcleo de Saúde do Servidor (NSS)</h3>
    </div>
    
    <p className="text-slate-600 text-sm mb-5">
      Principais ações de cuidado e saúde ocupacional prestadas aos servidores (Jan a Dez / 2025).
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
      <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex flex-col justify-center">
        <p className="text-[10px] md:text-xs text-indigo-700 font-bold mb-1 uppercase tracking-wider">Atendimentos & Orientações</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-indigo-800">350</p>
          <span className="text-xs text-indigo-600 font-medium">servidores</span>
        </div>
        <p className="text-xs text-indigo-500 mt-1">250 consultas + 100 orientações</p>
      </div>
      
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-center">
        <p className="text-[10px] md:text-xs text-slate-600 font-bold mb-1 uppercase tracking-wider">Exames (SISREG)</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-slate-700">180</p>
          <span className="text-xs text-slate-500 font-medium">regulados</span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Agendamentos solicitados</p>
      </div>

      <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex flex-col justify-center">
        <p className="text-[10px] md:text-xs text-emerald-700 font-bold mb-1 uppercase tracking-wider">Consultas Ocupacionais (ASO)</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-emerald-700">95</p>
          <span className="text-xs text-emerald-600 font-medium">realizadas</span>
        </div>
        <p className="text-xs text-emerald-600 mt-1">90 ASOs concluídos</p>
      </div>
    </div>

    <div className="mt-auto">
      <h4 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider border-b pb-2">Outras Atividades Desenvolvidas</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
        <div className="flex justify-between items-center text-sm border-b md:border-b-0 border-slate-100 pb-2 md:pb-0">
          <span className="text-slate-600">Eventos, Palestras e Cursos (Org/Part)</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">14</span>
        </div>
        <div className="flex justify-between items-center text-sm border-b md:border-b-0 border-slate-100 pb-2 md:pb-0">
          <span className="text-slate-600">Documentos e Ofícios Elaborados</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">5</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Acompanhamento em Acidentes (AT)</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">3</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600">Programas de Saúde do Trabalho</span>
          <span className="font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">2</span>
        </div>
      </div>
    </div>
  </div>
);

const NSPCard = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 flex flex-col h-full hover:shadow-md transition-shadow">
    <div className="flex items-center space-x-3 mb-4">
      <div className="bg-rose-100 p-2 rounded-lg text-rose-600">
        <ShieldAlert size={24} />
      </div>
      <h3 className="text-xl font-bold text-slate-800">Núcleo de Segurança do Paciente</h3>
    </div>
    
    <p className="text-slate-600 text-sm mb-5">
      Incidentes relacionados a falhas na identificação do paciente (Notificados ao NOTIVISA).
    </p>

    <div className="grid grid-cols-2 gap-4 mb-5">
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
        <p className="text-[10px] md:text-xs text-slate-500 font-bold mb-1 uppercase tracking-wider">Set a Dez / 2025</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-slate-700">956</p>
          <span className="text-xs text-slate-500 font-medium">ocorrências</span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Média de ~239 / mês</p>
      </div>
      
      <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
        <p className="text-[10px] md:text-xs text-emerald-700 font-bold mb-1 uppercase tracking-wider">Jan a Mar / 2026</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-emerald-700">146</p>
          <span className="text-xs text-emerald-600 font-medium">ocorrências</span>
        </div>
        <p className="text-xs text-emerald-600 mt-1">Média de ~48 / mês</p>
      </div>
    </div>

    <div className="mt-auto bg-emerald-100/50 text-emerald-800 text-sm px-4 py-3 rounded-lg flex items-start gap-3 border border-emerald-200">
      <TrendingDown size={20} className="shrink-0 mt-0.5 text-emerald-600" />
      <p>
        <strong>Avanço Notável:</strong> A média mensal de incidentes caiu cerca de <strong>80%</strong> no início de 2026, evidenciando forte adesão da equipe aos protocolos de identificação segura.
      </p>
    </div>
  </div>
);

const UnitInfoCard = () => {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8 overflow-hidden flex flex-col md:flex-row items-center md:items-stretch">
      <div className="w-full md:w-48 h-48 md:h-auto bg-slate-50 flex-shrink-0 flex items-center justify-center p-4 border-b md:border-b-0 md:border-r border-slate-100">
        {!imgError ? (
          <img 
            src="image_ad0e08.png" 
            alt="Fachada/Logo HRR" 
            className="w-full h-full object-contain rounded-lg"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="text-slate-300 flex items-center justify-center h-full">
            <Building2 size={64} strokeWidth={1.5} />
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col justify-center">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
          <h2 className="text-2xl font-bold text-slate-800">Sobre a Unidade</h2>
          <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 w-max">
            <Activity size={14} className="animate-pulse" /> Operação Ativa
          </span>
        </div>
        <p className="text-slate-600 mb-5 leading-relaxed">
          O Hospital de Retaguarda de Rondônia atua como referência estratégica estadual no atendimento de pacientes de média e alta complexidade, contribuindo para o desafogamento da rede hospitalar por meio de atendimentos clínicos, cirúrgicos e de reabilitação.
          A unidade possui 120 leitos, sendo 1 Sala de Estabilização, 17 leitos de isolamento e 102 leitos padrão, compondo uma estrutura assistencial voltada à continuidade do cuidado e ao suporte à rede estadual de saúde.
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <MapPin size={16} className="text-blue-500"/> Porto Velho, RO
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Building2 size={16} className="text-blue-500"/> Ortopedia, Hanseníase e Cirurgia Geral
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Bed size={16} className="text-blue-500"/> Alta Rotatividade
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Componente Principal ---

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      
      {/* Cabeçalho */}
      <header className="mb-6 flex flex-col md:flex-row md:items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-600 p-3 rounded-xl text-white shadow-inner">
            <HeartPulse size={32} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              Hospital de Retaguarda de Rondônia
            </h1>
            <p className="text-slate-500 font-medium mt-1">
              Painel de Indicadores de Desempenho
            </p>
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 bg-slate-100 px-4 py-2 rounded-lg border border-slate-200">
          <CalendarDays size={20} className="text-slate-500" />
          <span className="text-slate-700 font-semibold">Exercício: 2025 / 2026</span>
        </div>
      </header>

      {/* Card de Informações da Unidade */}
      <UnitInfoCard />

      {/* Grid de KPIs Topo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard 
          title="Total de Cirurgias Realizadas (2025)" 
          value="4.157" 
          subtitle="Média de 346/mês"
          icon={Syringe} 
          colorClass="bg-blue-100 text-blue-600"
        />
        <KPICard 
          title="Total de Internações (2025)" 
          value="3.324" 
          subtitle="Média de 277/mês"
          icon={Activity} 
          colorClass="bg-emerald-100 text-emerald-600"
        />
        <KPICard 
          title="Taxa de Ocupação Média" 
          value="93,2%" 
          subtitle="Leitos Gerais"
          icon={Bed} 
          colorClass="bg-violet-100 text-violet-600"
        />
        <KPICard 
          title="Taxa de Suspensão" 
          value="3,83%" 
          subtitle="~159 cirurgias suspensas"
          icon={AlertTriangle} 
          colorClass="bg-red-100 text-red-600"
        />
      </div>

      {/* Painel de Insights Inteligentes */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6 mb-8 flex flex-col md:flex-row gap-5 items-start shadow-sm">
        <div className="bg-blue-600 p-3 rounded-full text-white shrink-0 shadow-md">
          <Lightbulb size={24} />
        </div>
        <div>
          <h3 className="text-blue-900 font-bold text-lg mb-3">Insights Operacionais em Destaque</h3>
          <ul className="space-y-3 text-slate-700 text-sm md:text-base">
            <li className="flex items-start gap-3">
              <TrendingUp size={20} className="text-blue-500 shrink-0 mt-0.5" />
              <p>
                <strong className="text-blue-900">Alta Eficiência Cirúrgica:</strong> O volume total de cirurgias é <strong>25% superior</strong> ao de internações. Isso evidencia uma forte capacidade de resolução ambulatorial ou procedimentos de curta permanência (Day Clinic), otimizando a rotatividade dos leitos.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <Info size={20} className="text-blue-500 shrink-0 mt-0.5" />
              <p>
                <strong className="text-blue-900">Eficiência Operacional:</strong> Mesmo operando com ocupação hospitalar elevada, a unidade mantém taxa de suspensão cirúrgica relativamente baixa, sugerindo bom nível de organização assistencial e coordenação entre gestão de leitos e programação cirúrgica.
              </p>
            </li>
          </ul>
        </div>
      </div>

      {/* Grid de Gráficos de 2025 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Gráfico: Cirurgias vs Internações */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Volume Mensal (2025): Cirurgias vs. Internações</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Legend iconType="circle" />
                <Bar dataKey="cirurgias" name="Cirurgias" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="internacoes" name="Internações" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico: Especialidades */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Cirurgias por Especialidade</h3>
          <p className="text-sm text-slate-500 mb-6">Ortopedia representa ~89% do total</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={especialidadesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {especialidadesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value} cirurgias`, 'Total']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico: Taxa de Ocupação */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-3">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Evolução Mensal (2025) - Taxa de Ocupação (%)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGeral" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInfect" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(value) => `${value}%`} />
                <Tooltip 
                  formatter={(value) => [`${value}%`, '']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Area type="monotone" dataKey="txGeral" name="Ocupação Geral" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorGeral)" />
                <Area type="monotone" dataKey="txInfect" name="Ocupação Leitos Infectados" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorInfect)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-right">* Nota: Taxa de leitos infectados registrada como 0% em Janeiro.</p>
        </div>
      </div>

      {/* NOVA SEÇÃO: Produção 2026 */}
      <div className="mt-12 mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
          <TrendingUp className="mr-2 text-blue-500" />
          Avanço Operacional: Jan a Ago de 2026
        </h2>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Produção Assistencial e Ocupação (Jan a Ago / 2026)</h3>
              <p className="text-sm text-slate-500 mt-1">Comparativo de procedimentos cirúrgicos cruzado com a taxa de ocupação hospitalar.</p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data2026} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                {/* Eixo Y Esquerdo (Cirurgias) */}
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                {/* Eixo Y Direito (Ocupação %) */}
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#f59e0b'}} domain={['dataMin - 1', 'dataMax + 1']} tickFormatter={(v) => `${v}%`} />
                
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value, name) => {
                    if (name === 'Taxa Ocupação (%)') return [`${value}%`, name];
                    return [value, name];
                  }}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }}/>
                
                <Bar yAxisId="left" dataKey="totalCirurgias" name="Total Cirurgias" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar yAxisId="left" dataKey="ortopedia" name="Ortopedia" fill="#10b981" radius={[4, 4, 0, 0]} stackId="especialidades" barSize={40} />
                <Bar yAxisId="left" dataKey="hanseniase" name="Hanseníase" fill="#8b5cf6" radius={[4, 4, 0, 0]} stackId="especialidades" barSize={40} />
                <Bar yAxisId="left" dataKey="geral" name="Cirurgia Geral" fill="#ec4899" radius={[4, 4, 0, 0]} stackId="especialidades" barSize={40} />
                <Line yAxisId="right" type="monotone" dataKey="ocupacao" name="Taxa Ocupação (%)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 5, fill: '#f59e0b' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-right">* Dados de Agosto/2026 podem estar parciais (mês em andamento na atualização da base).</p>
        </div>
      </div>

      {/* NOVA SEÇÃO: Indicadores Complementares 2026 (fonte: Dados 2026.xlsx) */}
      <div className="mt-12 mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
          <ClipboardList className="mr-2 text-blue-500" />
          Indicadores Complementares: Jan a Ago de 2026
        </h2>

        {/* Mini KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <KPICard
            title="Vagas Ortopedia (JPII)"
            value="1.699"
            subtitle="Total disponibilizado · Jan-Ago/26"
            icon={Bed}
            colorClass="bg-blue-100 text-blue-600"
          />
          <KPICard
            title="Reinternações (SAMD)"
            value="18"
            subtitle="Casos registrados · Jan-Ago/26"
            icon={RefreshCcw}
            colorClass="bg-amber-100 text-amber-600"
          />
          <KPICard
            title="Encaminhamentos Alta Complexidade"
            value={totalEncaminhamentosAltaComplexidade.toLocaleString('pt-BR')}
            subtitle="5 unidades de referência · Jan-Ago/26"
            icon={Ambulance}
            colorClass="bg-rose-100 text-rose-600"
          />
          <KPICard
            title="Média de Permanência"
            value="11,7 dias"
            subtitle="Jan-Jul/26 (Ago ainda sem apuração)"
            icon={Clock}
            colorClass="bg-emerald-100 text-emerald-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Gráfico: Ocupação Geral vs Infectados 2026 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Ocupação Hospitalar 2026: Geral vs. Isolamento</h3>
            <p className="text-sm text-slate-500 mb-6">Leitos gerais comparados aos leitos de isolamento/infectados.</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ocupacao2026} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorGeral26" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInfect26" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} tickFormatter={(value) => `${value}%`} />
                  <Tooltip
                    formatter={(value) => [`${value}%`, '']}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend iconType="circle" />
                  <Area type="monotone" dataKey="geral" name="Leitos Gerais" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorGeral26)" />
                  <Area type="monotone" dataKey="infectados" name="Isolamento/Infectados" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorInfect26)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-right">* Dados de Agosto/2026 podem estar parciais.</p>
          </div>

          {/* Gráfico: Exames Regulados por Tipo */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Exames Regulados por Tipo</h3>
            <p className="text-sm text-slate-500 mb-6">Total realizado de Jan a Jul / 2026.</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={examesPorTipo2026} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} width={90} />
                  <Tooltip
                    formatter={(value) => [`${value} exames`, 'Total']}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: '#f1f5f9'}}
                  />
                  <Bar dataKey="value" name="Exames" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Gráfico: Encaminhamentos para Alta Complexidade */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center gap-2">
            <Hospital size={20} className="text-slate-400" />
            Encaminhamentos para Unidades de Alta Complexidade
          </h3>
          <p className="text-sm text-slate-500 mb-6">Pacientes referenciados por unidade de destino, Jan a Ago / 2026.</p>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={altaComplexidade2026} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Legend iconType="circle" />
                <Bar dataKey="hbap" name="HBAP" stackId="destino" fill={DEST_COLORS.hbap} radius={[0, 0, 0, 0]} />
                <Bar dataKey="hospitalCentral" name="Hospital Central" stackId="destino" fill={DEST_COLORS.hospitalCentral} radius={[0, 0, 0, 0]} />
                <Bar dataKey="prontocordis" name="Prontocordis" stackId="destino" fill={DEST_COLORS.prontocordis} radius={[0, 0, 0, 0]} />
                <Bar dataKey="institutoCoracao" name="Instituto do Coração" stackId="destino" fill={DEST_COLORS.institutoCoracao} radius={[0, 0, 0, 0]} />
                <Bar dataKey="samar" name="Hospital Samar" stackId="destino" fill={DEST_COLORS.samar} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Seção Solicitada: SESMT e NSP */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
          <ShieldAlert className="mr-2 text-slate-400" />
          Relatórios Setoriais
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <SESMTCard />
          <NSPCard />
          {/* Card do NSS ocupando largura total em telas grandes para acomodar 3 colunas */}
          <NSSCard />
        </div>
      </div>

      <footer className="mt-12 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
        <p className="font-semibold text-slate-700">Hospital de Retaguarda de Rondônia — HRRO</p>
        <p>Indicadores Assistenciais e Operacionais | SESAU – Governo do Estado de Rondônia | 2026</p>
      </footer>

    </div>
  );
}
