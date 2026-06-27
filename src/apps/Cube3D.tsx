import React, { useState, useEffect, useRef } from 'react';
import { RotateCw, Move, Sliders, Palette, Zap } from 'lucide-react';

export const Cube3D: React.FC = () => {
  // Rotation angles
  const [rotX, setRotX] = useState(-25);
  const [rotY, setRotY] = useState(45);
  
  // Customization controls
  const [autoRotate, setAutoRotate] = useState(true);
  const [speed, setSpeed] = useState(3);
  const [size, setSize] = useState(140);
  const [showGrid, setShowGrid] = useState(false);
  const [wireframe, setWireframe] = useState(false);

  // Custom colors for the cube faces
  const [colorLeft, setColorLeft] = useState('#005ec4');   // Left face (Vibrant Blue)
  const [colorRight, setColorRight] = useState('#008ce3');  // Right face (Sky Blue)
  const [colorBottom, setColorBottom] = useState('#000066'); // Bottom face (Navy Blue)
  const [colorTop, setColorTop] = useState('#ffffff');    // Top face (White)
  const [colorFront, setColorFront] = useState('#005ec4');  // Front face
  const [colorBack, setColorBack] = useState('#000044');   // Back face

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const startRot = useRef({ x: 0, y: 0 });

  // Auto rotation effect
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    
    const interval = setInterval(() => {
      setRotY((y) => (y + speed * 0.1) % 360);
    }, 16);
    
    return () => clearInterval(interval);
  }, [autoRotate, speed, isDragging]);

  // Mouse drag to rotate cube manually
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    startRot.current = { x: rotX, y: rotY };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      
      // Calculate new rotations (vertical drag affects rotX, horizontal affects rotY)
      setRotX(startRot.current.x - dy * 0.5);
      setRotY((startRot.current.y + dx * 0.5) % 360);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Preset layouts
  const applyPresetColors = (preset: 'original' | 'neon' | 'greyscale') => {
    if (preset === 'original') {
      setColorLeft('#005ec4');
      setColorRight('#008ce3');
      setColorBottom('#000066');
      setColorTop('#ffffff');
      setColorFront('#005ec4');
      setColorBack('#000044');
    } else if (preset === 'neon') {
      setColorLeft('#ff00ff');
      setColorRight('#00ffff');
      setColorBottom('#000000');
      setColorTop('#39ff14');
      setColorFront('#ff007f');
      setColorBack('#ffdd00');
    } else if (preset === 'greyscale') {
      setColorLeft('#808080');
      setColorRight('#c0c0c0');
      setColorBottom('#303030');
      setColorTop('#ffffff');
      setColorFront('#808080');
      setColorBack('#404040');
    }
  };

  // Half dimensions for translation offset
  const half = size / 2;

  return (
    <div className="flex flex-col lg:flex-row h-full bg-[#c0c0c0] text-black min-h-0 select-none">
      {/* 3D Interactive Stage */}
      <div
        className="flex-1 flex flex-col items-center justify-center p-4 min-h-[300px] bg-neutral-900 border-r border-neutral-400 cursor-grab active:cursor-grabbing relative"
        onMouseDown={handleMouseDown}
      >
        {/* Helper instruction */}
        <div className="absolute top-2 left-2 text-neutral-400 font-mono text-[9px] flex items-center gap-1 bg-black/40 px-2 py-1 rounded-sm select-none">
          <Move size={10} />
          <span>Click & Drag anywhere to Rotate CUBE© manually</span>
        </div>

        {/* 3D Viewport container */}
        <div
          className="relative flex items-center justify-center"
          style={{
            perspective: '1000px',
            width: `${size * 2}px`,
            height: `${size * 2}px`,
          }}
        >
          {/* Rotating Cube Assembly */}
          <div
            className="relative transform-3d transition-transform duration-75"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Front Face */}
            <div
              className={`absolute border-4 border-black flex items-center justify-center font-bold text-xs ${
                wireframe ? 'bg-transparent border-dashed' : ''
              }`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: wireframe ? 'transparent' : colorFront,
                transform: `rotateY(0deg) translateZ(${half}px)`,
                backfaceVisibility: 'visible',
                backgroundImage: showGrid ? 'radial-gradient(black 10%, transparent 10%)' : 'none',
                backgroundSize: '16px 16px',
              }}
            >
              {!wireframe && <span className="text-white text-[10px] uppercase opacity-40 font-black">CUBE</span>}
            </div>

            {/* Back Face */}
            <div
              className={`absolute border-4 border-black flex items-center justify-center font-bold text-xs ${
                wireframe ? 'bg-transparent border-dashed' : ''
              }`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: wireframe ? 'transparent' : colorBack,
                transform: `rotateY(180deg) translateZ(${half}px)`,
                backfaceVisibility: 'visible',
              }}
            />

            {/* Left Face */}
            <div
              className={`absolute border-4 border-black flex items-center justify-center font-bold text-xs ${
                wireframe ? 'bg-transparent border-dashed' : ''
              }`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: wireframe ? 'transparent' : colorLeft,
                transform: `rotateY(-90deg) translateZ(${half}px)`,
                backfaceVisibility: 'visible',
              }}
            >
              {!wireframe && <span className="text-white text-[10px] uppercase opacity-30 font-black">CUBE</span>}
            </div>

            {/* Right Face */}
            <div
              className={`absolute border-4 border-black flex items-center justify-center font-bold text-xs ${
                wireframe ? 'bg-transparent border-dashed' : ''
              }`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: wireframe ? 'transparent' : colorRight,
                transform: `rotateY(90deg) translateZ(${half}px)`,
                backfaceVisibility: 'visible',
              }}
            >
              {!wireframe && <span className="text-white text-[10px] uppercase opacity-40 font-black">CUBE</span>}
            </div>

            {/* Top Face */}
            <div
              className={`absolute border-4 border-black flex items-center justify-center font-bold text-xs ${
                wireframe ? 'bg-transparent border-dashed' : ''
              }`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: wireframe ? 'transparent' : colorTop,
                transform: `rotateX(90deg) translateZ(${half}px)`,
                backfaceVisibility: 'visible',
              }}
            />

            {/* Bottom Face - Dark Navy */}
            <div
              className={`absolute border-4 border-black flex items-center justify-center font-bold text-xs ${
                wireframe ? 'bg-transparent border-dashed' : ''
              }`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: wireframe ? 'transparent' : colorBottom,
                transform: `rotateX(-90deg) translateZ(${half}px)`,
                backfaceVisibility: 'visible',
              }}
            >
              {!wireframe && <span className="text-white text-[10px] uppercase opacity-30 font-black">CUBE</span>}
            </div>
          </div>
        </div>

        {/* Real-time telemetry angles */}
        <div className="absolute bottom-2 right-2 font-mono text-[9px] text-neutral-400 bg-black/40 px-2 py-1 select-none">
          X-Rot: {Math.round(rotX)}° | Y-Rot: {Math.round(rotY)}° | Scale: {size}px
        </div>
      </div>

      {/* Control Configuration Panel */}
      <div className="w-full lg:w-[280px] shrink-0 p-3 flex flex-col gap-4 bg-[#c0c0c0] overflow-y-auto max-h-[350px] lg:max-h-full min-h-0 select-none">
        {/* Speed / Spin Settings */}
        <div className="win98-outset p-2.5">
          <div className="flex items-center gap-1.5 mb-2 font-black text-xs text-blue-900 border-b pb-1">
            <Sliders size={13} />
            <span className="uppercase">Dynamics Settings</span>
          </div>
          
          <div className="flex flex-col gap-2 text-xs">
            {/* Auto spin checkbox */}
            <label className="flex items-center gap-2 cursor-pointer font-bold">
              <input
                type="checkbox"
                checked={autoRotate}
                onChange={(e) => setAutoRotate(e.target.checked)}
                className="win98-inset bg-white cursor-pointer"
              />
              <span>Enable Auto Rotation</span>
            </label>

            {/* Speed slider */}
            <div className="flex flex-col gap-1 mt-1">
              <div className="flex justify-between font-bold text-[10px] text-neutral-600">
                <span>ROTATION SPEED:</span>
                <span>{speed}x</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                disabled={!autoRotate}
                className="w-full h-1 bg-neutral-400 accent-blue-900 cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Size slider */}
            <div className="flex flex-col gap-1 mt-1">
              <div className="flex justify-between font-bold text-[10px] text-neutral-600">
                <span>CUBE SIZE:</span>
                <span>{size}px</span>
              </div>
              <input
                type="range"
                min={80}
                max={180}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full h-1 bg-neutral-400 accent-blue-900 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Color Customizer */}
        <div className="win98-outset p-2.5">
          <div className="flex items-center gap-1.5 mb-2 font-black text-xs text-blue-900 border-b pb-1">
            <Palette size={13} />
            <span className="uppercase">Face Coloring</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-neutral-700">
            {/* Left face color */}
            <div className="flex flex-col gap-0.5">
              <span>Left Face:</span>
              <input
                type="color"
                value={colorLeft}
                onChange={(e) => setColorLeft(e.target.value)}
                className="w-full h-6 border cursor-pointer bg-[#c0c0c0]"
              />
            </div>

            {/* Right face color */}
            <div className="flex flex-col gap-0.5">
              <span>Right Face:</span>
              <input
                type="color"
                value={colorRight}
                onChange={(e) => setColorRight(e.target.value)}
                className="w-full h-6 border cursor-pointer bg-[#c0c0c0]"
              />
            </div>

            {/* Bottom face color */}
            <div className="flex flex-col gap-0.5">
              <span>Bottom Face:</span>
              <input
                type="color"
                value={colorBottom}
                onChange={(e) => setColorBottom(e.target.value)}
                className="w-full h-6 border cursor-pointer bg-[#c0c0c0]"
              />
            </div>

            {/* Top face color */}
            <div className="flex flex-col gap-0.5">
              <span>Top Face:</span>
              <input
                type="color"
                value={colorTop}
                onChange={(e) => setColorTop(e.target.value)}
                className="w-full h-6 border cursor-pointer bg-[#c0c0c0]"
              />
            </div>
          </div>

          {/* Quick theme presets */}
          <div className="mt-3">
            <span className="text-[9px] font-black uppercase text-neutral-500">Color Presets:</span>
            <div className="flex gap-1.5 mt-1">
              <button
                onClick={() => applyPresetColors('original')}
                className="win98-button text-[9px] font-bold px-1.5 py-0.5 flex-1"
              >
                CUBE Blue
              </button>
              <button
                onClick={() => applyPresetColors('neon')}
                className="win98-button text-[9px] font-bold px-1.5 py-0.5 flex-1"
              >
                Neon
              </button>
              <button
                onClick={() => applyPresetColors('greyscale')}
                className="win98-button text-[9px] font-bold px-1.5 py-0.5 flex-1"
              >
                Classic
              </button>
            </div>
          </div>
        </div>

        {/* View Options */}
        <div className="win98-outset p-2.5">
          <div className="flex items-center gap-1.5 mb-2 font-black text-xs text-blue-900 border-b pb-1">
            <Zap size={13} />
            <span className="uppercase">Shading & Matrix</span>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            {/* Show Grid */}
            <label className="flex items-center gap-2 cursor-pointer font-bold">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="win98-inset bg-white cursor-pointer"
              />
              <span>Grid Hatching Texture</span>
            </label>

            {/* Wireframe */}
            <label className="flex items-center gap-2 cursor-pointer font-bold">
              <input
                type="checkbox"
                checked={wireframe}
                onChange={(e) => setWireframe(e.target.checked)}
                className="win98-inset bg-white cursor-pointer"
              />
              <span>Wireframe Outline Only</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
