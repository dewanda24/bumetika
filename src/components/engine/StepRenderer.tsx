import React, { useState } from 'react';
import { MissionStep } from '../../types/mission';
import { 
  BookOpen, Eye, ClipboardList, Lightbulb, PlayCircle, 
  HelpCircle, Compass, Award, Heart, CheckCircle, ChevronRight, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

// Import all simulators
import { SensusBuilder } from '../simulators/SensusBuilder';
import { CalendarSimulator } from '../simulators/CalendarSimulator';
import { FractionLab } from '../simulators/FractionLab';
import { GardenBuilder } from '../simulators/GardenBuilder';
import { GridBuilder } from '../simulators/GridBuilder';
import { DigitalProtractor } from '../simulators/DigitalProtractor';
import { ShapeBuilder } from '../simulators/ShapeBuilder';
import { WasteDetective } from '../simulators/WasteDetective';
import { BudgetBuilder } from '../simulators/BudgetBuilder';

interface StepRendererProps {
  step: MissionStep;
  chapterNumber: number;
  onStepComplete: () => void;
  onSaveReflection: (text: string) => void;
  onSaveAction: (text: string) => void;
}

export const StepRenderer: React.FC<StepRendererProps> = ({
  step,
  chapterNumber,
  onStepComplete,
  onSaveReflection,
  onSaveAction
}) => {
  // Simulator validation status
  const [isSimulatorValid, setIsSimulatorValid] = useState<boolean>(false);

  // Challenge selection state
  const [selectedChallengeIdx, setSelectedChallengeIdx] = useState<number | null>(null);
  const [isChallengeSubmitted, setIsChallengeSubmitted] = useState<boolean>(false);

  // Decision selection state
  const [selectedDecisionId, setSelectedDecisionId] = useState<string | null>(null);

  // Unplugged checklist state
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  // Form states
  const [actionInput, setActionInput] = useState<string>('');
  const [reflectionInput, setReflectionInput] = useState<string>('');

  // Handle Confetti on Complete step
  React.useEffect(() => {
    if (step.type === 'complete') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    // Reset local interactive validation and form states when step changes (GAP-09)
    setIsSimulatorValid(false);
    setSelectedChallengeIdx(null);
    setIsChallengeSubmitted(false);
    setActionInput('');
    setReflectionInput('');
    setSelectedDecisionId(null);
    setCheckedItems({});
  }, [step.id]);

  const toggleChecklist = (idx: number) => {
    setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const allUnplugChecked = step.unplugActivity 
    ? step.unplugActivity.checklist.every((_, i) => checkedItems[i])
    : true;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      maxWidth: '780px',
      width: '100%',
      margin: '0 auto',
      paddingBottom: '40px'
    }}>
      {/* Step Header Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 18px',
        background: 'rgba(255, 255, 255, 0.04)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 800,
          fontSize: '0.95rem'
        }}>
          {step.stepNumber}
        </div>
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--emerald-400)', fontWeight: 700, letterSpacing: '0.05em' }}>
            TAHAP {step.stepNumber} — {step.type.replace('_', ' ').toUpperCase()}
          </span>
          <h2 style={{ fontSize: '1.25rem', color: '#fff' }}>{step.title}</h2>
        </div>
        <span className="badge badge-emerald">
          +{step.reward.points} {step.reward.pilar}
        </span>
      </div>

      {/* Instruction alert */}
      <div style={{
        background: 'rgba(52, 211, 153, 0.08)',
        borderLeft: '4px solid #34d399',
        padding: '12px 16px',
        borderRadius: '0 8px 8px 0',
        fontSize: '0.9rem',
        color: '#d1fae5'
      }}>
        {step.instruction}
      </div>

      {/* ========================================================
          DYNAMIC TYPE 1: STORY
      ======================================================== */}
      {step.type === 'story' && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={24} color="#34d399" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Narasi Misi Penjaga Bumi</h3>
          </div>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: '#e2e8f0' }}>
            {step.narrative}
          </p>
          <button onClick={onStepComplete} className="btn-primary" style={{ alignSelf: 'flex-end', marginTop: '10px' }}>
            Siap, Mulai Misi! <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 2: OBSERVE
      ======================================================== */}
      {step.type === 'observe' && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Eye size={24} color="#38bdf8" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Objek Observasi Lapangan</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {step.observationItems?.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                <div>
                  <strong style={{ color: '#fff', fontSize: '0.95rem', display: 'block' }}>{item.label}</strong>
                  {item.count !== undefined && (
                    <span style={{ color: 'var(--emerald-400)', fontWeight: 700, fontSize: '0.85rem' }}>
                      {item.count.toLocaleString('id-ID')} Satuan
                    </span>
                  )}
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button onClick={onStepComplete} className="btn-primary" style={{ alignSelf: 'flex-end', marginTop: '10px' }}>
            Observasi Selesai, Lanjutkan <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 3: UNPLUG (Aktivitas Fisik Luar Jaringan)
      ======================================================== */}
      {step.type === 'unplug' && step.unplugActivity && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ClipboardList size={24} color="#f59e0b" />
            <div>
              <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Aktivitas Fisik Tim (Unplugged)</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lakukan bersama kelompokmu di kelas/halaman</span>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '14px', borderRadius: '10px', fontSize: '0.95rem', color: '#f1f5f9' }}>
            <strong>Tugas Regu:</strong> {step.unplugActivity.task}
          </div>

          {/* Checklist */}
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Centang setiap langkah setelah regumu menyelesaikannya di lapangan:
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {step.unplugActivity.checklist.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleChecklist(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: checkedItems[idx] ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: checkedItems[idx] ? '1px solid #10b981' : '1px solid var(--border-subtle)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '4px',
                    border: '2px solid #34d399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: checkedItems[idx] ? '#10b981' : 'transparent'
                  }}>
                    {checkedItems[idx] && <Check size={14} color="#fff" />}
                  </div>
                  <span style={{ fontSize: '0.9rem', color: checkedItems[idx] ? '#fff' : 'var(--text-main)' }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onStepComplete}
            disabled={!allUnplugChecked}
            className="btn-primary"
            style={{
              alignSelf: 'flex-end',
              marginTop: '10px',
              opacity: allUnplugChecked ? 1 : 0.5,
              cursor: allUnplugChecked ? 'pointer' : 'not-allowed'
            }}
          >
            Langkah Fisik Tuntas <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 4: CONCEPT
      ======================================================== */}
      {step.type === 'concept' && step.conceptHighlight && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Lightbulb size={24} color="#fde047" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Konsep Kunci: {step.conceptHighlight.mathTopic}</h3>
          </div>

          <p style={{ fontSize: '1rem', color: '#cbd5e1' }}>
            {step.conceptHighlight.summary}
          </p>

          {step.conceptHighlight.formulaOrRule && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block' }}>
                FORMULA / ATURAN MATEMATIKA:
              </span>
              <code style={{ fontSize: '1.15rem', color: '#fff', fontWeight: 800, fontFamily: 'monospace' }}>
                {step.conceptHighlight.formulaOrRule}
              </code>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {step.conceptHighlight.keyPoints.map((point, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#e2e8f0' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <button onClick={onStepComplete} className="btn-primary" style={{ alignSelf: 'flex-end', marginTop: '10px' }}>
            Paham, Masuk Simulasi Digital <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 5: PLUG / INTERACTIVE SIMULATORS
      ======================================================== */}
      {step.type === 'plug_interactive' && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {step.simulatorType === 'sensus_builder' && (
            <SensusBuilder config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'calendar_simulator' && (
            <CalendarSimulator config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'fraction_lab' && (
            <FractionLab config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'garden_builder' && (
            <GardenBuilder config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'grid_builder' && (
            <GridBuilder config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'digital_protractor' && (
            <DigitalProtractor config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'shape_builder' && (
            <ShapeBuilder config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}
          {step.simulatorType === 'waste_detective' && (
            <WasteDetective 
              config={step.simulatorConfig}
              subStage={step.simulatorConfig?.subStage || 'scanner'} 
              onValidated={(valid) => setIsSimulatorValid(valid)} 
            />
          )}
          {step.simulatorType === 'budget_builder' && (
            <BudgetBuilder config={step.simulatorConfig} onValidated={(valid) => setIsSimulatorValid(valid)} />
          )}

          <button
            onClick={onStepComplete}
            disabled={!isSimulatorValid}
            className="btn-primary"
            style={{
              alignSelf: 'flex-end',
              marginTop: '10px',
              opacity: isSimulatorValid ? 1 : 0.5,
              cursor: isSimulatorValid ? 'pointer' : 'not-allowed'
            }}
          >
            Lanjutkan ke Tantangan <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 6: CHALLENGE
      ======================================================== */}
      {step.type === 'challenge' && step.challengeQuestion && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <HelpCircle size={24} color="#f59e0b" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Uji Tantangan Numerasi Lingkungan</h3>
          </div>

          <p style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>
            {step.challengeQuestion.question}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {step.challengeQuestion.options.map((opt, idx) => {
              const isSelected = selectedChallengeIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    if (!isChallengeSubmitted) setSelectedChallengeIdx(idx);
                  }}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected 
                      ? isChallengeSubmitted 
                        ? (opt.isCorrect ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)')
                        : 'rgba(52, 211, 153, 0.15)'
                      : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected 
                      ? isChallengeSubmitted 
                        ? (opt.isCorrect ? '2px solid #34d399' : '2px solid #f43f5e')
                        : '2px solid var(--border-active)'
                      : '1px solid var(--border-subtle)',
                    cursor: isChallengeSubmitted ? 'default' : 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span style={{ fontSize: '0.95rem', color: '#fff' }}>{opt.text}</span>
                  {isChallengeSubmitted && isSelected && (
                    <div style={{ fontSize: '0.85rem', color: opt.isCorrect ? '#6ee7b7' : '#fda4af', marginTop: '6px' }}>
                      {opt.feedback}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!isChallengeSubmitted ? (
            <button
              onClick={() => {
                if (selectedChallengeIdx === null) return;
                setIsChallengeSubmitted(true);
                const isCorrect = step.challengeQuestion?.options[selectedChallengeIdx]?.isCorrect;
                if (isCorrect) {
                  soundEffects.playSuccess();
                } else {
                  soundEffects.playError();
                }
              }}
              disabled={selectedChallengeIdx === null}
              className="btn-accent"
              style={{
                alignSelf: 'flex-end',
                marginTop: '10px',
                opacity: selectedChallengeIdx !== null ? 1 : 0.5
              }}
            >
              Kirim Jawaban
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '10px', alignSelf: 'flex-end', marginTop: '10px', flexWrap: 'wrap' }}>
              {!step.challengeQuestion.options[selectedChallengeIdx!]?.isCorrect && (
                <button
                  onClick={() => {
                    setIsChallengeSubmitted(false);
                    setSelectedChallengeIdx(null);
                  }}
                  className="btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                >
                  🔄 Coba Pilihan Lain
                </button>
              )}
              <button
                onClick={onStepComplete}
                disabled={!step.challengeQuestion.options[selectedChallengeIdx!]?.isCorrect}
                className="btn-primary"
                style={{
                  opacity: step.challengeQuestion.options[selectedChallengeIdx!]?.isCorrect ? 1 : 0.5,
                  cursor: step.challengeQuestion.options[selectedChallengeIdx!]?.isCorrect ? 'pointer' : 'not-allowed'
                }}
              >
                {step.challengeQuestion.options[selectedChallengeIdx!]?.isCorrect 
                  ? 'Lanjut ke Keputusan' 
                  : 'Pilih Jawaban yang Benar'} <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 7: DECISION
      ======================================================== */}
      {step.type === 'decision' && step.decisionPrompt && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Compass size={24} color="#38bdf8" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Pengambilan Keputusan Nyata</h3>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '14px', borderRadius: '10px', fontSize: '0.95rem', color: '#e2e8f0' }}>
            {step.decisionPrompt.scenario}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {step.decisionPrompt.options.map(opt => {
              const isSelected = selectedDecisionId === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => setSelectedDecisionId(opt.id)}
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected ? '2px solid #38bdf8' : '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <strong style={{ color: '#fff', fontSize: '1rem' }}>{opt.title}</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Dampak: {opt.impact}</span>
                  <div style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 700, marginTop: '4px' }}>
                    Eco Score: {opt.ecoScore}/100
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={onStepComplete}
            disabled={!selectedDecisionId}
            className="btn-primary"
            style={{
              alignSelf: 'flex-end',
              marginTop: '10px',
              opacity: selectedDecisionId ? 1 : 0.5
            }}
          >
            Tetapkan Keputusan <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 8: ACTION
      ======================================================== */}
      {step.type === 'action' && step.actionTask && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Award size={24} color="#34d399" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Aksi Kelas Nyata: {step.actionTask.title}</h3>
          </div>

          <p style={{ fontSize: '0.95rem', color: '#cbd5e1' }}>
            {step.actionTask.description}
          </p>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Target Output Aksi:
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {step.actionTask.fieldOutputs.map((item, idx) => (
                <span key={idx} className="badge badge-sky">{item}</span>
              ))}
            </div>
          </div>

          <textarea
            rows={3}
            value={actionInput}
            onChange={(e) => setActionInput(e.target.value)}
            placeholder="Tuliskan catatan pelaksanaan aksi nyata kelasmu di sini..."
            style={{
              width: '100%',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              color: '#fff',
              padding: '12px',
              fontSize: '0.9rem',
              fontFamily: 'inherit'
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: actionInput.trim().length >= 5 ? 'var(--emerald-400)' : 'var(--text-muted)' }}>
              {actionInput.trim().length >= 5 ? '✓ Catatan siap disimpan' : 'Tulis minimal 5 karakter'}
            </span>
            <button
              disabled={actionInput.trim().length < 5}
              onClick={() => {
                onSaveAction(actionInput);
                onStepComplete();
              }}
              className="btn-primary"
              style={{
                opacity: actionInput.trim().length >= 5 ? 1 : 0.5,
                cursor: actionInput.trim().length >= 5 ? 'pointer' : 'not-allowed'
              }}
            >
              Simpan Aksi & Lanjutkan <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 9: REFLECTION
      ======================================================== */}
      {step.type === 'reflection' && step.reflectionQuestion && (
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Heart size={24} color="#fda4af" />
            <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>Jurnal Refleksi Penjaga Bumi</h3>
          </div>

          <p style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 600 }}>
            {step.reflectionQuestion.prompt}
          </p>

          <span style={{ fontSize: '0.85rem', color: 'var(--emerald-300)' }}>
            💡 Panduan berpikir: {step.reflectionQuestion.promptHelper}
          </span>

          <textarea
            rows={4}
            value={reflectionInput}
            onChange={(e) => setReflectionInput(e.target.value)}
            placeholder="Tuliskan renunganmu dengan jujur dari hati..."
            style={{
              width: '100%',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              color: '#fff',
              padding: '12px',
              fontSize: '0.95rem',
              fontFamily: 'inherit'
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: reflectionInput.trim().length >= 5 ? 'var(--emerald-400)' : 'var(--text-muted)' }}>
              {reflectionInput.trim().length >= 5 ? '✓ Refleksi siap disimpan' : 'Tulis minimal 5 karakter'}
            </span>
            <button
              disabled={reflectionInput.trim().length < 5}
              onClick={() => {
                onSaveReflection(reflectionInput);
                onStepComplete();
              }}
              className="btn-primary"
              style={{
                opacity: reflectionInput.trim().length >= 5 ? 1 : 0.5,
                cursor: reflectionInput.trim().length >= 5 ? 'pointer' : 'not-allowed'
              }}
            >
              Selesaikan Refleksi <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          DYNAMIC TYPE 10: COMPLETE
      ======================================================== */}
      {step.type === 'complete' && (
        <div className="glass-panel-elevated" style={{
          padding: '36px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px'
        }}>
          <div style={{ fontSize: '4rem' }} className="float-bounce">🏆</div>
          <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>Misi Bab Selesai!</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '500px', lineHeight: 1.6 }}>
            {step.narrative}
          </p>
          <div style={{ display: 'flex', gap: '8px', margin: '8px 0' }}>
            <span className="badge badge-gold">⭐ +{step.reward.points} Poin Aksi Bumi</span>
            <span className="badge badge-emerald">Lencana Terbuka</span>
          </div>
          <button onClick={onStepComplete} className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Kembali ke Hub Misi
          </button>
        </div>
      )}
    </div>
  );
};
