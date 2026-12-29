import React, { useState, useRef, useEffect } from 'react';
import TShirtCanvas from './TShirtCanvas';
import ThreeDProductViewer from './ThreeDProductViewer';
import { Sparkles, Move, Box, Image, RotateCw } from 'lucide-react';

/**
 * Universal Product Visualizer Canvas
 * Supports live real-time print preview for:
 * 1. T-Shirts & IPL Jerseys (Bio-washed DTF)
 * 2. Ceramic Coffee & Magic Mugs (Sublimation on 325ml Mug)
 * 3. Stainless Steel Sipper Bottles (Sublimation & Laser)
 * 4. Mountain Rock Slate Plaques (Chiseled Rock Sublimation)
 * 5. Acrylic Photo Keychains (Crystal Clear Sublimation)
 * 6. Gaming & Desk Mousepads (Micro-woven Sublimation)
 * 
 * Features:
 * - 2D Photorealistic Studio Mockup with Multiple Photos Wrap
 * - Real 3D Interactive WebGL Orbit (Rotate 360° with mouse)
 */
export default function ProductVisualizerCanvas({
  productType = 'tshirt', // 'tshirt' | 'mug' | 'bottle' | 'stone' | 'keychain' | 'mousepad'
  
  // T-Shirt Specific props
  styleType = 'sports-jersey',
  view = 'front',
  shirtColor = '#FFFFFF',
  frontText = '',
  frontSubtext = '',
  frontFont = 'Space Grotesk',
  frontTextColor = '#FFFFFF',
  frontFontSize = 24,
  frontOffsetY = 0,
  frontOffsetX = 0,
  onUpdateFrontOffset,
  frontImage = null,
  frontImageScale = 100,

  backText = '',
  backJerseyNumber = '',
  backFont = 'Space Grotesk',
  backTextColor = '#FFFFFF',
  backFontSize = 26,
  backOffsetY = 0,
  backOffsetX = 0,
  onUpdateBackOffset,
  backImage = null,
  backImageScale = 100,

  // Multi-Photo Support (1 to 4 photos)
  photos = [],
  generalPhoto = null,
  generalPhotoScale = 100,
  generalHeading = 'Together Forever',
  generalSubtext = '',
  generalFont = 'Playfair Display',
  generalTextColor = '#0B0F17',
  generalFontSize = 20,
  generalOffsetX = 0,
  generalOffsetY = 0,
  onUpdateGeneralOffset,

  // Mode: '2d' | '3d'
  initialViewMode = '2d',

  className = ''
}) {
  const [viewMode, setViewMode] = useState(initialViewMode); // '2d' | '3d'

  // Mouse & Touch Dragging for Non-T-Shirt Products in 2D Mode (HOOKS MUST ALWAYS RUN AT TOP LEVEL)
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const initialOffset = useRef({ x: 0, y: 0 });

  const handleDragStart = (e) => {
    e.stopPropagation();
    setIsDragging(true);
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    dragStart.current = { x: clientX, y: clientY };
    initialOffset.current = { x: generalOffsetX || 0, y: generalOffsetY || 0 };
  };

  const handleDragMove = (e) => {
    if (!isDragging || !onUpdateGeneralOffset) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    const deltaX = clientX - dragStart.current.x;
    const deltaY = clientY - dragStart.current.y;
    onUpdateGeneralOffset({
      x: Math.round(initialOffset.current.x + deltaX),
      y: Math.round(initialOffset.current.y + deltaY)
    });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('touchend', handleDragEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging]);

  // Normalize photos list
  const allPhotos = photos && photos.length > 0 
    ? photos 
    : (generalPhoto ? [generalPhoto] : []);

  // If in 3D Mode, render Three.js Interactive Viewer
  if (viewMode === '3d') {
    return (
      <div className="space-y-2 w-full max-w-[360px] sm:max-w-[390px] mx-auto">
        {/* View Mode Toggle Header */}
        <div className="flex items-center justify-between px-2">
          <span className="text-[11px] font-bold text-white flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="uppercase tracking-wider">3D Orbit Mode</span>
          </span>

          <div className="inline-flex rounded-xl bg-black/60 p-0.5 border border-white/10">
            <button
              onClick={() => setViewMode('2d')}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
            >
              <Image className="w-3 h-3" />
              <span>2D Studio</span>
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#E5A93C] text-black shadow cursor-pointer flex items-center space-x-1"
            >
              <Box className="w-3 h-3" />
              <span>3D Rotate</span>
            </button>
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <ThreeDProductViewer
          productType={productType}
          photos={allPhotos}
          singlePhoto={generalPhoto}
          heading={generalHeading}
          subtext={generalSubtext}
          font={generalFont}
          textColor={generalTextColor}
          fontSize={generalFontSize}
          shirtColor={shirtColor}
          onSwitchTo2D={() => setViewMode('2d')}
          className={className}
        />
      </div>
    );
  }

  // If T-Shirt or Jersey in 2D mode, render the specialized dual-view TShirtCanvas
  if (productType === 'tshirt') {
    return (
      <div className="space-y-2 w-full max-w-[360px] sm:max-w-[390px] mx-auto">
        {/* View Mode Switcher */}
        <div className="flex items-center justify-between px-2">
          <span className="text-[11px] font-bold text-slate-300">
            Studio Apparel View
          </span>
          <div className="inline-flex rounded-xl bg-black/60 p-0.5 border border-white/10">
            <button
              onClick={() => setViewMode('2d')}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#E5A93C] text-black shadow cursor-pointer flex items-center space-x-1"
            >
              <Image className="w-3 h-3" />
              <span>2D Studio</span>
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
            >
              <Box className="w-3 h-3" />
              <span>3D View</span>
            </button>
          </div>
        </div>

        <TShirtCanvas
          styleType={styleType}
          view={view}
          shirtColor={shirtColor}
          frontText={frontText}
          frontSubtext={frontSubtext}
          frontFont={frontFont}
          frontTextColor={frontTextColor}
          frontFontSize={frontFontSize}
          frontOffsetX={frontOffsetX}
          frontOffsetY={frontOffsetY}
          onUpdateFrontOffset={onUpdateFrontOffset}
          frontImage={frontImage}
          frontImageScale={frontImageScale}
          backText={backText}
          backJerseyNumber={backJerseyNumber}
          backFont={backFont}
          backTextColor={backTextColor}
          backFontSize={backFontSize}
          backOffsetX={backOffsetX}
          backOffsetY={backOffsetY}
          onUpdateBackOffset={onUpdateBackOffset}
          backImage={backImage}
          backImageScale={backImageScale}
          className={className}
        />
      </div>
    );
  }

  // Product Mockup Configurations
  const getProductConfig = () => {
    switch (productType) {
      case 'mug':
        return {
          mockupSrc: '/mockups/mockup-mug.jpg',
          name: 'Ceramic Coffee / Magic Mug',
          badge: '☕ 325ml Sublimation Mug',
          printArea: {
            top: '48%',
            left: '46%',
            width: '180px',
            maxHeight: '190px'
          },
          imageStyle: {
            borderRadius: '10px',
            boxShadow: 'inset 0 0 12px rgba(0,0,0,0.15)'
          }
        };

      case 'bottle':
        return {
          mockupSrc: '/mockups/mockup-bottle.jpg',
          name: 'Sports Sipper Water Bottle',
          badge: '💧 Aluminum Sublimation Bottle',
          printArea: {
            top: '55%',
            left: '50%',
            width: '130px',
            maxHeight: '210px'
          },
          imageStyle: {
            borderRadius: '6px'
          }
        };

      case 'stone':
        return {
          mockupSrc: '/mockups/mockup-slate.jpg',
          name: 'Mountain Rock Slate Plaque',
          badge: '🗿 Natural Chiseled Rock Slate',
          printArea: {
            top: '46%',
            left: '50%',
            width: '220px',
            maxHeight: '180px'
          },
          imageStyle: {
            borderRadius: '8px',
            filter: 'contrast(1.05)'
          }
        };

      case 'keychain':
        return {
          mockupSrc: '/mockups/mockup-keychain.jpg',
          name: 'Acrylic Photo Keychain',
          badge: '🔑 Crystal Acrylic Keychain',
          printArea: {
            top: '58%',
            left: '50%',
            width: '135px',
            maxHeight: '140px'
          },
          imageStyle: {
            borderRadius: '12px'
          }
        };

      case 'mousepad':
      default:
        return {
          mockupSrc: '/products/mousepad.jpg',
          name: 'Desk & Gaming Mousepad',
          badge: '💻 Micro-Woven Textile Mousepad',
          printArea: {
            top: '50%',
            left: '50%',
            width: '230px',
            maxHeight: '170px'
          },
          imageStyle: {
            borderRadius: '12px'
          }
        };
    }
  };

  const config = getProductConfig();

  return (
    <div className="space-y-2 w-full max-w-[360px] sm:max-w-[390px] mx-auto">
      
      {/* 2D vs 3D VIEW SWITCHER */}
      <div className="flex items-center justify-between px-2">
        <span className="text-[11px] font-bold text-slate-300 flex items-center space-x-1.5">
          <span>{config.name}</span>
        </span>

        <div className="inline-flex rounded-xl bg-black/60 p-0.5 border border-white/10">
          <button
            onClick={() => setViewMode('2d')}
            className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#E5A93C] text-black shadow cursor-pointer flex items-center space-x-1"
          >
            <Image className="w-3 h-3" />
            <span>2D Studio</span>
          </button>
          <button
            onClick={() => setViewMode('3d')}
            className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
          >
            <Box className="w-3 h-3 text-[#E5A93C]" />
            <span>3D Orbit View 🔄</span>
          </button>
        </div>
      </div>

      {/* 2D STUDIO MOCKUP CANVAS */}
      <div className={`relative w-full aspect-[4/5] sm:aspect-[2/3] mx-auto rounded-3xl overflow-hidden shadow-2xl bg-[#121622] select-none border border-white/10 ${className}`}>
        
        {/* 1. PHOTOREALISTIC BASE PRODUCT MOCKUP */}
        <div className="relative w-full h-full flex items-center justify-center p-1">
          <img
            src={config.mockupSrc}
            alt={config.name}
            className="w-full h-full object-contain pointer-events-none"
          />

          {/* 2. INTERACTIVE PRINTABLE DESIGN LAYER */}
          <div
            onMouseDown={handleDragStart}
            onTouchStart={handleDragStart}
            className="absolute pointer-events-auto cursor-move active:cursor-grabbing select-none text-center group"
            style={{
              top: `calc(${config.printArea.top} + ${generalOffsetY}px)`,
              left: `calc(${config.printArea.left} + ${generalOffsetX}px)`,
              transform: 'translate(-50%, -50%)',
              maxWidth: config.printArea.width,
              width: '100%'
            }}
            title="Click & Drag to reposition on product"
          >
            {/* Subtle Hover Box indicating Draggable Print Area */}
            <div className="absolute -inset-2 rounded-xl border border-dashed border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500/10 pointer-events-none" />

            {/* CUSTOM UPLOADED PHOTOS (1, 2, 3, or 4 photos wrap) */}
            {allPhotos.length > 0 && (
              <div 
                className="relative mx-auto mb-1.5 flex items-center justify-center pointer-events-none"
                style={{
                  transform: `scale(${generalPhotoScale / 100})`,
                  transformOrigin: 'center center'
                }}
              >
                {allPhotos.length === 1 && (
                  <div className="relative overflow-hidden shadow-md" style={config.imageStyle}>
                    <img
                      src={allPhotos[0]}
                      alt="Custom Print"
                      className="max-h-36 max-w-[140px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                  </div>
                )}

                {allPhotos.length === 2 && (
                  <div className="grid grid-cols-2 gap-1.5 w-full">
                    {allPhotos.map((p, i) => (
                      <div key={i} className="relative overflow-hidden shadow-md" style={config.imageStyle}>
                        <img
                          src={p}
                          alt={`Photo ${i + 1}`}
                          className="h-28 w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                      </div>
                    ))}
                  </div>
                )}

                {allPhotos.length === 3 && (
                  <div className="grid grid-cols-3 gap-1 w-full">
                    {allPhotos.map((p, i) => (
                      <div key={i} className="relative overflow-hidden shadow-md" style={config.imageStyle}>
                        <img
                          src={p}
                          alt={`Photo ${i + 1}`}
                          className="h-24 w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {allPhotos.length >= 4 && (
                  <div className="grid grid-cols-2 gap-1 w-full">
                    {allPhotos.slice(0, 4).map((p, i) => (
                      <div key={i} className="relative overflow-hidden shadow-md" style={config.imageStyle}>
                        <img
                          src={p}
                          alt={`Photo ${i + 1}`}
                          className="h-16 w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* CUSTOM PRINT TEXT / NAMES */}
            {generalHeading && (
              <p
                className="font-extrabold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight uppercase"
                style={{
                  fontFamily: generalFont,
                  color: generalTextColor,
                  fontSize: `${generalFontSize}px`
                }}
              >
                {generalHeading}
              </p>
            )}

            {/* SUBTEXT / DATE / SLOGAN */}
            {generalSubtext && (
              <p
                className="font-semibold tracking-wider mt-0.5 opacity-90 drop-shadow leading-snug"
                style={{
                  fontFamily: generalFont,
                  color: generalTextColor,
                  fontSize: `${Math.max(8, generalFontSize * 0.6)}px`
                }}
              >
                {generalSubtext}
              </p>
            )}

            <span className="text-[9px] text-[#E5A93C] font-mono opacity-0 group-hover:opacity-90 block mt-0.5 bg-black/60 px-1.5 py-0.5 rounded mx-auto w-fit">
              ✥ Drag with mouse
            </span>
          </div>
        </div>

        {/* 3. PRODUCT BADGE & STATUS */}
        <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between pointer-events-none text-[10px] font-bold">
          <span className="bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-white uppercase tracking-wider">
            {config.badge}
          </span>
          <button
            onClick={() => setViewMode('3d')}
            className="pointer-events-auto bg-black/85 hover:bg-black backdrop-blur-md px-2.5 py-1 rounded-lg border border-[#E5A93C]/40 text-[#F5C563] uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-colors"
          >
            <Box className="w-3 h-3 text-[#E5A93C]" />
            <span>Open 3D Rotate 🔄</span>
          </button>
        </div>

      </div>
    </div>
  );
}
