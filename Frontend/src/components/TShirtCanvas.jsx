import React, { useState, useRef, useEffect } from 'react';

/**
 * Photorealistic T-Shirt Canvas with Authentic Back View Overlays
 * - Sports Jersey: Uses the user's image with Front on left and Back on right.
 * - Round Neck & Polo: Uses real studio photography.
 *   When BACK VIEW is selected, realistically covers the front placket/throat scoop
 *   with high back collar, back yoke seam, and clean continuous back fabric.
 * - Interactive mouse/touch drag-and-drop to position text anywhere.
 */
export default function TShirtCanvas({
  styleType = 'round-neck', // 'round-neck' | 'polo' | 'sports-jersey'
  view = 'front',           // 'front' | 'back' | 'dual'
  shirtColor = '#FFFFFF',

  // Front Customization
  frontText = '',
  frontSubtext = '',
  frontFont = 'Outfit',
  frontTextColor = '#0B0F17',
  frontFontSize = 24,
  frontOffsetY = 0,
  frontOffsetX = 0,
  onUpdateFrontOffset,
  frontImage = null,
  frontImageScale = 100,

  // Back Customization
  backText = '',
  backJerseyNumber = '',
  backFont = 'Space Grotesk',
  backTextColor = '#0B0F17',
  backFontSize = 26,
  backOffsetY = 0,
  backOffsetX = 0,
  onUpdateBackOffset,
  backImage = null,
  backImageScale = 100,

  className = ''
}) {
  const isJersey = styleType === 'sports-jersey';
  const isFront = view === 'front';

  // Dragging state
  const [activeDragTarget, setActiveDragTarget] = useState(null);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const initialOffset = useRef({ x: 0, y: 0 });

  const handleDragStart = (e, target) => {
    e.stopPropagation();
    setActiveDragTarget(target);
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    dragStartPos.current = { x: clientX, y: clientY };

    if (target === 'front') {
      initialOffset.current = { x: frontOffsetX || 0, y: frontOffsetY || 0 };
    } else {
      initialOffset.current = { x: backOffsetX || 0, y: backOffsetY || 0 };
    }
  };

  const handleDragMove = (e) => {
    if (!activeDragTarget) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    const deltaX = clientX - dragStartPos.current.x;
    const deltaY = clientY - dragStartPos.current.y;

    const newX = Math.round(initialOffset.current.x + deltaX);
    const newY = Math.round(initialOffset.current.y + deltaY);

    if (activeDragTarget === 'front' && onUpdateFrontOffset) {
      onUpdateFrontOffset({ x: newX, y: newY });
    } else if (activeDragTarget === 'back' && onUpdateBackOffset) {
      onUpdateBackOffset({ x: newX, y: newY });
    }
  };

  const handleDragEnd = () => {
    setActiveDragTarget(null);
  };

  useEffect(() => {
    if (activeDragTarget) {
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
  }, [activeDragTarget]);

  // Determine mockup source (True studio photos for both Front and Back)
  const getMockupSource = () => {
    switch (styleType) {
      case 'polo':
        return view === 'back' ? '/mockups/mockup-polo-back.jpg' : '/mockups/mockup-polo.jpg';
      case 'sports-jersey':
        return '/mockups/mockup-jersey.jpg';
      case 'round-neck':
      default:
        return view === 'back' ? '/mockups/mockup-roundneck-back.jpg' : '/mockups/mockup-roundneck.jpg';
    }
  };

  const isWhite = shirtColor === '#FFFFFF';
  const isBlack = shirtColor === '#0B0F17' || shirtColor === '#000000';

  return (
    <div className={`relative w-full aspect-[2/3] max-w-[360px] sm:max-w-[390px] mx-auto rounded-3xl overflow-hidden shadow-2xl bg-[#141822] select-none border border-white/10 ${className}`}>
      
      {/* ========================================================= */}
      {/* CASE 1: SPORTS JERSEY                                     */}
      {/* ========================================================= */}
      {isJersey ? (
        <div className="relative w-full h-full flex items-center justify-center p-2">
          {/* Real Photo Mockup showing both Front and Back */}
          <img
            src="/mockups/mockup-jersey.jpg"
            alt="Sports Jersey Front & Back"
            className="w-full h-full object-contain"
            style={{
              // Zoom into front or back based on view
              transform: view === 'front' 
                ? 'scale(1.25) translateX(12%)' 
                : (view === 'back' ? 'scale(1.25) translateX(-12%)' : 'scale(1.0)')
            }}
          />

          {/* FRONT PRINT ON LEFT JERSEY */}
          {(view === 'front' || view === 'dual') && (
            <div
              onMouseDown={(e) => handleDragStart(e, 'front')}
              onTouchStart={(e) => handleDragStart(e, 'front')}
              className={`absolute pointer-events-auto cursor-move active:cursor-grabbing select-none text-center transition-all ${
                view === 'front' ? 'ring-2 ring-amber-400/80 rounded-xl p-1 bg-black/25' : 'opacity-90 hover:opacity-100'
              }`}
              style={{
                top: `calc(40% + ${frontOffsetY}px)`,
                left: `calc(${view === 'front' ? '46%' : '32%'} + ${frontOffsetX}px)`,
                transform: 'translate(-50%, -50%)',
                maxWidth: '140px'
              }}
              title="Front Print (Drag with mouse)"
            >
              {frontImage && (
                <div className="flex items-center justify-center mx-auto mb-1 pointer-events-none">
                  <img
                    src={frontImage}
                    alt="Front logo"
                    className="object-contain drop-shadow transition-all duration-150"
                    style={{
                      width: `${Math.round(85 * (frontImageScale / 100))}px`,
                      maxHeight: `${Math.round(85 * (frontImageScale / 100))}px`,
                      maxWidth: '135px'
                    }}
                  />
                </div>
              )}
              {frontText && (
                <p
                  className="font-black tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight uppercase"
                  style={{
                    fontFamily: frontFont,
                    color: frontTextColor,
                    fontSize: `${frontFontSize}px`
                  }}
                >
                  {frontText}
                </p>
              )}
              {frontSubtext && (
                <p
                  className="font-semibold tracking-wider opacity-90 drop-shadow mt-0.5 uppercase"
                  style={{
                    fontFamily: frontFont,
                    color: frontTextColor,
                    fontSize: `${Math.max(10, frontFontSize * 0.55)}px`
                  }}
                >
                  {frontSubtext}
                </p>
              )}
              <span className="text-[8px] text-[#E5A93C] font-mono block opacity-0 hover:opacity-100">
                [Front ✥]
              </span>
            </div>
          )}

          {/* BACK PRINT ON RIGHT JERSEY */}
          {(view === 'back' || view === 'dual') && (
            <div
              onMouseDown={(e) => handleDragStart(e, 'back')}
              onTouchStart={(e) => handleDragStart(e, 'back')}
              className={`absolute pointer-events-auto cursor-move active:cursor-grabbing select-none text-center transition-all ${
                view === 'back' ? 'ring-2 ring-amber-400/80 rounded-xl p-1 bg-black/25' : 'opacity-90 hover:opacity-100'
              }`}
              style={{
                top: `calc(38% + ${backOffsetY}px)`,
                left: `calc(${view === 'back' ? '52%' : '71%'} + ${backOffsetX}px)`,
                transform: 'translate(-50%, -50%)',
                maxWidth: '150px'
              }}
              title="Back Print (Drag with mouse)"
            >
              {backImage && (
                <div className="flex items-center justify-center mx-auto mb-1 pointer-events-none">
                  <img
                    src={backImage}
                    alt="Back graphic"
                    className="object-contain drop-shadow transition-all duration-150"
                    style={{
                      width: `${Math.round(95 * (backImageScale / 100))}px`,
                      maxHeight: `${Math.round(95 * (backImageScale / 100))}px`,
                      maxWidth: '145px'
                    }}
                  />
                </div>
              )}
              {backText && (
                <p
                  className="font-black tracking-widest drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)] leading-tight uppercase"
                  style={{
                    fontFamily: backFont,
                    color: backTextColor,
                    fontSize: `${backFontSize}px`
                  }}
                >
                  {backText}
                </p>
              )}
              {backJerseyNumber && (
                <p
                  className="font-black tracking-tighter drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)] leading-none mt-0.5 font-mono"
                  style={{
                    fontFamily: backFont,
                    color: backTextColor,
                    fontSize: `${Math.max(34, backFontSize * 2.2)}px`
                  }}
                >
                  {backJerseyNumber}
                </p>
              )}
              <span className="text-[8px] text-[#E5A93C] font-mono block opacity-0 hover:opacity-100">
                [Back ✥]
              </span>
            </div>
          )}
        </div>
      ) : (
        /* ========================================================= */
        /* CASE 2: ROUND NECK & POLO (With Real Back Neck Construction)*/
        /* ========================================================= */
        <div className="relative w-full h-full flex items-center justify-center">
          
          {/* Main Photorealistic Base Photo */}
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={getMockupSource()}
              alt={`${styleType} Mockup`}
              className="w-full h-full object-contain"
            />



            {/* Realistic Fabric Dye Tint Filter */}
            {!isWhite && (
              <div 
                className="absolute inset-0 pointer-events-none transition-colors duration-300"
                style={{
                  backgroundColor: shirtColor,
                  mixBlendMode: isBlack ? 'hard-light' : 'multiply',
                  opacity: isBlack ? 0.92 : 0.78
                }}
              />
            )}
          </div>

          {/* FRONT PRINT ITEM (When in Front View) */}
          {isFront && (
            <div
              onMouseDown={(e) => handleDragStart(e, 'front')}
              onTouchStart={(e) => handleDragStart(e, 'front')}
              className="absolute pointer-events-auto cursor-move active:cursor-grabbing select-none text-center group"
              style={{
                top: `calc(${styleType === 'polo' ? '46%' : '38%'} + ${frontOffsetY}px)`,
                left: `calc(50% + ${frontOffsetX}px)`,
                transform: 'translate(-50%, -50%)',
                maxWidth: '260px'
              }}
              title="Click & Drag front text"
            >
              <div className="absolute -inset-2 rounded-xl border border-dashed border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500/10 pointer-events-none" />
              
              {frontImage && (
                <div className="flex items-center justify-center mx-auto mb-1.5 pointer-events-none">
                  <img
                    src={frontImage}
                    alt="Front Print"
                    className="object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition-all duration-150"
                    style={{
                      width: `${Math.round(130 * (frontImageScale / 100))}px`,
                      maxHeight: `${Math.round(140 * (frontImageScale / 100))}px`,
                      maxWidth: '240px'
                    }}
                  />
                </div>
              )}
              {frontText && (
                <p
                  className="font-extrabold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] leading-tight uppercase"
                  style={{
                    fontFamily: frontFont,
                    color: frontTextColor,
                    fontSize: `${frontFontSize}px`
                  }}
                >
                  {frontText}
                </p>
              )}
              {frontSubtext && (
                <p
                  className="font-semibold tracking-wider mt-0.5 opacity-90 drop-shadow leading-snug uppercase"
                  style={{
                    fontFamily: frontFont,
                    color: frontTextColor,
                    fontSize: `${Math.max(8, frontFontSize * 0.55)}px`
                  }}
                >
                  {frontSubtext}
                </p>
              )}
              <span className="text-[9px] text-[#E5A93C] font-mono opacity-0 group-hover:opacity-90 block mt-0.5 bg-black/60 px-1 rounded mx-auto w-fit">
                ✥ Drag with mouse
              </span>
            </div>
          )}

          {/* BACK PRINT ITEM (When in Back View) */}
          {!isFront && (
            <div
              onMouseDown={(e) => handleDragStart(e, 'back')}
              onTouchStart={(e) => handleDragStart(e, 'back')}
              className="absolute pointer-events-auto cursor-move active:cursor-grabbing select-none text-center group"
              style={{
                top: `calc(${styleType === 'polo' ? '38%' : '32%'} + ${backOffsetY}px)`,
                left: `calc(50% + ${backOffsetX}px)`,
                transform: 'translate(-50%, -50%)',
                maxWidth: '260px'
              }}
              title="Click & Drag back text"
            >
              <div className="absolute -inset-2 rounded-xl border border-dashed border-amber-400/60 opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500/10 pointer-events-none" />
              
              {backImage && (
                <div className="flex items-center justify-center mx-auto mb-1.5 pointer-events-none">
                  <img
                    src={backImage}
                    alt="Back Print"
                    className="object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition-all duration-150"
                    style={{
                      width: `${Math.round(140 * (backImageScale / 100))}px`,
                      maxHeight: `${Math.round(150 * (backImageScale / 100))}px`,
                      maxWidth: '250px'
                    }}
                  />
                </div>
              )}
              {backText && (
                <p
                  className="font-black tracking-widest drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)] leading-tight uppercase"
                  style={{
                    fontFamily: backFont,
                    color: backTextColor,
                    fontSize: `${backFontSize}px`
                  }}
                >
                  {backText}
                </p>
              )}
              {backJerseyNumber && (
                <p
                  className="font-black tracking-tighter drop-shadow-[0_4px_10px_rgba(0,0,0,0.95)] leading-none mt-1 font-mono"
                  style={{
                    fontFamily: backFont,
                    color: backTextColor,
                    fontSize: `${Math.max(20, backFontSize * 2.0)}px`
                  }}
                >
                  {backJerseyNumber}
                </p>
              )}
              <span className="text-[9px] text-[#E5A93C] font-mono opacity-0 group-hover:opacity-90 block mt-0.5 bg-black/60 px-1 rounded mx-auto w-fit">
                ✥ Drag with mouse
              </span>
            </div>
          )}
        </div>
      )}

      {/* 4. BOTTOM BADGE & PERSPECTIVE STATUS */}
      <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between pointer-events-none text-[10px] font-bold">
        <span className="bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-white uppercase tracking-wider">
          {isJersey ? '🏏 IPL Jersey (Both Sides)' : styleType === 'polo' ? '👔 Collar Polo' : '👕 Round Neck'}
        </span>
        <span className="bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-[#F5C563] uppercase tracking-wider">
          {isJersey ? 'Side-by-Side View' : isFront ? '👕 Front View' : '🔄 True Back View'}
        </span>
      </div>

    </div>
  );
}
