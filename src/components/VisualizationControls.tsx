'use client';

import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { ControlsProps } from '@/types/visualization';

export default function VisualizationControls({
  isPlaying,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onStep,
  onReset,
  onSpeedChange,
  onStepChange,
}: ControlsProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
      {/* Main Controls */}
      <div className="flex items-center justify-center space-x-2">
        <button
          onClick={onReset}
          className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
          title="Reset"
        >
          <RotateCcw className="h-5 w-5 text-gray-600" />
        </button>
        
        <button
          onClick={() => onStep('backward')}
          disabled={currentStep === 0}
          className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Step backward"
        >
          <SkipBack className="h-5 w-5 text-gray-600" />
        </button>
        
        <button
          onClick={isPlaying ? onPause : onPlay}
          className="p-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="h-6 w-6" />
          ) : (
            <Play className="h-6 w-6" />
          )}
        </button>
        
        <button
          onClick={() => onStep('forward')}
          disabled={currentStep === totalSteps - 1}
          className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Step forward"
        >
          <SkipForward className="h-5 w-5 text-gray-600" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round((currentStep / (totalSteps - 1)) * 100)}%</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max={Math.max(0, totalSteps - 1)}
            value={currentStep}
            onChange={(e) => onStepChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
      </div>

      {/* Speed Control */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>Speed</span>
          <span>{speed < 500 ? 'Fast' : speed < 1500 ? 'Medium' : 'Slow'}</span>
        </div>
        <input
          type="range"
          min="250"
          max="2000"
          step="250"
          value={speed}
          onChange={(e) => onSpeedChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>Fast</span>
          <span>Slow</span>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #2563eb;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}