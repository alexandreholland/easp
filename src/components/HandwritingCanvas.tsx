import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, Sparkles } from 'lucide-react';

interface HandwritingCanvasProps {
  convertedText: string;
  onConvertedTextChange: (text: string) => void;
  contextHint?: string;
}

const OCR_SAMPLES = [
  'Quarto da criança organizado, cama individual, brinquedos e material escolar visíveis. Ambiente limpo e ventilado.',
  'Genitora apresentou carteira de vacinação atualizada e comprovante de residência. Relatou apoio constante da avó materna no contraturno escolar.',
  'Imóvel de alvenaria sem barreiras arquitetônicas relevantes; vizinhança com acesso asfaltado, UBS e ponto de ônibus próximos.',
];

export const HandwritingCanvas: React.FC<HandwritingCanvasProps> = ({
  convertedText,
  onConvertedTextChange,
  contextHint,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasStrokes, setHasStrokes] = useState(false);
  const [sampleIdx, setSampleIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(rect.width, 600) * dpr;
    canvas.height = 140 * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#10325B';
    }
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasStrokes(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    setIsDrawing(false);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasStrokes(false);
  };

  const handleConvert = () => {
    const nextSentence = contextHint
      ? `${OCR_SAMPLES[sampleIdx % OCR_SAMPLES.length]} (${contextHint}).`
      : OCR_SAMPLES[sampleIdx % OCR_SAMPLES.length];
    setSampleIdx((i) => i + 1);
    const merged = convertedText.trim()
      ? `${convertedText.trim()}\n${nextSentence}`
      : nextSentence;
    onConvertedTextChange(merged);
  };

  return (
    <div className="border-2 border-dashed border-outline rounded-md bg-surface-container-low p-4 flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="font-label text-label-sm text-on-surface-variant flex items-center gap-1.5">
          <PenTool className="w-4 h-4 text-primary" />
          Área de Escrita à Mão (Stylus / Touch / Mouse)
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label text-label-sm"
          >
            <Eraser className="w-3.5 h-3.5" />
            Limpar
          </button>
          <button
            type="button"
            onClick={handleConvert}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-sm transition-colors duration-state-change"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Converter Caligrafia em Texto
          </button>
        </div>
      </div>

      <div className="relative bg-surface-container-lowest rounded border border-outline-variant overflow-hidden">
        {!hasStrokes && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-on-surface-variant/70 font-body text-body-sm italic px-4 text-center">
            Desenhe ou escreva aqui com caneta stylus, dedo ou mouse e clique em &ldquo;Converter Caligrafia em Texto&rdquo;...
          </div>
        )}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-[140px] touch-none cursor-crosshair block"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-label text-label-sm text-on-surface-variant">
          Texto Digital Convertido (editável):
        </label>
        <textarea
          rows={3}
          value={convertedText}
          onChange={(e) => onConvertedTextChange(e.target.value)}
          placeholder="O texto convertido da sua caligrafia aparecerá aqui..."
          className="w-full rounded border border-outline-variant bg-surface-container-lowest font-body text-body-md text-on-surface focus:border-tertiary focus:ring-tertiary"
        />
      </div>
    </div>
  );
};
