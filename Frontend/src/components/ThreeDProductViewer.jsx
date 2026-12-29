import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Maximize2, Sparkles, Move, Play, Pause, RefreshCw } from 'lucide-react';

/**
 * ThreeDProductViewer - High-Performance WebGL 3D Product Canvas
 * Supports real 360° mouse drag rotation for:
 * - Mug (325ml Ceramic Coffee / Magic Mug with handle, hollow interior & coffee)
 * - Bottle (Stainless Steel Sports Sipper Bottle with cap)
 * - Rock Slate (Metamorphic Mountain Stone on display stands)
 * - Keychain (Acrylic Crystal Photo Keychain)
 * - T-Shirt (3D Torso Mannequin)
 */
export default function ThreeDProductViewer({
  productType = 'mug', // 'mug' | 'bottle' | 'stone' | 'keychain' | 'tshirt'
  photos = [],         // Array of photo data URLs [photo1, photo2, photo3, photo4]
  singlePhoto = null,  // Fallback single photo
  layout = 'auto',     // 'single' | 'duo' | 'triple' | 'quad' | 'auto'
  heading = '',
  subtext = '',
  font = 'Playfair Display',
  textColor = '#0B0F17',
  fontSize = 20,
  shirtColor = '#FFFFFF',
  onSwitchTo2D,
  className = ''
}) {
  const mountRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasWebGLError, setHasWebGLError] = useState(false);
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const meshGroupRef = useRef(null);
  const textureRef = useRef(null);

  // Normalize photos array
  const allPhotos = photos && photos.length > 0 
    ? photos 
    : (singlePhoto ? [singlePhoto] : []);

  // 1. DYNAMIC TEXTURE GENERATION ON OFFSCREEN CANVAS
  const generateTextureCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Background base
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle porcelain texture gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0, 'rgba(240, 242, 245, 0.5)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
    grad.addColorStop(1, 'rgba(240, 242, 245, 0.5)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render Text at Top / Center
    if (heading) {
      ctx.save();
      ctx.font = `bold ${Math.round(fontSize * 3.2)}px "${font}", serif, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;
      ctx.fillText(heading.toUpperCase(), canvas.width / 2, 220);
      ctx.restore();
    }

    if (subtext) {
      ctx.save();
      ctx.font = `italic 600 ${Math.round(fontSize * 1.8)}px "${font}", serif, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 6;
      ctx.fillText(subtext, canvas.width / 2, 300);
      ctx.restore();
    }

    // Default Brand Logo if no photos uploaded
    if (allPhotos.length === 0) {
      ctx.save();
      ctx.font = `bold 64px "Outfit", sans-serif`;
      ctx.fillStyle = '#E5A93C';
      ctx.textAlign = 'center';
      ctx.fillText('CREATIVE PRINTING STUDIO', canvas.width / 2, 540);
      ctx.font = `italic 36px "Playfair Display", serif`;
      ctx.fillStyle = '#64748B';
      ctx.fillText('"Turn Your Memories Into Timeless Gifts"', canvas.width / 2, 610);
      ctx.restore();
    }

    return canvas;
  };

  // Helper to draw photos onto canvas once loaded
  const drawPhotosOnCanvas = (canvas, callback) => {
    const ctx = canvas.getContext('2d');
    if (allPhotos.length === 0) {
      if (callback) callback();
      return;
    }

    let loadedCount = 0;
    const photoCount = allPhotos.length;

    // Printable Wrap Zone on Canvas: from y: 340 to y: 880 (height: 540)
    const printY = 340;
    const printHeight = 520;
    const margin = 40;
    const totalPrintWidth = canvas.width - 240;
    const startX = 120;

    allPhotos.forEach((src, idx) => {
      const img = new Image();
      if (src && !src.startsWith('data:') && !src.startsWith('/') && !src.startsWith('.')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        let x, y, w, h;

        if (photoCount === 1) {
          // 1 Photo: Centered Hero Display
          w = 560;
          h = printHeight;
          x = (canvas.width - w) / 2;
          y = printY;
        } else if (photoCount === 2) {
          // 2 Photos: Side-by-Side Duo Wrap
          w = (totalPrintWidth - margin) / 2;
          h = printHeight;
          x = startX + idx * (w + margin);
          y = printY;
        } else if (photoCount === 3) {
          // 3 Photos: Left, Center, Right Panoramic Wrap
          w = (totalPrintWidth - margin * 2) / 3;
          h = printHeight;
          x = startX + idx * (w + margin);
          y = printY;
        } else {
          // 4 Photos: Quad Collage
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          w = (totalPrintWidth - margin) / 2;
          h = (printHeight - margin) / 2;
          x = startX + col * (w + margin);
          y = printY + row * (h + margin);
        }

        ctx.save();
        // Rounded clip for each photo
        const radius = 24;
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + w - radius, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        ctx.lineTo(x + w, y + h - radius);
        ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        ctx.lineTo(x + radius, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        ctx.clip();

        // Object cover fit
        const imgRatio = img.width / img.height;
        const targetRatio = w / h;
        let sx, sy, sw, sh;
        if (imgRatio > targetRatio) {
          sh = img.height;
          sw = img.height * targetRatio;
          sx = (img.width - sw) / 2;
          sy = 0;
        } else {
          sw = img.width;
          sh = img.width / targetRatio;
          sx = 0;
          sy = (img.height - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
        ctx.restore();

        // Elegant border & gloss sheen
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, w, h);
        ctx.restore();

        loadedCount++;
        if (loadedCount === photoCount && callback) {
          callback();
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount === photoCount && callback) {
          callback();
        }
      };

      img.src = src;
    });
  };

  // 2. THREE.JS SCENE SETUP & RENDER LOOP
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer = null;
    let animationFrameId = null;
    let handleResize = null;

    try {
      const width = container.clientWidth || 360;
      const height = container.clientHeight || 440;

      // Scene
      const scene = new THREE.Scene();

      // Camera
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
      camera.position.set(0, 0.8, 6.2);

      // WebGL Renderer with High-DPI support & Antialiasing
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Studio Lights
      const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.4);
      scene.add(ambientLight);

      const mainLight = new THREE.DirectionalLight(0xFFF7ED, 2.2);
      mainLight.position.set(5, 7, 5);
      mainLight.castShadow = true;
      scene.add(mainLight);

      const fillLight = new THREE.DirectionalLight(0xDBEAFE, 1.2);
      fillLight.position.set(-5, 3, 3);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xFDE68A, 1.8);
      rimLight.position.set(0, -4, -6);
      scene.add(rimLight);

      // Master Product Group
      const group = new THREE.Group();
      meshGroupRef.current = group;
      scene.add(group);

      // Canvas Texture
      const canvas = generateTextureCanvas();
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      textureRef.current = texture;

      drawPhotosOnCanvas(canvas, () => {
        texture.needsUpdate = true;
      });

      // =========================================================
      // BUILD 3D MODEL BASED ON PRODUCT TYPE
      // =========================================================
      if (productType === 'mug') {
        // 1. OUTER CERAMIC CYLINDER WITH WRAP TEXTURE
        const outerGeo = new THREE.CylinderGeometry(1.5, 1.5, 3.2, 64, 1, true);
        const outerMat = new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.14,
          metalness: 0.05
        });
        const outerMesh = new THREE.Mesh(outerGeo, outerMat);
        outerMesh.castShadow = true;
        group.add(outerMesh);

        // 2. INNER CERAMIC WALL
        const innerGeo = new THREE.CylinderGeometry(1.4, 1.4, 3.15, 64, 1, true);
        const innerMat = new THREE.MeshStandardMaterial({
          color: 0xFDFDFD,
          roughness: 0.2,
          metalness: 0.02,
          side: THREE.BackSide
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        group.add(innerMesh);

        // 3. TOP RIM BEVEL RING
        const rimGeo = new THREE.RingGeometry(1.4, 1.5, 64);
        const rimMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.15 });
        const rimMesh = new THREE.Mesh(rimGeo, rimMat);
        rimMesh.rotation.x = -Math.PI / 2;
        rimMesh.position.y = 1.6;
        group.add(rimMesh);

        // 4. BOTTOM BASE
        const baseGeo = new THREE.CircleGeometry(1.5, 64);
        const baseMat = new THREE.MeshStandardMaterial({ color: 0xF0F0F0, roughness: 0.3 });
        const baseMesh = new THREE.Mesh(baseGeo, baseMat);
        baseMesh.rotation.x = Math.PI / 2;
        baseMesh.position.y = -1.6;
        group.add(baseMesh);

        // 5. RICH HOT COFFEE INSIDE
        const coffeeGeo = new THREE.CircleGeometry(1.39, 64);
        const coffeeMat = new THREE.MeshStandardMaterial({
          color: 0x1A0E08,
          roughness: 0.08,
          metalness: 0.2
        });
        const coffeeMesh = new THREE.Mesh(coffeeGeo, coffeeMat);
        coffeeMesh.rotation.x = -Math.PI / 2;
        coffeeMesh.position.y = 1.1; // Hot coffee level
        group.add(coffeeMesh);

        // 6. C-HANDLE ATTACHED TO SIDE
        const handleGeo = new THREE.TorusGeometry(0.9, 0.18, 32, 64, Math.PI * 1.15);
        const handleMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.14, metalness: 0.04 });
        const handleMesh = new THREE.Mesh(handleGeo, handleMat);
        handleMesh.rotation.z = -Math.PI / 2 - 0.25;
        handleMesh.position.set(1.55, 0.05, 0);
        handleMesh.castShadow = true;
        group.add(handleMesh);

      } else if (productType === 'bottle') {
        // 1. MAIN BOTTLE BODY
        const bodyGeo = new THREE.CylinderGeometry(1.15, 1.15, 3.6, 64);
        const bodyMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.18, metalness: 0.15 });
        const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
        bodyMesh.castShadow = true;
        group.add(bodyMesh);

        // 2. TAPERED NECK
        const neckGeo = new THREE.CylinderGeometry(0.55, 1.15, 0.8, 64);
        const neckMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.18 });
        const neckMesh = new THREE.Mesh(neckGeo, neckMat);
        neckMesh.position.y = 2.2;
        group.add(neckMesh);

        // 3. BLACK SPORT CAP
        const capGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.7, 64);
        const capMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3 });
        const capMesh = new THREE.Mesh(capGeo, capMat);
        capMesh.position.y = 2.9;
        group.add(capMesh);

        // 4. CAP CARRY LOOP
        const loopGeo = new THREE.TorusGeometry(0.4, 0.1, 16, 32);
        const loopMesh = new THREE.Mesh(loopGeo, capMat);
        loopMesh.rotation.y = Math.PI / 2;
        loopMesh.position.set(0, 3.4, 0);
        group.add(loopMesh);

      } else if (productType === 'stone') {
        // 1. SLATE SLAB
        const slateGeo = new THREE.BoxGeometry(3.6, 2.7, 0.25);
        const materials = [
          new THREE.MeshStandardMaterial({ color: 0x1F2937, roughness: 0.8 }), // right
          new THREE.MeshStandardMaterial({ color: 0x1F2937, roughness: 0.8 }), // left
          new THREE.MeshStandardMaterial({ color: 0x1F2937, roughness: 0.8 }), // top
          new THREE.MeshStandardMaterial({ color: 0x1F2937, roughness: 0.8 }), // bottom
          new THREE.MeshStandardMaterial({ map: texture, roughness: 0.15, metalness: 0.05 }), // front photo face
          new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 })  // back rough slate
        ];
        const slateMesh = new THREE.Mesh(slateGeo, materials);
        slateMesh.castShadow = true;
        group.add(slateMesh);

        // 2. TWO BLACK DISPLAY FEET
        const footMat = new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.4 });
        const foot1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.9), footMat);
        foot1.position.set(-1.1, -1.35, 0.15);
        group.add(foot1);

        const foot2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.9), footMat);
        foot2.position.set(1.1, -1.35, 0.15);
        group.add(foot2);

      } else if (productType === 'keychain') {
        // 1. ACRYLIC TRANSPARENT CASING
        const casingGeo = new THREE.BoxGeometry(2.3, 3.1, 0.22);
        const casingMat = new THREE.MeshPhysicalMaterial({
          color: 0xFFFFFF,
          transmission: 0.9,
          opacity: 1,
          transparent: true,
          roughness: 0.05,
          ior: 1.5
        });
        const casingMesh = new THREE.Mesh(casingGeo, casingMat);
        group.add(casingMesh);

        // 2. INNER PHOTO INSERT
        const insertGeo = new THREE.BoxGeometry(2.1, 2.9, 0.05);
        const insertMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.2 });
        const insertMesh = new THREE.Mesh(insertGeo, insertMat);
        group.add(insertMesh);

        // 3. METALLIC CHROME RING
        const ringMat = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, metalness: 0.95, roughness: 0.1 });
        const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.08, 16, 64), ringMat);
        ringMesh.position.set(0, 2.3, 0);
        group.add(ringMesh);

      } else {
        // DEFAULT: 3D MANNEQUIN / APPAREL CYLINDER
        const tGeo = new THREE.CylinderGeometry(1.4, 1.25, 3.4, 64);
        const tMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.7, color: shirtColor === '#FFFFFF' ? 0xFFFFFF : shirtColor });
        const tMesh = new THREE.Mesh(tGeo, tMat);
        group.add(tMesh);
      }

      // Default starting orientation
      group.rotation.y = -0.4;
      group.rotation.x = 0.1;

      // Soft Studio Drop Shadow Ground Plane
      const shadowGeo = new THREE.PlaneGeometry(6, 6);
      const shadowMat = new THREE.ShadowMaterial({ opacity: 0.25 });
      const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -1.8;
      shadowPlane.receiveShadow = true;
      scene.add(shadowPlane);

      // 3. ANIMATION RENDER LOOP WITH SMOOTH ROTATION
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        // Auto-rotation if enabled and not currently dragging
        if (autoRotate && !isDraggingRef.current && meshGroupRef.current) {
          meshGroupRef.current.rotation.y += 0.008;
        }

        if (renderer && scene && camera) {
          try {
            renderer.render(scene, camera);
          } catch (renderErr) {
            console.warn('[ThreeDProductViewer] render error:', renderErr);
            cancelAnimationFrame(animationFrameId);
            setHasWebGLError(true);
            return;
          }
        }
      };
      animate();

      // Resize Handler
      handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 360;
        const h = container.clientHeight || 440;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

    } catch (err) {
      console.warn('[ThreeDProductViewer] WebGL Error caught:', err);
      setHasWebGLError(true);
    }

    return () => {
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (renderer) {
        try {
          renderer.dispose();
          if (container && renderer.domElement && container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
          }
        } catch (_) {}
      }
    };
  }, [productType, allPhotos.length, heading, subtext, font, textColor, fontSize, shirtColor]);

  // 4. MOUSE & TOUCH ORBIT ROTATION LISTENERS
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    setAutoRotate(false);
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    previousMousePositionRef.current = { x: clientX, y: clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !meshGroupRef.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    const deltaX = clientX - previousMousePositionRef.current.x;
    const deltaY = clientY - previousMousePositionRef.current.y;

    // Rotate 3D Group around Y (horizontal) and X (vertical)
    meshGroupRef.current.rotation.y += deltaX * 0.012;
    meshGroupRef.current.rotation.x = Math.max(-0.45, Math.min(0.45, meshGroupRef.current.rotation.x + deltaY * 0.008));

    previousMousePositionRef.current = { x: clientX, y: clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleResetView = () => {
    if (meshGroupRef.current) {
      meshGroupRef.current.rotation.set(0.1, -0.4, 0);
    }
  };

  if (hasWebGLError) {
    return (
      <div className={`relative w-full aspect-[4/5] sm:aspect-[2/3] max-w-[360px] sm:max-w-[390px] mx-auto rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#121724] to-[#090D15] border border-amber-500/30 flex flex-col items-center justify-center p-6 text-center ${className}`}>
        <Sparkles className="w-8 h-8 text-[#E5A93C] mb-2" />
        <h4 className="text-sm font-bold text-white mb-1">3D Orbit Studio</h4>
        <p className="text-xs text-slate-300 mb-4 leading-relaxed">
          WebGL preview initialized in 2D mode. Click below to continue customized live preview.
        </p>
        {onSwitchTo2D && (
          <button
            onClick={onSwitchTo2D}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-lg hover:brightness-110 transition-all"
          >
            Switch to 2D Studio
          </button>
        )}
      </div>
    );
  }

  return (
    <div 
      className={`relative w-full aspect-[4/5] sm:aspect-[2/3] max-w-[360px] sm:max-w-[390px] mx-auto rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-b from-[#121724] to-[#090D15] select-none border border-amber-500/30 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center" />

      {/* 3D Top Badge & Controls Toolbar */}
      <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none text-xs">
        <span className="bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10 text-white font-bold flex items-center space-x-1.5 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-[#E5A93C]" />
          <span>Real 3D Interactive Model</span>
        </span>

        {/* Orbit Action Buttons */}
        <div className="pointer-events-auto flex items-center space-x-1 bg-black/80 backdrop-blur-md p-1 rounded-xl border border-white/10 shadow-lg">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
              autoRotate ? 'bg-[#E5A93C] text-black shadow' : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title={autoRotate ? "Pause Auto-Spin" : "Auto-Spin 360°"}
          >
            {autoRotate ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span className="text-[10px] hidden sm:inline">{autoRotate ? 'Spinning' : 'Spin'}</span>
          </button>

          <button
            onClick={handleResetView}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-xs"
            title="Reset to Front View"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Bottom Hint Pill */}
      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between pointer-events-none text-[10px] font-bold">
        <span className="bg-black/90 backdrop-blur-md px-3 py-1 rounded-xl border border-amber-500/40 text-[#F5C563] uppercase tracking-wider flex items-center space-x-1.5 shadow-xl">
          <Move className="w-3 h-3 text-[#E5A93C] animate-pulse" />
          <span>Drag with mouse to rotate 360°</span>
        </span>

        <span className="bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-slate-300 font-mono">
          {allPhotos.length > 0 ? `${allPhotos.length} Photo${allPhotos.length > 1 ? 's' : ''} Wrapped` : 'Sample Wrap'}
        </span>
      </div>
    </div>
  );
}
