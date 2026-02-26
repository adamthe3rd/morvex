import { useState, useRef, useCallback, useEffect } from "react";
import {
  FiBell,
  FiShoppingBag,
  FiHeart,
  FiMenu,
  FiChevronLeft,
  FiRotateCw,
  FiRotateCcw,
  FiRefreshCw,
  FiChevronUp,
  FiChevronDown,
  FiX,
  FiImage,
  FiMaximize2,
  FiMove,
  FiType,
  FiSave,
  FiShoppingCart,
  FiTrash2
} from "react-icons/fi";

// Import images
import black from "./assets/hoodie-black.png";
import white from "./assets/hoodie-white.png";
import gray from "./assets/hoodie-gray.png";
import orange from "./assets/hoodie-orange.png";
import blue from "./assets/hoodie-blue.png";
import template1 from "./assets/1.png";
import template2 from "./assets/2.png";
import template3 from "./assets/3.png";
import template4 from "./assets/4.png";
import template5 from "./assets/5.png";
import template6 from "./assets/6.png";
import template7 from "./assets/7.png";
import template8 from "./assets/8.png";

const TEMPLATES = [
  { id: 1, img: template1, name: "Template 1" },
  { id: 2, img: template2, name: "Template 2" },
  { id: 3, img: template3, name: "Template 3" },
  { id: 4, img: template4, name: "Template 4" },
  { id: 5, img: template5, name: "Template 5" },
  { id: 6, img: template6, name: "Template 6" },
  { id: 7, img: template7, name: "Template 7" },
  { id: 8, img: template8, name: "Template 8" },
];

const COLORS = [
  { id: "black", name: "Black", value: "#000000", img: black },
  { id: "white", name: "White", value: "#FFFFFF", img: white },
  { id: "gray", name: "Gray", value: "#9CA3AF", img: gray },
  { id: "orange", name: "Orange", value: "#F97316", img: orange },
  { id: "blue", name: "Blue", value: "#2563EB", img: blue },
];

