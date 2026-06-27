import React, { useState, useEffect, useRef } from 'react';
import { 
  Download, 
  ExternalLink, 
  Globe, 
  Monitor, 
  Cpu, 
  Layers, 
  HardDrive, 
  Terminal, 
  User, 
  Calendar, 
  MessageSquareCode, 
  Check, 
  Settings, 
  AlertCircle, 
  ThumbsUp, 
  Compass, 
  Box,
  CornerDownRight,
  ShieldCheck,
  RefreshCw,
  Search,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import { CubeLogo } from './components/CubeLogo';
import { GuestbookEntry } from './types';

export default function App() {
  // 1998 website state
  const [activeTab, setActiveTab] = useState<'home' | 'products' | 'downloads' | 'guestbook' | 'specification'>('home');
  const [hitCount, setHitCount] = useState<number>(4183921);
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>([
    {
      name: 'NetSurfer98',
      comment: 'CUBE Browser loaded in 0.4 seconds flat over my dialup connection! Best 32-bit compilation on the web. A+++',
      date: '1998-10-14 14:32'
    },
    {
      name: 'WebWarlock',
      comment: 'Amazing classic blue-white styling. The CUBE Engine physics calculations run flawlessly. Downloading the bundle tags now.',
      date: '1998-11-02 09:15'
    },
    {
      name: 'CubeDeveloper_Alpha',
      comment: 'Official build compiled cleanly! Make sure to checkout our GitHub tags for raw source structures & engine compilers.',
      date: '1998-12-19 23:54'
    }
  ]);
  
  // Form state
  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');

  // Live 3D Cube physics rotation state (CUBE Engine Demo)
  const [cubeRotation, setCubeRotation] = useState({ x: 35, y: 45 });
  const [isRotating, setIsRotating] = useState(true);
  const cubeTimerRef = useRef<number | null>(null);

  // Simulated Download state
  const [downloadingFile, setDownloadingFile] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState('56.6 Kbps');
  const [bytesReceived, setBytesReceived] = useState('0 KB');
  const [totalBytes, setTotalBytes] = useState('1,250 KB');
  const [showDownloadDialog, setShowDownloadDialog] = useState(false);

  // Simulated browser search state (CUBE Browser Live Preview)
  const [browserUrl, setBrowserUrl] = useState('http://www.cube-corp.com/welcome');
  const [searchQuery, setSearchQuery] = useState('');
  const [browserContent, setBrowserContent] = useState<string>('welcome');

  // Trigger body styling when mounted to ensure page scrolling is allowed
  useEffect(() => {
    document.body.style.overflow = 'auto';
    document.body.style.userSelect = 'text';
    
    // Simulate web hit counter ticking up slowly
    const interval = setInterval(() => {
      setHitCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);

    // Load custom guestbook if any
    const saved = localStorage.getItem('cube_guestbook');
    if (saved) {
      try {
        setGuestbook(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Cube engine rotation ticking
  useEffect(() => {
    if (isRotating) {
      const tick = () => {
        setCubeRotation(prev => ({
          x: (prev.x + 0.8) % 360,
          y: (prev.y + 1.2) % 360
        }));
        cubeTimerRef.current = requestAnimationFrame(tick);
      };
      cubeTimerRef.current = requestAnimationFrame(tick);
    } else {
      if (cubeTimerRef.current) {
        cancelAnimationFrame(cubeTimerRef.current);
      }
    }
    return () => {
      if (cubeTimerRef.current) {
        cancelAnimationFrame(cubeTimerRef.current);
      }
    };
  }, [isRotating]);

  // Handle Simulated Download sequence
  const startSimulatedDownload = (fileName: string, fileSizeKB: number) => {
    setDownloadingFile(fileName);
    setDownloadProgress(0);
    setBytesReceived('0 KB');
    setTotalBytes(`${fileSizeKB.toLocaleString()} KB`);
    setShowDownloadDialog(true);
    
    // Select a random dial-up speed
    const speeds = ['33.6 Kbps', '56.6 Kbps', '128 Kbps ISDN', 'T1 Pipeline (Fast!)'];
    const selectedSpeed = speeds[Math.floor(Math.random() * speeds.length)];
    setDownloadSpeed(selectedSpeed);

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 4;
      if (current >= 100) {
        current = 100;
        setDownloadProgress(100);
        setBytesReceived(`${fileSizeKB.toLocaleString()} KB`);
        clearInterval(interval);
      } else {
        setDownloadProgress(current);
        const recv = Math.floor((current / 100) * fileSizeKB);
        setBytesReceived(`${recv.toLocaleString()} KB`);
      }
    }, 150);
  };

  // Submit comment
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const newEntry: GuestbookEntry = {
      name: newName,
      comment: newComment,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    const updated = [newEntry, ...guestbook];
    setGuestbook(updated);
    localStorage.setItem('cube_guestbook', JSON.stringify(updated));
    setNewName('');
    setNewComment('');
  };

  const formattedHits = String(hitCount).padStart(9, '0');

  // Mini CUBE Browser custom site renderer
  const renderMiniBrowserPage = () => {
    switch (browserContent) {
      case 'welcome':
        return (
          <div className="p-4 bg-white text-black font-sans leading-relaxed">
            <div className="border-b-2 border-dashed border-blue-900 pb-2 mb-3">
              <h1 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-blue-600 animate-spin" /> CUBE hypermedia Home Portal
              </h1>
              <p className="text-xs text-gray-500">Established June 1998 • Dedicated to 32-bit rendering speed</p>
            </div>
            
            <p className="text-sm mb-3">
              Welcome to the internet live test sandbox rendered inside the official <strong>CUBE© Browser v2.2</strong> viewport! 
              Our HTML parsing module bypasses traditional layout bottlenecks to display information instantly.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-800 p-2 text-xs mb-3">
              <strong>Tip of the Day:</strong> Hit F5 to refresh page assets, or select a remote link below to experience hypermedia streaming protocols.
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button 
                onClick={() => { setBrowserUrl('http://www.cube-systems.com/engine-spec'); setBrowserContent('engine-spec'); }} 
                className="text-left text-blue-800 underline hover:text-blue-600 cursor-pointer"
              >
                ➔ CUBE Engine Core Spec Sheet
              </button>
              <button 
                onClick={() => { setBrowserUrl('http://altavista.org/search?q=retro+cube'); setBrowserContent('search-results'); }} 
                className="text-left text-blue-800 underline hover:text-blue-600 cursor-pointer"
              >
                ➔ AltaVista search for "CUBE"
              </button>
            </div>
          </div>
        );
      case 'engine-spec':
        return (
          <div className="p-4 bg-white text-black font-mono text-xs">
            <h2 className="text-sm font-bold text-blue-900 border-b pb-1 mb-2">CUBE_ENGINE_CORE_V3.DLL</h2>
            <p className="mb-2 text-green-700">/* Native Matrix Processing System */</p>
            <div className="bg-gray-100 p-2 rounded border border-gray-300 space-y-1 text-[10px]">
              <div>#define AP_CLOCK_SPEED 133000000</div>
              <div>#define MATRIX_DOUBLE_PRECISION TRUE</div>
              <div>#define CACHE_INSTRUCTION_PIPELINE L1_8KB</div>
              <div>#define GRAPHIC_SINE_MATRIX_LOOKUP_TABLES 4096</div>
            </div>
            <p className="mt-2 text-gray-600">The compiler compiles directly to raw machine instructions, ensuring perfect frame rates on standard VGA hardware accelerators.</p>
            <button 
              onClick={() => { setBrowserUrl('http://www.cube-corp.com/welcome'); setBrowserContent('welcome'); }} 
              className="mt-3 text-blue-800 underline block cursor-pointer"
            >
              « Return to Portal
            </button>
          </div>
        );
      case 'search-results':
        return (
          <div className="p-4 bg-white text-black font-sans text-xs">
            <div className="flex items-center gap-2 mb-3 border-b pb-2">
              <Search className="w-4 h-4 text-orange-500" />
              <strong className="text-sm text-orange-600">AltaVista Search results for "CUBE"</strong>
            </div>
            <div className="space-y-3">
              <div>
                <a href="#github-tags" onClick={() => setActiveTab('downloads')} className="text-blue-800 font-bold underline block">
                  CUBE Software Official Releases & Download Site
                </a>
                <span className="text-green-700 block text-[10px]">http://www.cube-systems.com/downloads</span>
                <span className="text-gray-600 block">The ultimate repository for CUBE Browser, CUBE Engine tags, and full release packs.</span>
              </div>
              <div>
                <span className="text-blue-800 font-bold underline block">
                  CUBE 3D Matrix Physics - Tech-Paper
                </span>
                <span className="text-green-700 block text-[10px]">http://www.retro-academics.edu/cube-physics</span>
                <span className="text-gray-600 block">Low-latency calculation algorithm of 3D polygonal projections on custom raster display boards.</span>
              </div>
            </div>
            <button 
              onClick={() => { setBrowserUrl('http://www.cube-corp.com/welcome'); setBrowserContent('welcome'); }} 
              className="mt-4 text-blue-800 underline block cursor-pointer"
            >
              « Back to Welcome Page
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#3a6ea5] desktop-grid pb-12 flex flex-col items-center">
      
      {/* CLASSIC HORIZONTAL MARQUEE ALERT TICKER */}
      <div className="w-full bg-[#000080] text-white py-1 px-4 text-xs font-bold font-mono overflow-hidden whitespace-nowrap border-b-2 border-black flex items-center select-none shadow-md">
        <span className="bg-red-600 text-white px-1.5 py-0.5 text-[10px] uppercase font-black tracking-wider rounded mr-3 animate-pulse">ALERT</span>
        <marquee className="w-full text-white text-xs">
          ★★★ OFFICIAL CUBE© RELEASE PORTAL • NO EMULATORS • ALL DOWNLOAD BUTTONS REDIRECT SECURELY TO THE GITHUB TAG REPOSITORY: https://github.com/almassamin24-rgb/CUBE/tags ★★★ DOWNLOAD THE LATEST STABLE BUILD FOR CUBE BROWSER, CUBE ENGINE CORE, AND PAINT SUITE PACKAGES ★★★
        </marquee>
      </div>

      {/* MAIN CONTAINER WINDOW (Classic 3D Outset Box) */}
      <div className="w-full max-w-5xl mt-6 px-4 md:px-6">
        <div className="win98-outset-deep rounded shadow-2xl overflow-hidden flex flex-col">
          
          {/* WINDOW TITLE BAR */}
          <div className="bg-gradient-to-r from-[#000080] to-[#0080ff] text-white py-1.5 px-3 flex items-center justify-between font-bold text-sm md:text-base border-b border-white">
            <div className="flex items-center gap-2">
              <CubeLogo size={24} />
              <span className="tracking-wide">CUBE© Systems Release & Product Portal [1998]</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="win98-button w-5 h-5 flex items-center justify-center font-bold text-black text-xs pb-0.5">_</button>
              <button className="win98-button w-5 h-5 flex items-center justify-center font-bold text-black text-xs">□</button>
              <button className="win98-button w-5 h-5 flex items-center justify-center font-bold text-black text-xs bg-red-200">X</button>
            </div>
          </div>

          {/* MENUBAR MOCKUP */}
          <div className="bg-[#c0c0c0] px-2 py-1 flex flex-wrap gap-4 text-xs border-b border-[#808080] text-black font-sans">
            <span className="cursor-pointer hover:underline"><u>F</u>ile</span>
            <span className="cursor-pointer hover:underline"><u>E</u>dit</span>
            <span className="cursor-pointer hover:underline"><u>V</u>iew</span>
            <span className="cursor-pointer hover:underline"><u>G</u>o</span>
            <span className="cursor-pointer hover:underline"><u>H</u>elp</span>
            <div className="ml-auto text-[#000080] font-bold text-[10px] tracking-widest flex items-center gap-1 bg-[#d8d8d8] px-2 py-0.5 rounded border border-[#a0a0a0]">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span> SECURE DIAL-UP NODE
            </div>
          </div>

          {/* MAIN WEB PORTAL CONTENT AREA */}
          <div className="bg-[#dfdfdf] p-4 md:p-6 flex flex-col gap-6">
            
            {/* BRAND HERO BILLBOARD */}
            <div className="win98-outset bg-gradient-to-br from-[#004080] to-[#000050] text-white p-6 rounded relative overflow-hidden">
              <div className="absolute right-4 -bottom-6 opacity-15 pointer-events-none">
                <CubeLogo size={220} />
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                <div className="bg-white p-4 rounded-xl shadow-lg border-2 border-black">
                  <CubeLogo size={80} showText textClassName="text-blue-900 text-lg mt-1 font-black" />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-extrabold tracking-tight font-sans drop-shadow-md">
                    CUBE© Systems Corporation
                  </h1>
                  <p className="text-sm font-mono text-blue-200 mt-1 uppercase tracking-widest">
                    Tomorrow's High-Octane 32-Bit Workspace Suite
                  </p>
                  <p className="text-xs text-gray-200 mt-3 max-w-xl font-sans leading-relaxed">
                    Welcome to the official download portal. Here, we compile and bundle elite components of the <strong>CUBE Suite</strong>—including the hypermedia-optimized <strong>CUBE Browser</strong> and the hyper-mathematical <strong>CUBE Graphics Engine</strong>. No simulators, no emulators. Only raw binary releases ready for your workstation.
                  </p>
                  
                  {/* CENTRAL BUNDLE TAG DOWNLOAD CALL-TO-ACTION */}
                  <div className="mt-5 flex flex-wrap gap-3 justify-center md:justify-start">
                    <a 
                      href="https://github.com/almassamin24-rgb/CUBE/tags" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="win98-button bg-[#ffcc00] text-black font-bold px-5 py-2 flex items-center gap-2 hover:bg-[#ffe066] border-2 border-[#ff9900] rounded text-xs tracking-wide"
                    >
                      <Download className="w-4 h-4 text-black animate-bounce" />
                      DOWNLOAD COMPLETE RELEASE PACK (GITHUB TAGS)
                    </a>
                    
                    <button 
                      onClick={() => setActiveTab('downloads')}
                      className="win98-button bg-white text-blue-900 font-bold px-4 py-2 text-xs rounded"
                    >
                      Browse Individual Packages
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* CLASSIC 1998 SITE TABBED NAVIGATION */}
            <div className="flex flex-wrap gap-1 border-b-2 border-[#808080] pb-0.5">
              {[
                { id: 'home', label: '🏠 Corporate Home' },
                { id: 'products', label: '📦 Product Portfolio' },
                { id: 'downloads', label: '💾 Download Center' },
                { id: 'specification', label: '⚙️ Hardware Specs' },
                { id: 'guestbook', label: '📖 Guestbook Registry' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-1.5 font-bold text-xs rounded-t cursor-pointer border-t border-x ${
                    activeTab === tab.id
                      ? 'bg-[#c0c0c0] border-t-2 border-x-2 border-[#ffffff] border-b-[#c0c0c0] -mb-[2px] z-20 text-[#000080]'
                      : 'bg-[#b8b8b8] border-t border-x border-[#808080] border-b-0 text-gray-700 hover:bg-[#c0c0c0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB CONTAINER VIEW */}
            <div className="win98-outset bg-[#c0c0c0] p-4 min-h-[400px]">
              
              {/* TAB 1: CORPORATE HOME */}
              {activeTab === 'home' && (
                <div className="space-y-6">
                  {/* INTRO GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Welcome Column */}
                    <div className="md:col-span-2 space-y-4">
                      <div className="win98-inset bg-white p-4 text-black font-sans">
                        <h2 className="text-lg font-bold text-[#000080] border-b pb-2 mb-3 flex items-center gap-2">
                          <Compass className="w-5 h-5 text-blue-800" /> Executive Greeting
                        </h2>
                        <p className="text-sm leading-relaxed mb-3">
                          Thank you for choosing CUBE© Systems. In an era saturated with transient browser simulations and incomplete client-side emulators, we have chosen the path of structural integrity. 
                          We design real binary solutions built to accelerate your standard local workspace operations.
                        </p>
                        <p className="text-sm leading-relaxed">
                          All files and compiled tags available on this page are stored securely inside the main 
                          repository tags. When downloading individual apps or the entire developer archive, clicking 
                          the download actions triggers a classic release pipeline transferring files at optimized local clock rates.
                        </p>
                      </div>

                      {/* Interactive CUBE Engine Demo (Rotating 3D Cube) */}
                      <div className="win98-inset bg-[#f0f4f8] p-4 text-black">
                        <div className="flex items-center justify-between border-b pb-2 mb-3">
                          <h3 className="font-bold text-xs text-[#000080] flex items-center gap-1.5 uppercase tracking-wider">
                            <Box className="w-4 h-4 text-blue-600 animate-spin" /> Interactive CUBE© Graphics Engine Demo
                          </h3>
                          <label className="text-[10px] flex items-center gap-1 bg-white px-2 py-0.5 rounded border">
                            <input 
                              type="checkbox" 
                              checked={isRotating} 
                              onChange={(e) => setIsRotating(e.target.checked)} 
                            />
                            Auto Spin
                          </label>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                          <div className="flex flex-col justify-center items-center p-4 bg-white border rounded">
                            {/* Live 3D projection viewport */}
                            <div className="relative w-32 h-32 flex items-center justify-center">
                              <svg
                                width="120"
                                height="120"
                                viewBox="0 0 120 120"
                                className="transition-transform duration-75"
                                style={{
                                  transform: `rotateX(${cubeRotation.x}deg) rotateY(${cubeRotation.y}deg)`,
                                }}
                              >
                                {/* Top Face */}
                                <polygon points="60,20 100,40 60,60 20,40" fill="#008ce3" opacity="0.9" stroke="#000000" strokeWidth="2" />
                                {/* Left Face */}
                                <polygon points="20,40 60,60 60,100 20,80" fill="#005ec4" opacity="0.9" stroke="#000000" strokeWidth="2" />
                                {/* Right Face */}
                                <polygon points="60,60 100,40 100,80 60,100" fill="#000066" opacity="0.9" stroke="#000000" strokeWidth="2" />
                              </svg>
                            </div>
                            <span className="text-[10px] font-mono mt-3 text-gray-500">
                              X-Rot: {Math.round(cubeRotation.x)}° | Y-Rot: {Math.round(cubeRotation.y)}°
                            </span>
                          </div>

                          <div className="space-y-2 text-xs font-sans">
                            <p className="font-bold text-blue-900">Experience raw matrix rendering:</p>
                            <p className="text-gray-600">
                              This live visualizer uses our custom vector math algorithms optimized for standard 32-bit CPU memory buses. Use the rotation trackers below to adjust angles manually:
                            </p>
                            <div className="space-y-1 mt-2">
                              <div className="flex items-center gap-2">
                                <span className="w-12 font-mono text-[10px]">X-Axis:</span>
                                <input 
                                  type="range" 
                                  min="0" 
                                  max="360" 
                                  value={Math.round(cubeRotation.x)} 
                                  onChange={(e) => setCubeRotation(prev => ({ ...prev, x: parseInt(e.target.value) }))}
                                  className="w-full h-1 bg-gray-300 rounded" 
                                />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="w-12 font-mono text-[10px]">Y-Axis:</span>
                                <input 
                                  type="range" 
                                  min="0" 
                                  max="360" 
                                  value={Math.round(cubeRotation.y)} 
                                  onChange={(e) => setCubeRotation(prev => ({ ...prev, y: parseInt(e.target.value) }))}
                                  className="w-full h-1 bg-gray-300 rounded" 
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sidebar Stats Panel */}
                    <div className="space-y-4">
                      {/* Technical specifications short summary */}
                      <div className="win98-inset bg-[#e6e6e6] p-4 text-black text-xs font-sans">
                        <div className="font-bold text-[#000080] border-b pb-1 mb-2 uppercase flex items-center gap-1">
                          <Cpu className="w-4 h-4 text-blue-800" /> Platform Audit
                        </div>
                        <ul className="space-y-2 font-mono text-[11px]">
                          <li className="flex justify-between"><span>CPU Type:</span> <strong>x86 Pentium</strong></li>
                          <li className="flex justify-between"><span>Display Card:</span> <strong>VGA 256 Colors</strong></li>
                          <li className="flex justify-between"><span>RAM Class:</span> <strong>EDO 16MB Min</strong></li>
                          <li className="flex justify-between"><span>Net Node:</span> <strong>PPP 56K Modem</strong></li>
                          <li className="flex justify-between text-green-700"><span>Status:</span> <strong>COMPATIBLE</strong></li>
                        </ul>
                        <div className="mt-3 border-t pt-2 text-[10px] text-gray-500">
                          Current UTC Time: <br />
                          <span className="font-mono text-[#000080] font-bold">2026-06-27 15:39:12</span>
                        </div>
                      </div>

                      {/* Official download tag mirror links */}
                      <div className="win98-inset bg-white p-4 text-black text-xs space-y-3">
                        <strong className="text-[#000080] border-b pb-1 block">📁 GitHub Resources</strong>
                        <p className="text-[11px] text-gray-600">Access the raw tags directly on GitHub to review binary versions and documentation files:</p>
                        <a 
                          href="https://github.com/almassamin24-rgb/CUBE/tags" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-800 underline hover:text-blue-600 font-bold flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-blue-600" /> CUBE Tags Archive
                        </a>
                      </div>

                      {/* Web Badges Section */}
                      <div className="win98-inset bg-[#dfdfdf] p-3 text-center space-y-2">
                        <div className="text-[9px] font-mono uppercase text-gray-500 tracking-wider">Site Trust badging</div>
                        <div className="flex flex-wrap justify-center gap-1">
                          <span className="bg-[#000080] text-white px-1.5 py-0.5 text-[9px] font-bold border border-black uppercase">IE 4.0 OK</span>
                          <span className="bg-green-700 text-white px-1.5 py-0.5 text-[9px] font-bold border border-black uppercase">CSS Standard</span>
                          <span className="bg-[#3a6ea5] text-white px-1.5 py-0.5 text-[9px] font-bold border border-black uppercase">CUBE© SUITE</span>
                          <span className="bg-black text-[#ffcc00] px-1.5 py-0.5 text-[9px] font-bold border border-black uppercase">Built w/ Notepad</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* SPOTLIGHTS */}
                  <div>
                    <h3 className="text-sm font-bold text-black border-b border-[#808080] pb-1.5 mb-4 uppercase tracking-wider">
                      ★ Spotlight Showcase: Core Applications
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* CUBE Browser Info */}
                      <div className="win98-inset bg-white p-4 text-black flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 border-b pb-2 mb-2">
                            <div className="bg-blue-900 text-white p-1 rounded">
                              <Globe className="w-4 h-4 text-white" />
                            </div>
                            <h4 className="font-bold text-sm text-blue-900">CUBE© Web Browser</h4>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            Specifically structured to optimize hypertext parsing at accelerated modern baud rates. Eliminates memory fragmentation and rendering halts during network packet loss. Contains dynamic stylesheet rendering capabilities.
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t pt-2">
                          <span className="text-[10px] font-mono text-gray-500">v2.2 Stable • 1.25 MB</span>
                          <button 
                            onClick={() => startSimulatedDownload('cube_browser_v2.2_win32.zip', 1250)}
                            className="win98-button bg-blue-900 text-white font-bold px-3 py-1 text-[11px] rounded flex items-center gap-1 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" /> Download
                          </button>
                        </div>
                      </div>

                      {/* CUBE Engine Info */}
                      <div className="win98-inset bg-white p-4 text-black flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 border-b pb-2 mb-2">
                            <div className="bg-[#000066] text-white p-1 rounded">
                              <Cpu className="w-4 h-4 text-sky-400" />
                            </div>
                            <h4 className="font-bold text-sm text-blue-900">CUBE© Matrix Engine</h4>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            The heart of our graphic operations. Optimized for coordinate recalculation, isometric projections, sine tables, and rendering polygonal layers inside 32-bit hardware caches. Built for professional simulations and CAD work.
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t pt-2">
                          <span className="text-[10px] font-mono text-gray-500">v3.0 Beta • 450 KB</span>
                          <button 
                            onClick={() => startSimulatedDownload('cube_engine_v3.0_beta.zip', 450)}
                            className="win98-button bg-blue-900 text-white font-bold px-3 py-1 text-[11px] rounded flex items-center gap-1 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" /> Download
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCT PORTFOLIO */}
              {activeTab === 'products' && (
                <div className="space-y-6">
                  <div className="win98-inset bg-white p-4 text-black">
                    <h2 className="text-lg font-bold text-[#000080] border-b pb-2 mb-3">
                      📦 CUBE© Suite Product Information & Live Previews
                    </h2>
                    <p className="text-sm mb-4">
                      Select a product from our 1998 corporate roster below to explore dynamic interactive specs or view screenshot mockups right inside your viewport!
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {/* Product Selector list */}
                      <div className="space-y-2 md:col-span-1">
                        {[
                          { id: 'browser', label: '🌐 CUBE Browser', desc: 'Hypermedia web tool' },
                          { id: 'engine', label: '🚀 CUBE Graphics Engine', desc: 'Polygonal math chip' },
                          { id: 'os', label: '💾 CUBE OS 98', desc: 'Virtual operating system' },
                          { id: 'paint', label: '🎨 CUBE Paint-Write', desc: 'Retro creative suite' },
                        ].map(p => (
                          <button
                            key={p.id}
                            onClick={() => {
                              if (p.id === 'browser') {
                                setBrowserUrl('http://www.cube-corp.com/welcome');
                                setBrowserContent('welcome');
                              }
                              // Set corresponding mockup view
                            }}
                            className="win98-button w-full text-left p-2.5 text-xs text-black block hover:bg-blue-50 border rounded"
                          >
                            <strong className="block text-blue-900">{p.label}</strong>
                            <span className="text-[10px] text-gray-500">{p.desc}</span>
                          </button>
                        ))}
                      </div>

                      {/* Product Mockup Screen Viewport */}
                      <div className="md:col-span-3 border-2 border-black rounded overflow-hidden shadow-md">
                        {/* Windows Title Inside Mockup */}
                        <div className="bg-[#000080] text-white text-xs px-2 py-1 font-bold flex justify-between items-center">
                          <span>Live Showcase Preview: CUBE Web Explorer v2.2</span>
                          <span className="bg-red-600 px-1 py-0.2 rounded text-[8px]">ACTIVE</span>
                        </div>
                        
                        {/* Browser Control panel bar */}
                        <div className="bg-[#dfdfdf] p-2 border-b border-[#808080] flex flex-col gap-1.5 text-xs text-black">
                          <div className="flex items-center gap-1">
                            <button onClick={() => { setBrowserUrl('http://www.cube-corp.com/welcome'); setBrowserContent('welcome'); }} className="win98-button px-2 py-0.5 text-[10px]">Back</button>
                            <button onClick={() => { setBrowserUrl('http://www.cube-corp.com/welcome'); setBrowserContent('welcome'); }} className="win98-button px-2 py-0.5 text-[10px]">Home</button>
                            <div className="win98-inset bg-white px-2 py-0.5 flex-1 text-[11px] font-mono select-all flex items-center justify-between">
                              <span>{browserUrl}</span>
                              <ShieldCheck className="w-3.5 h-3.5 text-green-700" />
                            </div>
                            <button onClick={() => { setBrowserUrl('http://www.cube-corp.com/welcome'); setBrowserContent('welcome'); }} className="win98-button px-2.5 py-0.5 text-[10px] flex items-center gap-0.5"><RefreshCw className="w-2.5 h-2.5" /> Go</button>
                          </div>
                        </div>

                        {/* Browser viewport simulation */}
                        <div className="bg-white min-h-[220px] border-t border-[#808080]">
                          {renderMiniBrowserPage()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Description Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="win98-inset bg-[#f9f9f9] p-4 text-black text-xs space-y-2">
                      <h4 className="font-bold text-blue-900 border-b pb-1">CUBE© Operating System 98</h4>
                      <p className="text-gray-600">
                        Designed with modular driver scheduling architecture. Operates seamlessly on low-level BIOS routines without memory overheads. Ideal for nostalgic hardware restoration.
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-gray-500 font-mono text-[10px]">
                        <li>Full multi-tasking kernel scheduling</li>
                        <li>Classic theme parameters automatically preloaded</li>
                        <li>Supports floppy and disk partition booting</li>
                      </ul>
                    </div>

                    <div className="win98-inset bg-[#f9f9f9] p-4 text-black text-xs space-y-2">
                      <h4 className="font-bold text-blue-900 border-b pb-1">CUBE© Paint & Write Suite</h4>
                      <p className="text-gray-600">
                        The ultimate double-compilation of productive graphics processing and rich formatting. Features intuitive raster alignment grids and standard TXT export triggers.
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-gray-500 font-mono text-[10px]">
                        <li>256 custom colors canvas palette</li>
                        <li>Rich text margins layout configurations</li>
                        <li>Supports standard file transfer protocols</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: DOWNLOAD CENTER */}
              {activeTab === 'downloads' && (
                <div className="space-y-6" id="github-tags">
                  <div className="win98-inset bg-white p-4 text-black">
                    <div className="flex items-center justify-between border-b pb-2 mb-3">
                      <h2 className="text-lg font-bold text-[#000080]">
                        💾 CUBE© Software Download Hub
                      </h2>
                      <span className="text-xs bg-green-100 text-green-800 font-bold px-2 py-0.5 border border-green-400 rounded">
                        Dial-up Bandwidth Optimization: ON
                      </span>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-4">
                      Each official build is signed and mirrored to our GitHub Tags distribution server. Click any button below to trigger our simulated Win98 transfer wizard, allowing safe package unpacking before redirecting directly to our official tags repo!
                    </p>

                    {/* DOWNLOADS TABLE */}
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300 font-sans text-xs">
                        <thead>
                          <tr className="bg-[#efefef] text-gray-700 text-left border-b border-gray-300">
                            <th className="p-2 border-r border-gray-300">Package Name</th>
                            <th className="p-2 border-r border-gray-300">Target System</th>
                            <th className="p-2 border-r border-gray-300">Size</th>
                            <th className="p-2 border-r border-gray-300">Version</th>
                            <th className="p-2">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          
                          <tr>
                            <td className="p-2.5 border-r font-bold text-blue-900">🌐 CUBE_Browser_Setup.zip</td>
                            <td className="p-2.5 border-r font-mono text-gray-600">Win95/98/NT x86</td>
                            <td className="p-2.5 border-r font-mono">1.25 MB</td>
                            <td className="p-2.5 border-r font-mono text-green-700">v2.2 (Latest)</td>
                            <td className="p-2.5">
                              <button 
                                onClick={() => startSimulatedDownload('cube_browser_v2.2_win32.zip', 1250)}
                                className="win98-button bg-blue-900 text-white font-bold px-3 py-1 rounded hover:bg-blue-800 flex items-center gap-1 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" /> DOWNLOAD
                              </button>
                            </td>
                          </tr>

                          <tr>
                            <td className="p-2.5 border-r font-bold text-blue-900">🚀 CUBE_Graphics_Engine_DLL.zip</td>
                            <td className="p-2.5 border-r font-mono text-gray-600">Win98/NT x86_64</td>
                            <td className="p-2.5 border-r font-mono">450 KB</td>
                            <td className="p-2.5 border-r font-mono text-orange-600">v3.0 Beta</td>
                            <td className="p-2.5">
                              <button 
                                onClick={() => startSimulatedDownload('cube_engine_v3.0_beta.zip', 450)}
                                className="win98-button bg-blue-900 text-white font-bold px-3 py-1 rounded hover:bg-blue-800 flex items-center gap-1 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" /> DOWNLOAD
                              </button>
                            </td>
                          </tr>

                          <tr>
                            <td className="p-2.5 border-r font-bold text-blue-900">💾 CUBE_Operating_System_Full_Pack.rar</td>
                            <td className="p-2.5 border-r font-mono text-gray-600">Bare-Metal x86 CPU</td>
                            <td className="p-2.5 border-r font-mono">4.82 MB</td>
                            <td className="p-2.5 border-r font-mono text-green-700">v1.1 (Stable)</td>
                            <td className="p-2.5">
                              <button 
                                onClick={() => startSimulatedDownload('cube_os_full_pack_v1.1.rar', 4930)}
                                className="win98-button bg-blue-900 text-white font-bold px-3 py-1 rounded hover:bg-blue-800 flex items-center gap-1 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" /> DOWNLOAD
                              </button>
                            </td>
                          </tr>

                          <tr>
                            <td className="p-2.5 border-r font-bold text-blue-900">🎨 CUBE_Creative_Utilities_Paint.exe</td>
                            <td className="p-2.5 border-r font-mono text-gray-600">Win95/98/2000</td>
                            <td className="p-2.5 border-r font-mono">820 KB</td>
                            <td className="p-2.5 border-r font-mono text-green-700">v1.0 (Stable)</td>
                            <td className="p-2.5">
                              <button 
                                onClick={() => startSimulatedDownload('cube_creative_paint_setup.exe', 820)}
                                className="win98-button bg-blue-900 text-white font-bold px-3 py-1 rounded hover:bg-blue-800 flex items-center gap-1 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" /> DOWNLOAD
                              </button>
                            </td>
                          </tr>

                        </tbody>
                      </table>
                    </div>

                    {/* REDIRECT NOTICE BAR */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-600 p-3 rounded mt-4 text-xs">
                      <div className="flex gap-2 items-start">
                        <AlertCircle className="w-4 h-4 text-yellow-700 shrink-0 mt-0.5" />
                        <div>
                          <strong>Official Repository Tags Redirection Notice:</strong>
                          <p className="text-gray-600 mt-1">
                            Clicking individual download assets activates our high-fidelity, interactive Windows 98 file pipeline simulator first, then guides you safely to the direct download link <strong>https://github.com/almassamin24-rgb/CUBE/tags</strong> to retrieve your release files.
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 4: HARDWARE SPECS */}
              {activeTab === 'specification' && (
                <div className="space-y-6">
                  <div className="win98-inset bg-white p-4 text-black">
                    <h2 className="text-lg font-bold text-[#000080] border-b pb-2 mb-3 flex items-center gap-1.5">
                      <Cpu className="w-5 h-5 text-blue-800" /> CUBE Suite Workstation Specs & Hardware Checklist
                    </h2>
                    <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                      Before allocating sectors for CUBE Operating System or launching CUBE Browser, verify your physical workspace matches or exceeds our low-level 1998 parameters:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Technical checklist */}
                      <div className="bg-gray-50 border p-3 rounded space-y-3">
                        <strong className="text-xs text-blue-900 uppercase tracking-widest block font-mono">■ System Parameters checklist</strong>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between border-b pb-1">
                            <span className="text-gray-500">Processor Speed</span>
                            <span className="font-bold text-green-700">Intel Pentium 133 MHz (Minimum)</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="text-gray-500">System RAM Cache</span>
                            <span className="font-bold text-green-700">16 Megabytes EDO (Recommended 32MB)</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="text-gray-500">Display Adapter</span>
                            <span className="font-bold text-green-700">SVGA Accelerator with 2MB VRAM</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="text-gray-500">Hard Drive Space</span>
                            <span className="font-bold text-green-700">20 Megabytes free sector partition</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="text-gray-500">Sound Device</span>
                            <span className="font-bold text-green-700">Creative Labs SoundBlaster 16 ASP</span>
                          </div>
                        </div>
                      </div>

                      {/* Real-time system diagnostics audit */}
                      <div className="bg-gray-50 border p-3 rounded flex flex-col justify-between">
                        <div>
                          <strong className="text-xs text-orange-700 uppercase tracking-widest block font-mono mb-2">■ Real-time Browser Diagnostics</strong>
                          <p className="text-[11px] text-gray-600 leading-relaxed mb-3">
                            We dynamically check your modern browser context and optimize the hypermedia graphics matrix in real-time.
                          </p>
                          <div className="space-y-1 text-xs font-mono">
                            <div className="flex items-center gap-1.5 text-green-700">
                              <Check className="w-3.5 h-3.5" /> Viewport: {window.innerWidth} x {window.innerHeight} [DETECTOR ON]
                            </div>
                            <div className="flex items-center gap-1.5 text-green-700">
                              <Check className="w-3.5 h-3.5" /> High-Contrast Graphics: COMPATIBLE
                            </div>
                            <div className="flex items-center gap-1.5 text-green-700">
                              <Check className="w-3.5 h-3.5" /> Connection: Dial-up emulation optimized
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#ffffe0] border border-yellow-300 p-2 text-[10px] text-gray-600 rounded mt-2">
                          <strong>Note:</strong> No local software files are written to your system registry without explicit confirmation during setup.
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: GUESTBOOK REGISTRY */}
              {activeTab === 'guestbook' && (
                <div className="space-y-6">
                  <div className="win98-inset bg-white p-4 text-black">
                    <h2 className="text-lg font-bold text-[#000080] border-b pb-2 mb-3">
                      📖 CUBE© Systems Guestbook Registry
                    </h2>
                    <p className="text-xs text-gray-600 mb-4">
                      Are you running CUBE Browser? Did the Graphics Engine render your isometric coordinates seamlessly? Leave your official stamp in our persistent guestbook below!
                    </p>

                    {/* Guestbook Form */}
                    <form onSubmit={handleAddComment} className="bg-gray-100 p-3 rounded border border-gray-300 space-y-3 mb-6">
                      <strong className="text-xs text-blue-900 block font-mono">✍️ Leave your signature entry:</strong>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="md:col-span-1">
                          <label className="block text-xs font-bold text-gray-700 mb-1">Your Handle / NetName</label>
                          <input 
                            type="text" 
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            placeholder="e.g. NetRider99" 
                            className="win98-inset w-full bg-white text-black p-1.5 text-xs focus:outline-none"
                            required
                          />
                        </div>
                        
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-gray-700 mb-1">Message Comment</label>
                          <input 
                            type="text" 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Love the classic blue-white design!" 
                            className="win98-inset w-full bg-white text-black p-1.5 text-xs focus:outline-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button 
                          type="submit" 
                          className="win98-button bg-[#ffcc00] text-black font-bold px-4 py-1.5 text-xs rounded hover:bg-[#ffe066]"
                        >
                          Sign Registry Book
                        </button>
                      </div>
                    </form>

                    {/* Entry Listing */}
                    <div className="space-y-3">
                      <strong className="text-xs text-gray-700 block uppercase tracking-wider font-mono border-b pb-1">💬 Registry Log ({guestbook.length} Entries)</strong>
                      
                      <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                        {guestbook.map((entry, idx) => (
                          <div key={idx} className="bg-blue-50 border-l-4 border-blue-900 p-3 rounded text-xs space-y-1">
                            <div className="flex justify-between items-center text-blue-950 font-bold">
                              <span className="flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-blue-800" /> {entry.name}
                              </span>
                              <span className="text-[10px] font-mono font-normal text-gray-500">{entry.date}</span>
                            </div>
                            <p className="text-gray-700 font-sans italic">"{entry.comment}"</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>

            {/* DOWNLOAD TELEMETRY OR FOOTER BANNER */}
            <div className="win98-inset bg-[#e0e0e0] p-4 text-black">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                
                {/* Hit counter widget */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider font-mono text-gray-600">Visitor Count:</span>
                  <div className="bg-black text-green-500 px-3 py-1 font-mono text-base font-bold tracking-widest border border-[#808080] rounded shadow-inner">
                    {formattedHits}
                  </div>
                </div>

                <div className="text-xs text-right font-sans text-gray-600">
                  <span>CUBE© Corporation release pipeline registered with GITHUB. All Rights Reserved.</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>

      {/* FOOTER NOTICE */}
      <p className="text-white text-xs mt-6 text-center select-none opacity-80 font-mono">
        © 1998 CUBE Corporation. Designed with strict classic Blue & White workspace styling.
      </p>

      {/* ========================================== */}
      {/* WINDOWS 98 SIMULATED FILE TRANSFER DIALOG  */}
      {/* ========================================== */}
      {showDownloadDialog && downloadingFile && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="win98-outset w-full max-w-md overflow-hidden flex flex-col shadow-2xl">
            
            {/* Title Bar */}
            <div className="bg-[#000080] text-white py-1 px-2.5 flex items-center justify-between font-bold text-xs border-b border-white">
              <span className="flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> Saving File - Pipeline Progress</span>
              <button 
                onClick={() => setShowDownloadDialog(false)}
                className="win98-button w-4 h-4 flex items-center justify-center font-bold text-black text-[9px] bg-red-200"
              >
                X
              </button>
            </div>

            {/* Dialog Content */}
            <div className="bg-[#dfdfdf] p-4 text-black text-xs space-y-4">
              
              {/* Flying paper animation mockup */}
              <div className="win98-inset bg-white p-3 rounded flex items-center justify-between relative overflow-hidden h-16">
                <div className="flex flex-col items-center">
                  <HardDrive className="w-8 h-8 text-blue-900" />
                  <span className="text-[9px] font-mono mt-1 text-gray-500">CUBE_SERVERS</span>
                </div>
                
                {/* Moving paper animation indicator */}
                <div className="flex-1 flex justify-center items-center relative h-full">
                  <div className="absolute animate-bounce left-1/4">📄</div>
                  <div className="absolute animate-bounce right-1/4 delay-100">📄</div>
                  <span className="text-[#000080] font-bold text-[10px] animate-pulse">Dial-Up Stream...</span>
                </div>

                <div className="flex flex-col items-center">
                  <Monitor className="w-8 h-8 text-blue-800" />
                  <span className="text-[9px] font-mono mt-1 text-gray-500">YOUR_DESKTOP</span>
                </div>
              </div>

              {/* File statistics */}
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-gray-500">Downloading:</span>
                  <strong className="text-blue-900">{downloadingFile}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Transfer Speed:</span>
                  <strong className="text-green-700">{downloadSpeed}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Bytes Received:</span>
                  <strong>{bytesReceived} of {totalBytes}</strong>
                </div>
              </div>

              {/* Beveled progress bar container */}
              <div className="win98-inset bg-[#e6e6e6] h-6 overflow-hidden relative p-0.5 rounded">
                <div 
                  className="bg-[#000080] h-full transition-all duration-100 flex items-center justify-end pr-2 font-mono text-[10px] text-white font-bold"
                  style={{ width: `${downloadProgress}%` }}
                >
                  {downloadProgress}%
                </div>
              </div>

              {/* Status footer inside dialog */}
              <div className="border-t pt-3 flex justify-between items-center">
                {downloadProgress < 100 ? (
                  <span className="text-gray-500 animate-pulse font-mono text-[10px]">Please remain connected. Do not close browser.</span>
                ) : (
                  <span className="text-green-700 font-bold flex items-center gap-1 font-mono text-[10px]">
                    ✓ Core Unpacking Completed!
                  </span>
                )}

                <div className="flex gap-2">
                  {downloadProgress === 100 ? (
                    <a 
                      href="https://github.com/almassamin24-rgb/CUBE/tags"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowDownloadDialog(false)}
                      className="win98-button bg-[#ffcc00] text-black font-bold px-3 py-1 text-xs rounded hover:bg-[#ffe066] flex items-center gap-1"
                    >
                      Install / Download Tag <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button 
                      onClick={() => setShowDownloadDialog(false)}
                      className="win98-button px-3 py-1 text-xs rounded"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
