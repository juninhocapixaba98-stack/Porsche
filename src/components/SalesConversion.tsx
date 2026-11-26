import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, FileText, MessageSquare } from 'lucide-react';
import { IMAGES, VEHICLE_IDENTITY } from '../data/vehicleData';
import { SafeMedia } from './SafeMedia';

export type InquiryIntent = 'proposta' | 'test-drive' | 'consultor';

interface SalesConversionProps {
  selectedIntent: InquiryIntent;
  onChangeIntent: (intent: InquiryIntent) => void;
}

const INTENT_OPTIONS: {
  id: InquiryIntent;
  label: string;
  description: string;
  icon: typeof FileText;
}[] = [
  {
    id: 'proposta',
    label: 'Solicitar Proposta',
    description: 'Receba uma simulação demonstrativa de configuração e disponibilidade.',
    icon: FileText,
  },
  {
    id: 'test-drive',
    label: 'Agendar Test Drive',
    description: 'Solicite uma sessão demonstrativa guiada em showroom autorizado.',
    icon: Calendar,
  },
  {
    id: 'consultor',
    label: 'Falar com Consultor',
    description: 'Tire dúvidas técnicas sobre opcionais, câmbio PDK ou Manual GT Sport.',
    icon: MessageSquare,
  },
];

export function SalesConversion({
  selectedIntent,
  onChangeIntent,
}: SalesConversionProps) {
  const [name, setName] = useState('');
  const [contactChannel, setContactChannel] = useState('');
  const [transmission, setTransmission] = useState('PDK 7 marchas');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<{
    intentLabel: string;
    name: string;
    transmission: string;
  } | null>(null);

  useEffect(() => {
    setSubmittedSummary(null);
    setError('');
  }, [selectedIntent]);

  const currentIntentObj =
    INTENT_OPTIONS.find((item) => item.id === selectedIntent) ?? INTENT_OPTIONS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contactChannel.trim();

    if (trimmedName.length < 2) {
      setError('Informe um nome ou apelido demonstrativo com pelo menos 2 caracteres.');
      return;
    }

    if (trimmedContact.length < 4) {
      setError('Informe um canal de contato fictício ou cidade de preferência (mín. 4 caracteres).');
      return;
    }

    setError('');
    setSubmittedSummary({
      intentLabel: currentIntentObj.label,
      name: trimmedName,
      transmission,
    });
  };

  return (
    <section
      id="contato"
      aria-labelledby="conversion-heading"
      className="py-20 sm:py-28 bg-[#0C0E12] border-t border-white/[0.07]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left editorial presentation */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#111318] border border-white/10 rounded-sm overflow-hidden">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#090A0C]">
              <SafeMedia
                src={IMAGES.rearQuarter}
                alt="Porsche 911 GT3 Prata GT Metálico em apresentação final"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9BA1A8]">
                  Apresentação Final · {VEHICLE_IDENTITY.year}
                </p>
                <h2
                  id="conversion-heading"
                  className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#F4F5F7]"
                >
                  {VEHICLE_IDENTITY.brand} {VEHICLE_IDENTITY.model} ({VEHICLE_IDENTITY.generation})
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#C7CCD3] leading-relaxed">
                  Configuração de estúdio em {VEHICLE_IDENTITY.colorName} com motor 4.0L boxer
                  aspirado de 510 cv, asa traseira swan-neck e acabamento em couro e Race-Tex.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[#9BA1A8]">Cor Externa</span>
                  <span className="mt-1 block font-medium text-[#F4F5F7]">
                    {VEHICLE_IDENTITY.colorName} ({VEHICLE_IDENTITY.colorCode})
                  </span>
                </div>
                <div>
                  <span className="block text-[#9BA1A8]">Opções de Transmissão</span>
                  <span className="mt-1 block font-medium text-[#F4F5F7]">
                    PDK 7m ou Manual GT Sport 6m
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right conversion action desk */}
          <div className="lg:col-span-6 bg-[#111318] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9BA1A8]">
                Atendimento de Showroom
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-[#F4F5F7]">
                Próximo Passo com o Veículo
              </h3>

              {/* Three primary commercial action triggers */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {INTENT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const active = selectedIntent === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeIntent(option.id)}
                      className={`flex items-center justify-center gap-2 px-3 py-3 text-xs font-semibold rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#D5001C] border-[#D5001C] text-white'
                          : 'bg-[#171A21] border-white/10 text-[#C7CCD3] hover:text-white hover:border-white/25'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-sm text-[#9BA1A8]">{currentIntentObj.description}</p>

              {/* Demonstrative form notice */}
              <div className="mt-4 px-4 py-3 bg-[#0C0E12] border border-white/10 rounded-sm text-xs text-[#B6BCC4]">
                Formulário de interesse demonstrativo: nenhum dado real é armazenado ou enviado, e não há valores comerciais fictícios exibidos. Use apenas dados ilustrativos.
              </div>

              {submittedSummary ? (
                <div
                  role="status"
                  className="mt-6 p-6 bg-[#0C0E12] border border-white/15 rounded-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#F4F5F7]">
                        Solicitação demonstrativa registrada
                      </h4>
                      <p className="mt-2 text-sm text-[#C7CCD3]">
                        Atendimento selecionado: <strong className="text-white">{submittedSummary.intentLabel}</strong>{' '}
                        para <strong className="text-white">{submittedSummary.name}</strong> ({submittedSummary.transmission}).
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedSummary(null);
                          setName('');
                          setContactChannel('');
                          setNotes('');
                        }}
                        className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-sm transition-colors cursor-pointer"
                      >
                        Nova Simulação
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-medium text-[#C7CCD3] mb-1.5"
                    >
                      Nome ou apelido demonstrativo
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Visitante Demonstração"
                      className="w-full px-3.5 py-2.5 text-sm text-[#F4F5F7] bg-[#0B0D11] border border-white/15 rounded-sm focus:border-[#D5001C] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-contact"
                        className="block text-xs font-medium text-[#C7CCD3] mb-1.5"
                      >
                        Contato ilustrativo / Cidade
                      </label>
                      <input
                        id="demo-contact"
                        type="text"
                        value={contactChannel}
                        onChange={(e) => setContactChannel(e.target.value)}
                        placeholder="Ex.: visitante@exemplo.local"
                        className="w-full px-3.5 py-2.5 text-sm text-[#F4F5F7] bg-[#0B0D11] border border-white/15 rounded-sm focus:border-[#D5001C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-transmission"
                        className="block text-xs font-medium text-[#C7CCD3] mb-1.5"
                      >
                        Preferência de transmissão
                      </label>
                      <select
                        id="demo-transmission"
                        value={transmission}
                        onChange={(e) => setTransmission(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#F4F5F7] bg-[#0B0D11] border border-white/15 rounded-sm focus:border-[#D5001C] focus:outline-none"
                      >
                        <option value="PDK 7 marchas">PDK 7 marchas</option>
                        <option value="Manual GT Sport 6 marchas">Manual GT Sport 6 marchas</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="block text-xs font-medium text-[#C7CCD3] mb-1.5"
                    >
                      Observações sobre a configuração (opcional)
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex.: Interesse em bancos concha em CFRP ou sistema de elevação dianteira."
                      className="w-full px-3.5 py-2.5 text-sm text-[#F4F5F7] bg-[#0B0D11] border border-white/15 rounded-sm focus:border-[#D5001C] focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-[#FF6B7D] font-medium">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#D5001C] hover:bg-[#B80018] rounded-sm transition-colors cursor-pointer"
                  >
                    Enviar {currentIntentObj.label} (Demonstrativo)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
