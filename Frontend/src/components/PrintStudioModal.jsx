import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Printer, 
  Upload, 
  Trash2, 
  RotateCw, 
  Copy, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Sliders, 
  Sparkles, 
  Download, 
  Info, 
  Layers, 
  Move,
  Lock,
  Unlock,
  Check
} from 'lucide-react';

// Preset Paper Sizes (in CM)
const PAPER_SIZES = [
  { id: 'a4', name: 'A4 Paper (Sublimation Standard)', widthCm: 21.0, heightCm: 29.7, desc: '21.0 × 29.7 cm' },
  { id: 'mug-wrap', name: 'Mug Wrap Strip (Standard 11oz)', widthCm: 20.0, heightCm: 9.5, desc: '20.0 × 9.5 cm' },
  { id: '4r', name: '4R Photo Paper (4 × 6 Inch)', widthCm: 10.2, heightCm: 15.2, desc: '10.2 × 15.2 cm' },
  { id: 'a3', name: 'A3 Paper (Large Format)', widthCm: 29.7, heightCm: 42.0, desc: '29.7 × 42.0 cm' },
];

// Screen DPI conversion: 1 cm ≈ 37.795 pixels at 96 DPI
const PIXELS_PER_CM = 37.795;

export default function PrintStudioModal({ isOpen, onClose }) {
  const [selectedPaper, setSelectedPaper] = useState(PAPER_SIZES[0]);
  const [photos, setPhotos] = useState([]);
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const [zoom, setZoom] = useState(0.7); // 70% scale by default to fit screen comfortably
  const [showGrid, setShowGrid] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [mirrorPrint, setMirrorPrint] = useState(false); // Sublimation often needs mirror print!
  
  const canvasRef = useRef(null);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, photoX: 0, photoY: 0 });

  if (!isOpen) return null;

  // Selected photo object
  const activePhoto = photos.find(p => p.id === selectedPhotoId);

  // Canvas pixel dimensions based on paper size in cm
  const canvasWidthPx = Math.round(selectedPaper.widthCm * PIXELS_PER_CM);
  const canvasHeightPx = Math.round(selectedPaper.heightCm * PIXELS_PER_CM);

  // Handle Multi-Photo Upload
  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const naturalRatio = img.width / img.height;
          
          // Default initial size: 10cm width or auto height (fits inside A4)
          let initWidthCm = 10;
          let initHeightCm = parseFloat((initWidthCm / naturalRatio).toFixed(1));
          
          if (initHeightCm > 14) {
            initHeightCm = 12;
            initWidthCm = parseFloat((initHeightCm * naturalRatio).toFixed(1));
          }

          const newPhoto = {
            id: `photo-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 4)}`,
            src: event.target.result,
            fileName: file.name,
            xCm: 1.5 + (photos.length * 1.5) % 8, // staggered initial position in cm
            yCm: 1.5 + (photos.length * 2.0) % 15,
            widthCm: initWidthCm,
            heightCm: initHeightCm,
            aspectRatio: naturalRatio,
            lockAspectRatio: false,
            rotation: 0
          };

          setPhotos(prev => [...prev, newPhoto]);
          setSelectedPhotoId(newPhoto.id);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  // Update Active Photo Property
  const updateActivePhoto = (updates) => {
    if (!selectedPhotoId) return;
    setPhotos(prev => prev.map(p => {
      if (p.id !== selectedPhotoId) return p;
      return { ...p, ...updates };
    }));
  };

  // Change Width with Aspect Ratio Lock
  const handleWidthChange = (val) => {
    const newWidth = Math.max(1, Math.min(selectedPaper.widthCm, parseFloat(val) || 1));
    if (activePhoto?.lockAspectRatio && activePhoto.aspectRatio) {
      const newHeight = parseFloat((newWidth / activePhoto.aspectRatio).toFixed(2));
      updateActivePhoto({ widthCm: newWidth, heightCm: newHeight });
    } else {
      updateActivePhoto({ widthCm: newWidth });
    }
  };

  // Change Height with Aspect Ratio Lock
  const handleHeightChange = (val) => {
    const newHeight = Math.max(1, Math.min(selectedPaper.heightCm, parseFloat(val) || 1));
    if (activePhoto?.lockAspectRatio && activePhoto.aspectRatio) {
      const newWidth = parseFloat((newHeight * activePhoto.aspectRatio).toFixed(2));
      updateActivePhoto({ heightCm: newHeight, widthCm: newWidth });
    } else {
      updateActivePhoto({ heightCm: newHeight });
    }
  };

  // Delete selected photo
  const handleDeletePhoto = (idToDelete) => {
    const targetId = idToDelete || selectedPhotoId;
    setPhotos(prev => prev.filter(p => p.id !== targetId));
    if (selectedPhotoId === targetId) {
      setSelectedPhotoId(null);
    }
  };

  // Duplicate photo
  const handleDuplicatePhoto = () => {
    if (!activePhoto) return;
    const duplicated = {
      ...activePhoto,
      id: `photo-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      xCm: Math.min(selectedPaper.widthCm - activePhoto.widthCm, activePhoto.xCm + 1),
      yCm: Math.min(selectedPaper.heightCm - activePhoto.heightCm, activePhoto.yCm + 1),
    };
    setPhotos(prev => [...prev, duplicated]);
    setSelectedPhotoId(duplicated.id);
  };

  // Rotate photo 90 degrees
  const handleRotate90 = () => {
    if (!activePhoto) return;
    const nextRot = (activePhoto.rotation + 90) % 360;
    updateActivePhoto({ rotation: nextRot });
  };

  // Start dragging a photo on the canvas
  const handleMouseDownOnPhoto = (e, photo) => {
    e.stopPropagation();
    setSelectedPhotoId(photo.id);
    setIsDragging(true);

    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

    dragStartRef.current = {
      mouseX: clientX,
      mouseY: clientY,
      photoX: photo.xCm,
      photoY: photo.yCm
    };
  };

  // Mouse Move listener while dragging
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !selectedPhotoId) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

      // Delta in pixels divided by (PIXELS_PER_CM * zoom) to get cm
      const deltaPxX = clientX - dragStartRef.current.mouseX;
      const deltaPxY = clientY - dragStartRef.current.mouseY;

      const deltaCmX = deltaPxX / (PIXELS_PER_CM * zoom);
      const deltaCmY = deltaPxY / (PIXELS_PER_CM * zoom);

      const newXCm = parseFloat((dragStartRef.current.photoX + deltaCmX).toFixed(2));
      const newYCm = parseFloat((dragStartRef.current.photoY + deltaCmY).toFixed(2));

      // Constrain inside paper boundaries
      const clampedX = Math.max(0, Math.min(selectedPaper.widthCm - 0.5, newXCm));
      const clampedY = Math.max(0, Math.min(selectedPaper.heightCm - 0.5, newYCm));

      setPhotos(prev => prev.map(p => {
        if (p.id !== selectedPhotoId) return p;
        return { ...p, xCm: clampedX, yCm: clampedY };
      }));
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, selectedPhotoId, zoom, selectedPaper]);

  // Handle Native Print Dialog for Sublimation
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#07090E] text-white">
      
      {/* 1. TOP HEADER TOOLBAR */}
      <div className="no-print bg-[#0D121F] border-b border-amber-500/20 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E5A93C] to-[#B47818] p-[1.5px] flex items-center justify-center shadow-lg shadow-amber-500/20">
            <div className="w-full h-full bg-[#080B11] rounded-[10px] flex items-center justify-center">
              <Printer className="w-5 h-5 text-[#F5C563]" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base sm:text-lg font-bold font-luxury tracking-wide text-white">
                Sublimation <span className="gold-gradient-text">Print Studio</span>
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                Photoshop-Free Layout
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Set exact CM dimensions, arrange photos on A4 sheet & print directly
            </p>
          </div>
        </div>

        {/* Action Controls: Add Photos, Mirror, Print & Close */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Upload Button */}
          <label className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-md transition-all active:scale-95">
            <Upload className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>+ Add Photos</span>
            <input 
              type="file" 
              accept="image/*" 
              multiple 
              onChange={handlePhotoUpload} 
              className="hidden" 
            />
          </label>

          {/* Sublimation Mirror Mode Toggle */}
          <button
            onClick={() => setMirrorPrint(!mirrorPrint)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center space-x-1.5 ${
              mirrorPrint 
                ? 'bg-amber-500/20 border-amber-500 text-[#F5C563]' 
                : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title="Mirror / Invert layout horizontally for Sublimation Heat Press"
          >
            <span>🪞 Mirror (Sublimation)</span>
            {mirrorPrint && <Check className="w-3.5 h-3.5 text-amber-400" />}
          </button>

          {/* PRINT BUTTON */}
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 active:scale-95 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 stroke-[2.5]" />
            <span>Print Layout</span>
          </button>

          {/* Close Modal Button */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
            aria-label="Close Print Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 2. MAIN WORKSPACE (SIDEBAR + CANVAS) */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* LEFT / TOP CONTROL PANEL */}
        <div className="no-print w-full lg:w-80 bg-[#0A0E17] border-b lg:border-b-0 lg:border-r border-white/10 p-4 overflow-y-auto space-y-4">
          
          {/* Paper Size Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#F5C563] flex items-center space-x-1.5">
              <span>📄 Paper Format</span>
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {PAPER_SIZES.map(paper => (
                <button
                  key={paper.id}
                  onClick={() => setSelectedPaper(paper)}
                  className={`p-2.5 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                    selectedPaper.id === paper.id
                      ? 'bg-amber-500/15 border-amber-500 text-white font-bold'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <div className="font-semibold text-white leading-tight">{paper.name.split('(')[0]}</div>
                  <div className="text-[10px] text-amber-400/80 font-mono mt-0.5">{paper.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* SELECTED PHOTO DIMENSIONS (EXACT CM EDITING) */}
          {activePhoto ? (
            <div className="p-3.5 rounded-2xl bg-[#121826] border border-amber-500/30 space-y-3 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#F5C563]" />
                  <span>Photo Dimensions (CM)</span>
                </span>
                <button
                  onClick={() => handleDeletePhoto(activePhoto.id)}
                  className="text-rose-400 hover:text-rose-300 p-1 rounded-lg hover:bg-rose-500/10 transition-colors"
                  title="Delete Photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Exact Height & Width in CM */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                    Width (cm):
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max={selectedPaper.widthCm}
                      value={activePhoto.widthCm}
                      onChange={(e) => handleWidthChange(e.target.value)}
                      className="w-full bg-[#080B11] border border-white/20 focus:border-amber-400 rounded-xl px-2.5 py-1.5 text-sm font-bold text-white outline-none"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-500 font-mono">cm</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-300 block mb-1">
                    Height (cm):
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max={selectedPaper.heightCm}
                      value={activePhoto.heightCm}
                      onChange={(e) => handleHeightChange(e.target.value)}
                      className="w-full bg-[#080B11] border border-white/20 focus:border-amber-400 rounded-xl px-2.5 py-1.5 text-sm font-bold text-white outline-none"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-500 font-mono">cm</span>
                  </div>
                </div>
              </div>

              {/* Common Sublimation Presets */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Quick Sublimation Sizes:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => { updateActivePhoto({ widthCm: 10, heightCm: 12, lockAspectRatio: false }); }}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-amber-300 border border-white/10"
                  >
                    10 × 12 cm
                  </button>
                  <button
                    onClick={() => { updateActivePhoto({ widthCm: 9, heightCm: 9, lockAspectRatio: false }); }}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-amber-300 border border-white/10"
                  >
                    9 × 9 cm (Mug)
                  </button>
                  <button
                    onClick={() => { updateActivePhoto({ widthCm: 20, heightCm: 9.5, lockAspectRatio: false }); }}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-amber-300 border border-white/10"
                  >
                    Full Mug Wrap (20×9.5)
                  </button>
                  <button
                    onClick={() => { updateActivePhoto({ widthCm: 15, heightCm: 10, lockAspectRatio: false }); }}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-amber-300 border border-white/10"
                  >
                    15 × 10 cm (Stone)
                  </button>
                </div>
              </div>

              {/* Aspect Ratio Lock & Quick Actions */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => updateActivePhoto({ lockAspectRatio: !activePhoto.lockAspectRatio })}
                  className={`flex items-center space-x-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all ${
                    activePhoto.lockAspectRatio
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  {activePhoto.lockAspectRatio ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                  <span>Lock Ratio</span>
                </button>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={handleRotate90}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs flex items-center space-x-1"
                    title="Rotate 90°"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span className="text-[10px]">{activePhoto.rotation}°</span>
                  </button>

                  <button
                    onClick={handleDuplicatePhoto}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10"
                    title="Duplicate Photo"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 flex items-center space-x-1">
                <Move className="w-3 h-3 text-amber-400" />
                <span>Drag photo directly on canvas to reposition</span>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-[#121826]/60 border border-white/5 text-center space-y-2">
              <Sparkles className="w-6 h-6 text-amber-400/60 mx-auto" />
              <p className="text-xs text-slate-400">
                {photos.length === 0 
                  ? 'Click "+ Add Photos" above to add your images to the sheet' 
                  : 'Click any photo on the page to adjust exact CM dimensions'}
              </p>
            </div>
          )}

          {/* PHOTOS LIST (THUMBNAILS) */}
          {photos.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Photos on Sheet ({photos.length})</span>
                <button
                  onClick={() => setPhotos([])}
                  className="text-[10px] text-rose-400 hover:underline"
                >
                  Clear All
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {photos.map((p, idx) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPhotoId(p.id)}
                    className={`relative group rounded-xl overflow-hidden border p-1 cursor-pointer transition-all ${
                      selectedPhotoId === p.id 
                        ? 'border-amber-400 bg-amber-500/10' 
                        : 'border-white/10 bg-black/40 hover:border-white/30'
                    }`}
                  >
                    <img 
                      src={p.src} 
                      alt={`Item ${idx + 1}`} 
                      className="w-full h-16 object-cover rounded-lg" 
                    />
                    <div className="text-[9px] font-mono text-center mt-1 text-slate-300 truncate">
                      {p.widthCm}×{p.heightCm}cm
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sublimation Instruction Note */}
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/20 text-[11px] text-amber-200/90 space-y-1">
            <div className="font-bold flex items-center space-x-1 text-[#F5C563]">
              <Info className="w-3.5 h-3.5" />
              <span>Sublimation Tip</span>
            </div>
            <p className="leading-relaxed text-[10px] text-slate-300">
              In print dialog, set Paper Size to <b>A4</b>, Margins to <b>None</b>, and Scale to <b>100% (Actual Size)</b> for exact millimeter precision.
            </p>
          </div>

        </div>

        {/* RIGHT / MAIN CANVAS VIEWPORT */}
        <div className="flex-1 bg-[#05070A] overflow-auto p-4 sm:p-8 flex flex-col items-center justify-center relative select-none">
          
          {/* Zoom & View Controls Toolbar */}
          <div className="no-print absolute top-4 right-4 z-20 flex items-center space-x-1.5 bg-[#0F1420]/90 backdrop-blur-md p-1.5 rounded-xl border border-white/10 shadow-xl">
            <button
              onClick={() => setZoom(prev => Math.max(0.3, parseFloat((prev - 0.1).toFixed(1))))}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-amber-300 px-1">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(prev => Math.min(1.5, parseFloat((prev + 0.1).toFixed(1))))}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <div className="h-4 w-px bg-white/10 mx-1" />
            <button
              onClick={() => setZoom(0.7)}
              className="px-2 py-1 rounded-lg text-[10px] font-bold text-slate-300 hover:text-white hover:bg-white/10"
            >
              Fit
            </button>
            <button
              onClick={() => setZoom(1.0)}
              className="px-2 py-1 rounded-lg text-[10px] font-bold text-slate-300 hover:text-white hover:bg-white/10"
            >
              100%
            </button>
          </div>

          {/* THE REAL PRINT SHEET (WHITE CANVAS) */}
          <div 
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top center',
              transition: isDragging ? 'none' : 'transform 0.15s ease-out'
            }}
            className="my-4 transition-all"
          >
            <div
              id="sublimation-print-sheet"
              ref={canvasRef}
              onClick={() => setSelectedPhotoId(null)}
              style={{
                width: `${canvasWidthPx}px`,
                height: `${canvasHeightPx}px`,
                transform: mirrorPrint ? 'scaleX(-1)' : 'none'
              }}
              className={`relative bg-white shadow-2xl overflow-hidden rounded-sm cursor-crosshair border border-slate-300 ${
                showGrid ? 'bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:18.9px_18.9px]' : ''
              }`}
            >
              {/* Scale / Corner Label (Non-printable) */}
              <div className="no-print absolute top-2 left-2 text-[10px] font-mono text-slate-400 bg-white/90 px-1.5 py-0.5 rounded shadow pointer-events-none">
                {selectedPaper.name.split('(')[0]} — {selectedPaper.widthCm}cm × {selectedPaper.heightCm}cm
              </div>

              {/* RENDER PHOTOS ON SHEET */}
              {photos.map((photo) => {
                const isSelected = selectedPhotoId === photo.id;
                const widthPx = photo.widthCm * PIXELS_PER_CM;
                const heightPx = photo.heightCm * PIXELS_PER_CM;
                const leftPx = photo.xCm * PIXELS_PER_CM;
                const topPx = photo.yCm * PIXELS_PER_CM;

                return (
                  <div
                    key={photo.id}
                    onMouseDown={(e) => handleMouseDownOnPhoto(e, photo)}
                    onTouchStart={(e) => handleMouseDownOnPhoto(e, photo)}
                    style={{
                      position: 'absolute',
                      left: `${leftPx}px`,
                      top: `${topPx}px`,
                      width: `${widthPx}px`,
                      height: `${heightPx}px`,
                      transform: `rotate(${photo.rotation}deg)`,
                      cursor: isDragging && isSelected ? 'grabbing' : 'grab'
                    }}
                    className={`group ${
                      isSelected 
                        ? 'ring-2 ring-amber-500 shadow-2xl z-30' 
                        : 'hover:ring-1 hover:ring-amber-400/60 z-10'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt="Print target"
                      className="w-full h-full object-cover select-none pointer-events-none"
                      draggable={false}
                    />

                    {/* Dimension Tag on Photo (Non-printable) */}
                    <div className="no-print absolute bottom-1 right-1 bg-black/80 backdrop-blur-sm text-white text-[9px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {photo.widthCm}×{photo.heightCm} cm
                    </div>

                    {/* Selection Handles (Non-printable) */}
                    {isSelected && (
                      <div className="no-print">
                        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-amber-500 border border-white rounded-full shadow" />
                        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-500 border border-white rounded-full shadow" />
                        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-amber-500 border border-white rounded-full shadow" />
                        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-amber-500 border border-white rounded-full shadow" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Empty State Banner on Paper */}
              {photos.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-slate-400 pointer-events-none">
                  <Printer className="w-16 h-16 text-slate-300 mb-3 stroke-[1.2]" />
                  <h3 className="text-base font-bold text-slate-600 mb-1">
                    Blank {selectedPaper.name.split('(')[0]} Sheet Ready
                  </h3>
                  <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                    Click <b>"+ Add Photos"</b> above to load your pictures. You can place multiple photos and set custom CM sizes for each.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* PRINT-ONLY CSS RULES (Injects cleanly when window.print() is called) */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #sublimation-print-sheet, #sublimation-print-sheet * {
            visibility: visible !important;
          }
          #sublimation-print-sheet {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            transform: none !important;
            background: white !important;
            width: 100vw !important;
            height: 100vh !important;
          }
          .no-print {
            display: none !important;
          }
          @page {
            size: auto;
            margin: 0;
          }
        }
      `}</style>

    </div>
  );
}
