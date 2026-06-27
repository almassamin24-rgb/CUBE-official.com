import React, { useRef, useState, useEffect } from 'react';
import { Pencil, Eraser, Trash2, Download, Palette, Sparkles } from 'lucide-react';

export const CubePaint: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#000000');
  const [tool, setTool] = useState<'pencil' | 'eraser' | 'spray'>('pencil');
  const [brushSize, setBrushSize] = useState(4);
  const [isDrawing, setIsDrawing] = useState(false);

  // Classic Win98 16-Color Palette
  const classicColors = [
    '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
    '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
    '#0066cc', '#0088dd', '#000033', '#1084d0', '#ff8800', '#ffcc00', '#e60067', '#00a859'
  ];

  // Initialize Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions relative to its layout size
    canvas.width = 600;
    canvas.height = 400;

    // Fill with white background initially
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  // Drawing Handlers
  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { x, y } = getCoordinates(e);

    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.fillStyle = tool === 'eraser' ? '#ffffff' : color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'pencil' || tool === 'eraser') {
      ctx.lineWidth = brushSize;
      if (e.type === 'mousedown') {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    } else if (tool === 'spray') {
      // Spray can effect (draw clusters of pixels)
      const density = 20;
      for (let i = 0; i < density; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * (brushSize * 2.5);
        const sx = x + Math.cos(angle) * radius;
        const sy = y + Math.sin(angle) * radius;
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    
    // Fill with white
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = 'cube_artwork.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] p-1.5 text-black">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-2 p-1 border-b border-neutral-400 mb-2 shrink-0">
        <div className="flex items-center gap-1">
          {/* Pencil tool */}
          <button
            onClick={() => setTool('pencil')}
            className={`p-1.5 flex items-center justify-center ${
              tool === 'pencil' ? 'win98-inset bg-neutral-300' : 'win98-outset'
            }`}
            title="Pencil Tool"
          >
            <Pencil size={15} />
          </button>

          {/* Spray Can tool */}
          <button
            onClick={() => setTool('spray')}
            className={`p-1.5 flex items-center justify-center ${
              tool === 'spray' ? 'win98-inset bg-neutral-300' : 'win98-outset'
            }`}
            title="Spray Can"
          >
            <Sparkles size={15} />
          </button>

          {/* Eraser tool */}
          <button
            onClick={() => setTool('eraser')}
            className={`p-1.5 flex items-center justify-center ${
              tool === 'eraser' ? 'win98-inset bg-neutral-300' : 'win98-outset'
            }`}
            title="Eraser"
          >
            <Eraser size={15} />
          </button>

          {/* Divider */}
          <div className="w-[1px] h-6 bg-neutral-400 mx-1" />

          {/* Brush Sizes */}
          <span className="text-xs font-semibold text-neutral-700 ml-1">Size:</span>
          <select
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="win98-inset text-xs bg-white py-0.5 px-1 font-bold outline-hidden"
          >
            <option value={2}>Small</option>
            <option value={4}>Medium</option>
            <option value={8}>Large</option>
            <option value={15}>Extra Large</option>
            <option value={30}>Jumbo</option>
          </select>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={clearCanvas}
            className="win98-button px-2.5 py-1 text-xs font-bold flex items-center gap-1"
          >
            <Trash2 size={13} className="text-red-700" />
            <span>Clear</span>
          </button>

          <button
            onClick={downloadImage}
            className="win98-button px-2.5 py-1 text-xs font-bold flex items-center gap-1"
          >
            <Download size={13} className="text-blue-700" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Main Workspace (Canvas & Side Palette) */}
      <div className="flex-1 flex gap-2 min-h-0">
        {/* Left Side Tool Options / Palette info */}
        <div className="w-10 shrink-0 win98-outset flex flex-col items-center justify-start p-1.5 gap-2 bg-[#dfdfdf]">
          <Palette size={16} className="text-blue-900 mt-1" />
          <div className="w-full h-[2px] bg-neutral-400" />
          
          {/* Active color preview indicator */}
          <div className="flex flex-col items-center">
            <span className="text-[8px] font-bold text-neutral-600 mb-0.5">COLOR</span>
            <div
              className="w-6 h-6 border-2 border-neutral-500 win98-inset shadow-xs"
              style={{ backgroundColor: color }}
            />
          </div>
        </div>

        {/* Canvas Area container (pushed in) */}
        <div className="flex-1 win98-inset bg-neutral-100 overflow-auto flex items-center justify-center p-2 relative">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="shadow-md bg-white cursor-crosshair border border-neutral-400 select-none max-w-full max-h-full"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>
      </div>

      {/* 16-Color Palette Swatches */}
      <div className="mt-2 win98-inset bg-neutral-200 p-1.5 shrink-0 select-none">
        <div className="text-[10px] font-black text-neutral-600 mb-1 tracking-wider uppercase">
          1998 Color Palette selection:
        </div>
        <div className="grid grid-cols-12 gap-1 max-w-lg">
          {classicColors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-6 h-5 cursor-pointer hover:scale-105 active:scale-95 transition-all border ${
                color === c ? 'border-black ring-1 ring-blue-500 z-10 scale-105' : 'border-neutral-400'
              }`}
              style={{ backgroundColor: c }}
              title={c}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