export default function ProductEditor() {
  // State
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [currentView, setCurrentView] = useState("front");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showTemplatesPanel, setShowTemplatesPanel] = useState(false);
  
  // Template manipulation state
  const [templatePosition, setTemplatePosition] = useState({ x: 50, y: 50 });
  const [templateSize, setTemplateSize] = useState(120);
  const [templateRotation, setTemplateRotation] = useState(0);
  
  // Interaction state
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  
  // Refs
  const containerRef = useRef(null);
  const templateRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const resizeStartRef = useRef({ x: 0, size: 0 });

  // ===== DRAG FUNCTIONALITY =====
  const handleDragStart = useCallback((e) => {
    if (!selectedTemplate) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    setIsDragging(true);
    
    // Store initial mouse position and template position
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      templateX: templatePosition.x,
      templateY: templatePosition.y
    };
    
    // Add global event listeners
    document.addEventListener('mousemove', handleDragMove);
    document.addEventListener('mouseup', handleDragEnd);
  }, [selectedTemplate, templatePosition]);

  const handleDragMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;
    
    const container = containerRef.current.getBoundingClientRect();
    
    // Calculate mouse movement in pixels
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;
    
    // Convert pixel delta to percentage of container
    const deltaXPercent = (deltaX / container.width) * 100;
    const deltaYPercent = (deltaY / container.height) * 100;
    
    // Calculate new position
    let newX = dragStartRef.current.templateX + deltaXPercent;
    let newY = dragStartRef.current.templateY + deltaYPercent;
    
    // Apply boundaries (0% to 100%)
    newX = Math.max(0, Math.min(newX, 100));
    newY = Math.max(0, Math.min(newY, 100));
    
    setTemplatePosition({ x: newX, y: newY });
  }, [isDragging]);

  const handleDragEnd = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      // Remove global event listeners
      document.removeEventListener('mousemove', handleDragMove);
      document.removeEventListener('mouseup', handleDragEnd);
    }
  }, [isDragging, handleDragMove]);

  // ===== RESIZE FUNCTIONALITY =====
  const handleResizeStart = useCallback((e) => {
    if (!selectedTemplate) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    setIsResizing(true);
    
    // Store initial mouse position and template size
    resizeStartRef.current = {
      x: e.clientX,
      size: templateSize
    };
    
    // Add global event listeners
    document.addEventListener('mousemove', handleResizeMove);
    document.addEventListener('mouseup', handleResizeEnd);
  }, [selectedTemplate, templateSize]);

  const handleResizeMove = useCallback((e) => {
    if (!isResizing) return;
    
    // Calculate size change based on horizontal mouse movement
    const delta = e.clientX - resizeStartRef.current.x;
    const scaleFactor = 0.5; // Adjust this to change resize sensitivity
    
    // Calculate new size with boundaries
    let newSize = resizeStartRef.current.size + (delta * scaleFactor);
    newSize = Math.max(30, Math.min(newSize, 300));
    
    setTemplateSize(newSize);
  }, [isResizing]);

  const handleResizeEnd = useCallback(() => {
    if (isResizing) {
      setIsResizing(false);
      // Remove global event listeners
      document.removeEventListener('mousemove', handleResizeMove);
      document.removeEventListener('mouseup', handleResizeEnd);
    }
  }, [isResizing, handleResizeMove]);

  // ===== TEMPLATE MANAGEMENT =====
  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setTemplatePosition({ x: 50, y: 50 });
    setTemplateSize(120);
    setTemplateRotation(0);
  };

  const handleApplyTemplate = () => {
    setShowTemplatesPanel(false);
  };

  const handleResetTemplate = () => {
    setTemplatePosition({ x: 50, y: 50 });
    setTemplateSize(120);
    setTemplateRotation(0);
  };

  const handleRemoveTemplate = () => {
    setSelectedTemplate(null);
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
  };

  const handleRotateTemplate = () => {
    setTemplateRotation(prev => (prev + 90) % 360);
  };

  // ===== EVENT LISTENER CLEANUP =====
  useEffect(() => {
    return () => {
      // Cleanup all event listeners
      document.removeEventListener('mousemove', handleDragMove);
      document.removeEventListener('mouseup', handleDragEnd);
      document.removeEventListener('mousemove', handleResizeMove);
      document.removeEventListener('mouseup', handleResizeEnd);
    };
  }, [handleDragMove, handleDragEnd, handleResizeMove, handleResizeEnd]);

  // ===== RENDER =====
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full max-w-[430px] mx-auto bg-white min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-100">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <FiChevronLeft className="text-xl text-gray-700" />
          </button>
          
          <h1 className="text-lg font-bold text-gray-900">MORVEX</h1>
          
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <FiBell className="text-lg text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <FiShoppingBag className="text-lg text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <FiHeart className="text-lg text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <FiMenu className="text-lg text-gray-700" />
            </button>
          </div>
        </header>

        {/* Toolbar */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
          <div className="flex gap-2">
            <button className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition">
              <FiRotateCcw className="text-sm" />
              UNDO
            </button>
            <button className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition">
              REDO
              <FiRotateCw className="text-sm" />
            </button>
          </div>
          <button className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition">
            <FiRefreshCw className="text-sm" />
            RESET
          </button>
        </div>

        {/* Product Display */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100">
          {/* View Toggle */}
          <div className="flex mb-6 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setCurrentView("front")}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex-1 ${
                currentView === "front" 
                  ? "bg-white text-gray-900 shadow-sm" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Front View
            </button>
            <button
              onClick={() => setCurrentView("back")}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex-1 ${
                currentView === "back" 
                  ? "bg-white text-gray-900 shadow-sm" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Back View
            </button>
          </div>

          {/* Product Image Container */}
          <div 
            ref={containerRef}
            className="relative w-full max-w-xs aspect-square"
          >
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs font-medium px-3 py-1 rounded-full z-10">
              {currentView === "front" ? "FRONT" : "BACK"}
            </div>
            
            {/* Product Base Image */}
            <img
              src={selectedColor.img}
              alt={`Custom Hoodie - ${currentView} view`}
              className="w-full h-full object-contain drop-shadow-xl"
            />
            
            {/* Template Overlay */}
            {selectedTemplate && (
              <div 
                className="absolute inset-0"
                style={{
                  cursor: isDragging ? 'grabbing' : 'default'
                }}
              >
                <div 
                  ref={templateRef}
                  className="absolute transition-transform"
                  style={{
                    left: `${templatePosition.x}%`,
                    top: `${templatePosition.y}%`,
                    transform: `translate(-50%, -50%) rotate(${templateRotation}deg)`,
                    width: `${templateSize}px`,
                    height: `${templateSize}px`,
                    cursor: isDragging ? 'grabbing' : 'move'
                  }}
                  onMouseDown={handleDragStart}
                >
                  {/* Template Image */}
                  <img 
                    src={selectedTemplate.img} 
                    alt={selectedTemplate.name}
                    className="w-full h-full object-contain drop-shadow-lg"
                    draggable="false"
                  />
                  
                  {/* Resize Handle */}
                  <div 
                    className="absolute -bottom-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center cursor-se-resize shadow-md z-20"
                    onMouseDown={handleResizeStart}
                  >
                    <FiMaximize2 className="text-white text-xs" />
                  </div>
                  
                  {/* Move Handle */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1 pointer-events-none">
                    <FiMove className="text-xs" />
                    Drag
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Template Controls */}
          {selectedTemplate && (
            <div className="mt-4 flex gap-3 bg-white/80 backdrop-blur-sm p-3 rounded-xl border border-gray-200">
              <button 
                onClick={handleResetTemplate}
                className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition"
              >
                <FiRefreshCw className="text-sm" />
                Reset
              </button>
              <button 
                onClick={handleRemoveTemplate}
                className="flex items-center gap-1 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm font-medium transition"
              >
                <FiTrash2 className="text-sm" />
                Remove
              </button>
            </div>
          )}
        </div>

        {/* Color Selection */}
        <div className="p-6 border-t border-gray-100">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            Select Color
          </h3>
          <div className="flex gap-3">
            {COLORS.map((color) => (
              <button
                key={color.id}
                onClick={() => handleColorSelect(color)}
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  transition-all duration-200 hover:scale-110 hover:shadow-md
                  ${selectedColor.id === color.id ? 'ring-2 ring-offset-2 ring-blue-500' : ''}
                `}
                style={{ backgroundColor: color.value }}
                aria-label={`Select ${color.name} color`}
              >
                {selectedColor.id === color.id && (
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Add Text & Templates Buttons */}
        <div className="p-6 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition flex items-center justify-center gap-2">
              <FiType className="text-lg" />
              Add Text
            </button>
            
            <button 
              onClick={() => setShowTemplatesPanel(true)}
              className="py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition flex items-center justify-center gap-2"
            >
              <FiImage className="text-lg" />
              Templates
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 border-t border-gray-100 bg-white">
          <div className="flex gap-3">
            <button className="flex-1 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition flex items-center justify-center gap-2">
              <FiSave className="text-lg" />
              Save Design
            </button>
            <button className="flex-1 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-black transition flex items-center justify-center gap-2">
              <FiShoppingCart className="text-lg" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Templates Panel */}
        {showTemplatesPanel && (
          <div className="fixed inset-0 z-50">
            <div 
              className="absolute inset-0 bg-black/50"
              onClick={() => setShowTemplatesPanel(false)}
            />
            
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[70vh] flex flex-col">
              <div className="p-6 border-b border-gray-100 flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Templates</h2>
                  <button
                    onClick={() => setShowTemplatesPanel(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <FiX className="text-xl" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Scroll to browse</span>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <FiChevronUp className="text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <FiChevronDown className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 grid grid-cols-3 gap-4">
                {TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => handleTemplateSelect(template)}
                    className={`
                      relative aspect-square rounded-xl overflow-hidden border-2
                      transition-all duration-200 hover:scale-[1.02]
                      ${selectedTemplate?.id === template.id 
                        ? 'border-blue-500 ring-2 ring-blue-500 ring-offset-2' 
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <img 
                      src={template.img} 
                      alt={template.name}
                      className="w-full h-full object-cover"
                    />
                    {selectedTemplate?.id === template.id && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="p-6 border-t border-gray-100 bg-white flex-shrink-0">
                <button
                  onClick={handleApplyTemplate}
                  className="w-full py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-black transition"
                >
                  Apply Template
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Global overlay when dragging/resizing */}
        {(isDragging || isResizing) && (
          <div className="fixed inset-0 z-40 cursor-grabbing" />
        )}
      </div>
    </div>
  );
}