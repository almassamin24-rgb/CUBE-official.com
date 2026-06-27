import React, { useState } from 'react';
import { FileText, Save, Trash2, HelpCircle, FilePlus, Sparkles } from 'lucide-react';

export const CubeWrite: React.FC = () => {
  const [text, setText] = useState(
    `CUBE© SYSTEMS - CORPORATE PRODUCT SHEET\n` +
    `========================================\n` +
    `Released: August 14, 1998\n` +
    `Version: 4.10.1998 SE (Second Edition)\n\n` +
    `Thank you for upgrading to CUBE© desktop workspace, the world's premier 32-bit business virtualization network environment.\n\n` +
    `PRODUCT FEATURES OVERVIEW:\n` +
    `-------------------------\n` +
    `1. INTEGRATED 3D ISOMETRIC CUBE TECHNOLOGY: Our patented 3D vector graphics provide unprecedented corporate branding immersion.\n` +
    `2. THE CUBE Paint UTILITY: Generate high-fidelity 16-color raster assets on-the-fly.\n` +
    `3. SECURE SWEEPER: Maintain workforce focus with industry-standard safety mine sweepers.\n` +
    `4. NEXT-GENERATION NET EXPLORER: Surf retro hypermedia directly from your virtualized console.\n\n` +
    `SYSTEM SPECS REQUIRED:\n` +
    `---------------------\n` +
    `* Intel Pentium II Processor @ 300MHz\n` +
    `* 64 Megabytes of Synchronous DRAM\n` +
    `* 10 Gigabyte ATA Hard Disk Drive\n` +
    `* 16-bit Sound Blaster Pro Audio Card\n\n` +
    `----------------------------------------\n` +
    `© 1998 CUBE Corporation. All Rights Reserved. CUBE is a registered trademark of CUBE Systems, Inc.`
  );

  const [fontFamily, setFontFamily] = useState<'sans' | 'mono' | 'pixel'>('sans');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('sm');
  const [isBold, setIsBold] = useState(false);

  const clearText = () => {
    setText('');
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cube_document.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleNewDoc = () => {
    setText('Untitled Document\n-----------------\nCreated on June 27, 1998.\n\nStart typing here...');
  };

  // Get font class
  const getFontClass = () => {
    let classes = '';
    if (fontFamily === 'sans') classes += 'font-sans ';
    else if (fontFamily === 'mono') classes += 'font-retro-mono ';
    else if (fontFamily === 'pixel') classes += 'font-pixel text-xl tracking-widest ';

    if (fontSize === 'sm') classes += 'text-xs ';
    else if (fontSize === 'base') classes += 'text-sm ';
    else if (fontSize === 'lg') classes += 'text-base ';

    if (isBold) classes += 'font-bold ';

    return classes;
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] p-1.5 text-black">
      {/* Top action toolbar */}
      <div className="flex items-center justify-between p-1 border-b border-neutral-400 gap-2 mb-2 shrink-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          {/* New file */}
          <button
            onClick={handleNewDoc}
            className="win98-button p-1 flex items-center gap-1 text-[11px] font-bold"
            title="New Document"
          >
            <FilePlus size={12} className="text-emerald-700" />
            <span>New</span>
          </button>

          {/* Download file */}
          <button
            onClick={handleDownload}
            className="win98-button p-1 flex items-center gap-1 text-[11px] font-bold"
            title="Download text file"
          >
            <Save size={12} className="text-blue-800" />
            <span>Save</span>
          </button>

          {/* Clear text */}
          <button
            onClick={clearText}
            className="win98-button p-1 flex items-center gap-1 text-[11px] font-bold"
            title="Clear text"
          >
            <Trash2 size={12} className="text-red-700" />
            <span>Clear</span>
          </button>

          {/* Divider */}
          <div className="w-[1px] h-5 bg-neutral-400 mx-1" />

          {/* Font Picker */}
          <span className="text-[10px] font-bold text-neutral-700">Font:</span>
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value as any)}
            className="win98-inset bg-white text-xs px-1 py-0.5 outline-hidden"
          >
            <option value="sans">MS Sans Serif</option>
            <option value="mono">Courier Prime</option>
            <option value="pixel">Classic Terminal</option>
          </select>

          {/* Size Picker */}
          <span className="text-[10px] font-bold text-neutral-700 ml-1">Size:</span>
          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value as any)}
            className="win98-inset bg-white text-xs px-1 py-0.5 outline-hidden"
          >
            <option value="sm">Small (10pt)</option>
            <option value="base">Normal (12pt)</option>
            <option value="lg">Large (14pt)</option>
          </select>

          {/* Bold style */}
          <button
            onClick={() => setIsBold(!isBold)}
            className={`w-6 h-5 flex items-center justify-center font-bold text-xs ${
              isBold ? 'win98-inset bg-neutral-300' : 'win98-button'
            }`}
            title="Bold style"
          >
            B
          </button>
        </div>
      </div>

      {/* Editor Content Box */}
      <div className="flex-1 win98-inset bg-white p-1 relative min-h-0 flex flex-col">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={`flex-1 w-full h-full border-0 outline-hidden resize-none bg-white p-2 select-text ${getFontClass()}`}
          placeholder="Start typing your classic document here..."
          spellCheck={false}
        />
      </div>

      {/* Document status footer */}
      <div className="mt-1.5 win98-inset bg-neutral-200 py-0.5 px-2 flex justify-between items-center text-[10px] font-bold text-neutral-700 shrink-0">
        <div className="flex items-center gap-1.5">
          <FileText size={11} className="text-blue-900" />
          <span>CUBE Write Pro 1998</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Words: {text.trim() === '' ? 0 : text.trim().split(/\s+/).length}</span>
          <span>Chars: {text.length}</span>
          <span className="text-neutral-500 font-mono">Lines: {text.split('\n').length}</span>
        </div>
      </div>
    </div>
  );
};
