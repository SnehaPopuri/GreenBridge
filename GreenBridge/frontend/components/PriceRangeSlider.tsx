import React, { useState, useRef, useEffect } from 'react';

interface PriceRangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  defaultMinValue?: number;
  defaultMaxValue?: number;
  onChange?: (minValue: number, maxValue: number) => void;
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  min = 0,
  max = 50,
  step = 1,
  defaultMinValue = 2,
  defaultMaxValue = 15,
  onChange
}) => {
  const [minValue, setMinValue] = useState(defaultMinValue);
  const [maxValue, setMaxValue] = useState(defaultMaxValue);
  const [isDraggingMin, setIsDraggingMin] = useState(false);
  const [isDraggingMax, setIsDraggingMax] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (type: 'min' | 'max') => {
    if (type === 'min') {
      setIsDraggingMin(true);
    } else {
      setIsDraggingMax(true);
    }
  };

  const handleMouseUp = () => {
    setIsDraggingMin(false);
    setIsDraggingMax(false);
    if (onChange) {
      onChange(minValue, maxValue);
    }
  };

  const calculateValue = (clientX: number) => {
    if (!sliderRef.current) return 0;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const value = Math.round((min + percent * (max - min)) / step) * step;
    return Math.max(min, Math.min(max, value));
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDraggingMin) {
      const newValue = calculateValue(e.clientX);
      if (newValue < maxValue - step) {
        setMinValue(newValue);
      }
    } else if (isDraggingMax) {
      const newValue = calculateValue(e.clientX);
      if (newValue > minValue + step) {
        setMaxValue(newValue);
      }
    }
  };

  useEffect(() => {
    if (isDraggingMin || isDraggingMax) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDraggingMin, isDraggingMax, minValue, maxValue]);

  const minPercent = ((minValue - min) / (max - min)) * 100;
  const maxPercent = ((maxValue - min) / (max - min)) * 100;

  const handleReset = () => {
    setMinValue(min);
    setMaxValue(max);
  };

  return (
    <div>
      <h3 className="text-lg font-bold mb-10 flex items-center justify-between">
        Price Range
        <span 
          className="text-xs font-normal text-text-muted cursor-pointer hover:text-primary"
          onClick={handleReset}
        >
          Reset
        </span>
      </h3>
      <div className="px-2">
        <div 
          ref={sliderRef}
          className="relative h-1 bg-border-light dark:bg-border-dark rounded-full mt-6 mb-6 cursor-pointer"
        >
          {/* Active Range */}
          <div 
            className="absolute h-full bg-primary rounded-full"
            style={{
              left: `${minPercent}%`,
              right: `${100 - maxPercent}%`
            }}
          />
          
          {/* Min Handle */}
          <div 
            className="absolute top-1/2 -mt-2 -ml-2 w-4 h-4 bg-primary rounded-full shadow cursor-pointer hover:scale-110 transition-transform"
            style={{ left: `${minPercent}%` }}
            onMouseDown={() => handleMouseDown('min')}
          >
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-medium bg-surface-dark text-white px-1.5 py-0.5 rounded shadow whitespace-nowrap">
              ${minValue}
            </span>
          </div>
          
          {/* Max Handle */}
          <div 
            className="absolute top-1/2 -mt-2 -ml-2 w-4 h-4 bg-primary rounded-full shadow cursor-pointer hover:scale-110 transition-transform"
            style={{ left: `${maxPercent}%` }}
            onMouseDown={() => handleMouseDown('max')}
          >
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs font-medium bg-surface-dark text-white px-1.5 py-0.5 rounded shadow whitespace-nowrap">
              ${maxValue}
            </span>
          </div>
        </div>
        
        <div className="flex justify-between text-sm text-text-muted">
          <span>Min: ${min}</span>
          <span>Max: ${max}+</span>
        </div>
      </div>
    </div>
  );
};

export default PriceRangeSlider;
