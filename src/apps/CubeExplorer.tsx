import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Home, Search, Globe, MessageSquare, Send, Palette, FileText, Bomb } from 'lucide-react';
import { CubeLogo } from '../components/CubeLogo';
import { GuestbookEntry } from '../types';

export const CubeExplorer: React.FC = () => {
  const [currentUrl, setCurrentUrl] = useState('http://www.cube-systems.corp');
  const [history, setHistory] = useState<string[]>(['http://www.cube-systems.corp']);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Guestbook comments state
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>([
    { name: 'RetroGamer95', comment: 'Wow, CUBE is absolutely blazing fast on my Pentium II! 3D graphics are incredible! Outstanding work.', date: 'June 12, 1998' },
    { name: 'SysAdmin_Dave', comment: 'Upgraded our corporate network to CUBE© systems. Zero blue-screens in 48 hours. Strongly recommended!', date: 'June 22, 1998' },
    { name: 'WebMaster98', comment: 'Best retro site on the World Wide Web! Lovin the blue-white layout and the 1998 style. A++!', date: 'June 26, 1998' },
  ]);

  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');

  // Search Engine state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ title: string; url: string; desc: string }>>([]);

  const navigateTo = (url: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(url);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentUrl(url);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setCurrentUrl(history[historyIndex - 1]);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setCurrentUrl(history[historyIndex + 1]);
    }
  };

  const handleGoHome = () => {
    navigateTo('http://www.cube-systems.corp');
  };

  // Search execution
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const queries = searchQuery.toLowerCase();
    const results = [];

    if (queries.includes('cube') || queries.includes('operating') || queries.includes('system') || queries.includes('98')) {
      results.push({
        title: 'CUBE© Corporation - The Future of 32-bit Computing',
        url: 'http://www.cube-systems.corp',
        desc: 'Official portal of CUBE©. Read release notes for the new desktop environment, explore 3D features, and upgrade today!',
      });
    }
    if (queries.includes('fan') || queries.includes('club') || queries.includes('geocities')) {
      results.push({
        title: 'CUBE OS Fan Club at GeoCities - Silicon Valley, Loop 3290',
        url: 'http://www.geocities.com/silicon_valley/cube_fanclub',
        desc: 'The best fan page for CUBE© OS! Download MIDI files, find registry hacks, view animated GIFs, and sign the guestbook.',
      });
    }
    if (queries.includes('game') || queries.includes('minesweeper') || queries.includes('paint')) {
      results.push({
        title: 'Retro Games Network 1998',
        url: 'http://www.geocities.com/silicon_valley/cube_fanclub',
        desc: 'Play ultimate 1998 games like CUBE-Sweeper and express your creative genius using CUBE Paint. Best resolution: 800x600.',
      });
    }

    // Default results if nothing matches
    if (results.length === 0) {
      results.push(
        {
          title: 'CUBE© Systems Corporate Site',
          url: 'http://www.cube-systems.corp',
          desc: 'The official home of CUBE© 32-bit technology. Product releases, downloads, and company information.',
        },
        {
          title: 'Unofficial CUBE Fanatic Portal',
          url: 'http://www.geocities.com/silicon_valley/cube_fanclub',
          desc: 'A Geocities dedicated corner featuring flashing headers, marquee tickers, and custom background patterns for CUBE enthusiasts.',
        }
      );
    }

    setSearchResults(results);
  };

  // Guestbook submit
  const submitGuestbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const entry: GuestbookEntry = {
      name: newName.trim(),
      comment: newComment.trim(),
      date: 'Today, 1998',
    };

    setGuestbook([entry, ...guestbook]);
    setNewName('');
    setNewComment('');
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* 1. Browser Toolbar (Buttons, URL Bar) */}
      <div className="p-1 border-b border-neutral-400 shrink-0 select-none">
        <div className="flex items-center justify-between gap-1 flex-wrap">
          <div className="flex items-center gap-1">
            {/* Back */}
            <button
              onClick={handleBack}
              disabled={historyIndex === 0}
              className="win98-button p-1 flex items-center justify-center disabled:opacity-40"
              title="Back"
            >
              <ArrowLeft size={14} />
            </button>

            {/* Forward */}
            <button
              onClick={handleForward}
              disabled={historyIndex === history.length - 1}
              className="win98-button p-1 flex items-center justify-center disabled:opacity-40"
              title="Forward"
            >
              <ArrowRight size={14} />
            </button>

            {/* Refresh */}
            <button
              onClick={() => {}}
              className="win98-button p-1 flex items-center justify-center"
              title="Refresh"
            >
              <RotateCw size={14} />
            </button>

            {/* Home */}
            <button
              onClick={handleGoHome}
              className="win98-button p-1 flex items-center justify-center"
              title="Home"
            >
              <Home size={14} />
            </button>
          </div>

          {/* Address Bar */}
          <div className="flex-1 flex items-center gap-1 min-w-[200px]">
            <span className="text-[11px] font-bold text-neutral-700 ml-1">Address:</span>
            <div className="flex-1 win98-inset bg-white px-2 py-0.5 flex items-center gap-1">
              <Globe size={11} className="text-blue-800" />
              <input
                type="text"
                value={currentUrl}
                readOnly
                className="w-full text-xs font-mono border-0 outline-hidden bg-white text-black"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Web View Canvas */}
      <div className="flex-1 overflow-y-auto bg-white border-t border-neutral-500 relative flex flex-col p-0 text-left select-text">
        {/* =========================================
            WEBSITE 1: CUBE© CORPORATE HOMEPAGE 
            ========================================= */}
        {currentUrl === 'http://www.cube-systems.corp' && (
          <div className="flex-1 flex flex-col font-sans bg-white text-black select-text">
            {/* Marquee Banner */}
            <div className="bg-[#000080] text-white py-1 px-4 text-xs font-bold font-mono overflow-hidden whitespace-nowrap shrink-0 border-b-2 border-black">
              <div className="inline-block animate-marquee">
                📢 CUBE© COMPATIBILITY UPDATE: Direct CD-ROM updates for CUBE© 98 systems are shipping worldwide! Order your physical media now for just $14.95! • • • PATENTED 3D GRAPHICS ACCELERATION • • • SIGN OUR GUESTBOOK BELOW!
              </div>
            </div>

            {/* Header branding */}
            <header className="bg-linear-to-b from-[#f0f4f8] to-[#d0e0f0] p-6 border-b-4 border-[#000080] flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <CubeLogo size={80} showText={true} textClassName="text-[#000080] font-black text-3xl" />
                <div className="h-12 w-[2px] bg-neutral-400 hidden md:block" />
                <div className="text-center md:text-left">
                  <div className="text-[10px] text-[#000080] font-bold tracking-widest uppercase">Official Corporate Portal</div>
                  <h1 className="text-xl font-extrabold text-neutral-800 leading-tight">CUBE© SYSTEMS, INC.</h1>
                  <p className="text-xs text-neutral-500 font-semibold font-mono">"Empowering the Future with 3D Virtuality Since 1998"</p>
                </div>
              </div>

              {/* Hit Counter */}
              <div className="flex flex-col items-center shrink-0">
                <span className="text-[9px] font-black text-neutral-500 uppercase leading-none mb-1">Total Hits Since 1998</span>
                <div className="flex gap-0.5 bg-black p-1 border-2 border-neutral-400 shadow-inner">
                  {['0', '5', '8', '3', '4', '1', '7'].map((num, i) => (
                    <span
                      key={i}
                      className="bg-[#202020] text-lime-400 font-mono text-sm px-1.5 font-bold border border-[#404040] rounded-xs"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
            </header>

            {/* Quick Links Menu */}
            <nav className="bg-blue-900 px-4 py-2 flex items-center justify-center gap-6 flex-wrap border-b border-black text-white text-xs font-bold">
              <button onClick={() => navigateTo('http://www.cube-systems.corp')} className="hover:underline cursor-pointer">Corporate Home</button>
              <span className="text-blue-400">|</span>
              <button onClick={() => navigateTo('http://www.altavista98.com')} className="hover:underline cursor-pointer">AltaVista Search</button>
              <span className="text-blue-400">|</span>
              <button onClick={() => navigateTo('http://www.geocities.com/silicon_valley/cube_fanclub')} className="hover:underline cursor-pointer">GeoCities Fanclub</button>
              <span className="text-blue-400">|</span>
              <a href="#guestbook" className="hover:underline">Guestbook</a>
            </nav>

            {/* Hero / Main Info */}
            <main className="max-w-4xl mx-auto p-6 flex flex-col gap-8 flex-1">
              {/* Product Spotlight Hero */}
              <section className="border-3 border-[#000080] p-5 bg-blue-50/50 rounded-xs flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-1 text-center md:text-left">
                  <span className="bg-blue-800 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-sm tracking-widest">
                    NEW RELEASE
                  </span>
                  <h2 className="text-2xl font-black text-blue-950 mt-2">CUBE© OS 98 Second Edition</h2>
                  <p className="text-sm text-neutral-700 mt-2 leading-relaxed font-sans">
                    Discover a digital experience optimized for absolute performance, high-fidelity productivity, and gorgeous 1998 computing. Built from the ground up for personal workstations and corporate networks.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 justify-center md:justify-start">
                    <span className="text-xs font-bold text-[#000080] bg-white border border-blue-900 py-1 px-3 win98-outset">
                      Includes 3D Studio Customizer
                    </span>
                    <span className="text-xs font-bold text-white bg-blue-800 py-1 px-3 win98-outset">
                      Retail Box: $89.95 Only
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-white win98-outset shrink-0 border border-neutral-400">
                  <CubeLogo size={110} showText={true} textClassName="text-blue-900 font-extrabold text-xl mt-1" />
                </div>
              </section>

              {/* Three Grid Highlights */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Paint Highlight */}
                <div className="border border-neutral-300 win98-outset p-4 flex flex-col gap-2">
                  <div className="p-2 bg-pink-100 rounded-sm self-start text-pink-700">
                    <Palette size={20} />
                  </div>
                  <h3 className="font-extrabold text-sm text-neutral-800 uppercase">CUBE© Paint Suite</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Unleash your creativity using the fully integrated 16-color paint tool. Ideal for crafting digital logos and sprites.
                  </p>
                </div>

                {/* Write Highlight */}
                <div className="border border-neutral-300 win98-outset p-4 flex flex-col gap-2">
                  <div className="p-2 bg-blue-100 rounded-sm self-start text-blue-700">
                    <FileText size={20} />
                  </div>
                  <h3 className="font-extrabold text-sm text-neutral-800 uppercase">CUBE© Write</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Author memos, records, and press releases with 32-bit text rendering. Rich, customizable fonts included natively.
                  </p>
                </div>

                {/* Sweeper Highlight */}
                <div className="border border-neutral-300 win98-outset p-4 flex flex-col gap-2">
                  <div className="p-2 bg-neutral-200 rounded-sm self-start text-neutral-900">
                    <Bomb size={20} />
                  </div>
                  <h3 className="font-extrabold text-sm text-neutral-800 uppercase">Secure Sweeper</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Protect workspace productivity with our premium, fully-customizable mine sweeper logic. Fun for the whole department!
                  </p>
                </div>
              </section>

              {/* Construction Alert banner */}
              <div className="border-2 border-amber-500 bg-amber-50 p-4 flex items-center gap-4">
                <div className="text-2xl shrink-0">🚧</div>
                <div>
                  <div className="text-xs font-bold text-amber-900 uppercase">Under Construction Alert!</div>
                  <div className="text-[11px] text-amber-800 leading-relaxed mt-0.5">
                    Our dynamic download portal is currently undergoing scheduled maintenance. Direct dial-up FTP servers are available at +1-800-555-CUBE for immediate CD-ROM requests.
                  </div>
                </div>
              </div>

              {/* GUESTBOOK SECTION */}
              <section id="guestbook" className="border-t-2 border-neutral-300 pt-6 mt-4">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="text-[#000080]" size={20} />
                  <h3 className="font-black text-lg text-blue-950 uppercase">Sign Our Corporate Guestbook</h3>
                </div>

                {/* Comment Box form */}
                <form onSubmit={submitGuestbook} className="win98-outset p-4 bg-neutral-200 border border-neutral-300 rounded-xs mb-6 max-w-lg">
                  <div className="flex flex-col gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">Your Alias/Handle:</label>
                      <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="e.g. NetExplorer98"
                        required
                        className="w-full win98-inset bg-white px-2 py-1 text-xs outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">Your Comment:</label>
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Tell us what you think of CUBE©!"
                        required
                        rows={3}
                        className="w-full win98-inset bg-white p-2 text-xs outline-hidden resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="win98-button self-start px-4 py-1.5 text-xs font-bold flex items-center gap-1.5"
                    >
                      <Send size={11} />
                      <span>Post Comment</span>
                    </button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="flex flex-col gap-3">
                  {guestbook.map((entry, index) => (
                    <div key={index} className="p-3 bg-neutral-50 border border-neutral-200 rounded-sm flex flex-col gap-1 shadow-xs">
                      <div className="flex items-center justify-between text-[11px] font-bold text-blue-900 border-b border-neutral-100 pb-1.5">
                        <span className="font-extrabold">{entry.name}</span>
                        <span className="text-neutral-500 font-mono">{entry.date}</span>
                      </div>
                      <p className="text-xs text-neutral-700 mt-1 leading-relaxed italic">
                        "{entry.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </main>

            {/* Retro web Footer */}
            <footer className="mt-auto bg-neutral-900 text-neutral-400 p-6 text-center text-[11px] font-mono border-t-4 border-[#000080]">
              <div>© 1998 CUBE Systems Corporation. All rights reserved.</div>
              <div className="mt-1 text-neutral-600">Best viewed in Netscape Navigator or Internet Explorer 4.0 @ 800x600 resolution.</div>
              <div className="mt-2 flex items-center justify-center gap-4 text-xs text-neutral-500">
                <span className="hover:underline cursor-pointer" onClick={handleGoHome}>About</span>
                <span>•</span>
                <span className="hover:underline cursor-pointer" onClick={() => navigateTo('http://www.geocities.com/silicon_valley/cube_fanclub')}>GeoCities Fan Club</span>
              </div>
            </footer>
          </div>
        )}

        {/* =========================================
            WEBSITE 2: ALTAVISTA 1998 SEARCH ENGINE 
            ========================================= */}
        {currentUrl === 'http://www.altavista98.com' && (
          <div className="flex-1 flex flex-col font-sans bg-white text-black p-6 select-text">
            {/* Altavista classic yellow/blue header */}
            <div className="flex flex-col items-center gap-4 text-center border-b pb-6">
              <div className="flex items-center gap-2">
                <div className="text-3xl font-black tracking-tighter text-blue-900">
                  AltaVista<span className="text-amber-500 text-lg font-bold">™</span>
                </div>
                <span className="bg-[#000080] text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                  1998
                </span>
              </div>
              <p className="text-xs text-neutral-500 -mt-2">The Ultimate Web Search Directory & Index</p>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="w-full max-w-md flex gap-1 mt-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search the retro world wide web (e.g., cube, fan, game)..."
                  className="flex-1 win98-inset bg-white px-3 py-1.5 text-xs outline-hidden"
                />
                <button
                  type="submit"
                  className="win98-button px-4 py-1.5 text-xs font-bold flex items-center gap-1.5 bg-neutral-200"
                >
                  <Search size={12} />
                  <span>Search</span>
                </button>
              </form>
            </div>

            {/* Results Grid */}
            <div className="mt-6 flex-1 max-w-2xl mx-auto w-full">
              <div className="text-xs text-neutral-500 font-bold mb-4">
                {searchResults.length > 0
                  ? `Found ${searchResults.length} matches for "${searchQuery}"`
                  : 'Altavista Directory Quick Links:'}
              </div>

              {searchResults.length > 0 ? (
                <div className="flex flex-col gap-5">
                  {searchResults.map((res, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <button
                        onClick={() => navigateTo(res.url)}
                        className="text-blue-800 font-extrabold text-sm text-left hover:underline cursor-pointer"
                      >
                        {res.title}
                      </button>
                      <span className="text-emerald-700 text-[10px] font-mono font-semibold">{res.url}</span>
                      <p className="text-xs text-neutral-600 leading-relaxed">{res.desc}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold">
                  <div className="p-4 bg-blue-50/50 border border-neutral-200">
                    <h4 className="text-blue-900 uppercase">Computers & Software</h4>
                    <ul className="list-disc pl-4 mt-2 font-normal text-neutral-600 flex flex-col gap-1.5">
                      <li>
                        <button onClick={() => navigateTo('http://www.cube-systems.corp')} className="text-blue-700 hover:underline">
                          CUBE© Systems Corporate Page
                        </button>
                      </li>
                      <li>Silicon Valley hardware news</li>
                      <li>3D Rendering virtual reality boards</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-blue-50/50 border border-neutral-200">
                    <h4 className="text-blue-900 uppercase">Entertainment & Clubs</h4>
                    <ul className="list-disc pl-4 mt-2 font-normal text-neutral-600 flex flex-col gap-1.5">
                      <li>
                        <button onClick={() => navigateTo('http://www.geocities.com/silicon_valley/cube_fanclub')} className="text-blue-700 hover:underline">
                          GeoCities Unofficial CUBE Fanclub
                        </button>
                      </li>
                      <li>Underground MIDI music repositories</li>
                      <li>Minesweeper advanced speed-run strategies</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================
            WEBSITE 3: GEOCITIES CUBE FANCLUB PAGE 
            ========================================= */}
        {currentUrl === 'http://www.geocities.com/silicon_valley/cube_fanclub' && (
          <div className="flex-1 flex flex-col font-sans bg-black text-white p-6 select-text">
            {/* Retro tiled space theme styling */}
            <div className="text-center mb-8 border-b border-neutral-800 pb-6 relative overflow-hidden bg-[radial-gradient(#202020_10%,_transparent_10%)] bg-[size:10px_10px]">
              {/* Construction stripes banner */}
              <div className="bg-yellow-400 text-black font-black text-[10px] py-1 tracking-widest uppercase mb-4">
                🚧 WARNING: THIS IS A 100% COOL CUBE FAN SITE! ENJOY INDEED! 🚧
              </div>

              <div className="text-3xl font-black tracking-widest text-[#00ff00] uppercase animate-pulse">
                ★ Welcome to the CUBE OS Fan-Zone ★
              </div>
              <div className="text-xs text-[#00ffff] font-mono mt-1 font-bold">
                "Est. October 1997 • Optimized for Netscape 3.0"
              </div>

              {/* Funny 90s animated-like elements */}
              <div className="flex items-center justify-center gap-6 mt-4">
                <span className="text-xl">🌌</span>
                <CubeLogo size={60} />
                <span className="text-xl">🌌</span>
              </div>
            </div>

            <div className="max-w-2xl mx-auto flex flex-col gap-6 text-sm">
              <section className="bg-neutral-900 border-2 border-dashed border-[#00ff00] p-4 text-left">
                <h4 className="text-[#00ffff] font-black uppercase text-xs mb-2">Why CUBE© is the Best OS Ever!</h4>
                <p className="text-xs text-neutral-300 leading-relaxed font-mono">
                  Hey guys! I created this fan portal because I've been running CUBE© OS for a week and it completely changed my digital life. The 3D spinning isometric cube logo makes standard flat operating system look like they're from 1985!
                </p>
                <div className="mt-3 text-xs text-[#00ff00]">
                  My Rig Specs: Pentium II @ 266MHz, 32MB Ram, 4MB Matrox Millennium Video Card! Blazing speed!
                </div>
              </section>

              {/* MIDI File list download section */}
              <section className="p-4 bg-zinc-900 border border-neutral-700">
                <h4 className="text-yellow-400 font-extrabold uppercase text-xs mb-3">🎵 Cool 1998 MIDI Songs:</h4>
                <ul className="list-disc pl-5 text-xs text-neutral-400 flex flex-col gap-2">
                  <li>
                    <span className="text-[#00ffff] hover:underline cursor-pointer font-bold">cube_system_fanfare.mid</span> (24KB) - Epic retro chime sound!
                  </li>
                  <li>
                    <span className="text-[#00ffff] hover:underline cursor-pointer font-bold">techno_anthem_98.mid</span> (48KB) - Cyber rave track for late-night hacking sessions!
                  </li>
                  <li>
                    <span className="text-[#00ffff] hover:underline cursor-pointer font-bold">serene_ambient_nature.mid</span> (18KB) - Classic corporate hold music.
                  </li>
                </ul>
              </section>

              {/* Fan guestbook sign prompt */}
              <div className="text-center p-4 bg-neutral-900 border border-[#ff00ff]">
                <div className="text-xs text-[#ff00ff] font-black uppercase">Support the Webmaster!</div>
                <p className="text-xs text-neutral-400 mt-1">
                  Please visit the{' '}
                  <button onClick={handleGoHome} className="text-[#00ffff] hover:underline font-bold cursor-pointer">
                    CUBE© Corporate Site
                  </button>{' '}
                  and write a comment in their guestbook mentioning that WebMaster98 sent you!
                </p>
              </div>

              {/* Web ring */}
              <div className="border border-neutral-800 p-3 mt-4 text-center">
                <div className="text-[10px] text-neutral-500 uppercase font-bold mb-1">CUBE Web-Ring Portal</div>
                <div className="flex items-center justify-center gap-4 text-xs font-bold text-neutral-300">
                  <span className="text-[#00ff00] hover:underline cursor-pointer">← Previous Site</span>
                  <span>[ Member Index ]</span>
                  <span className="text-[#00ff00] hover:underline cursor-pointer">Next Site →</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
