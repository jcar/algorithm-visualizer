'use client';

import { VisualizationStep } from '@/types/visualization';
import ArrayVisualization from './ArrayVisualization';
import HeapVisualization from './HeapVisualization';
import BucketVisualization from './BucketVisualization';
import SearchSpaceVisualization from './SearchSpaceVisualization';
import MergeTreeVisualization from './MergeTreeVisualization';
import TreeVisualization from './TreeVisualization';

interface DynamicVisualizationProps {
  step: VisualizationStep;
  width?: number;
  height?: number;
}

export default function DynamicVisualization({ 
  step, 
  width = 800, 
  height = 400 
}: DynamicVisualizationProps) {
  
  // Choose visualization based on the step's visualization type
  switch (step.visualizationType) {
    case 'heap':
      if (step.heapData) {
        return (
          <HeapVisualization 
            nodes={step.heapData} 
            width={width} 
            height={height}
          />
        );
      }
      break;
      
    case 'buckets':
      if (step.bucketsData) {
        return (
          <BucketVisualization 
            buckets={step.bucketsData} 
            width={width} 
            height={height}
          />
        );
      }
      break;
      
    case 'search-space':
      if (step.searchSpaceData) {
        return (
          <SearchSpaceVisualization 
            data={step.data}
            searchSpace={step.searchSpaceData}
            target={step.target}
            width={width} 
            height={height}
          />
        );
      }
      break;
      
    case 'merge-tree':
      if (step.mergeTree) {
        return (
          <MergeTreeVisualization 
            mergeTree={step.mergeTree}
            width={width} 
            height={height}
          />
        );
      }
      break;
      
    case 'tree':
      if (step.treeData) {
        return (
          <TreeVisualization 
            root={step.treeData.root}
            treeType={step.treeData.treeType}
            operation={step.treeData.operation}
            width={width} 
            height={height}
          />
        );
      }
      break;
      
    case 'frequency':
      if (step.frequencyData) {
        return (
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequency Count</h3>
            <div className="grid grid-cols-10 gap-2">
              {step.frequencyData.map((freq, index) => (
                <div 
                  key={index}
                  className={`text-center p-2 rounded ${freq.isActive ? 'bg-blue-100 border-blue-300' : 'bg-gray-50'} border`}
                >
                  <div className="font-bold">{freq.value}</div>
                  <div className="text-sm text-gray-600">({freq.count})</div>
                </div>
              ))}
            </div>
          </div>
        );
      }
      break;
      
    case 'partitioning':
      if (step.partitionData) {
        return (
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Sort Partitioning</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm text-gray-600">Pivot</div>
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                    {step.partitionData.pivotValue}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-center text-sm text-gray-600 mb-2">Left Partition (&lt; {step.partitionData.pivotValue})</div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {step.partitionData.leftPartition.map((value, index) => (
                      <div key={index} className="w-8 h-8 bg-blue-500 rounded text-white text-xs flex items-center justify-center">
                        {value}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-center text-sm text-gray-600 mb-2">Right Partition (≥ {step.partitionData.pivotValue})</div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {step.partitionData.rightPartition.map((value, index) => (
                      <div key={index} className="w-8 h-8 bg-green-500 rounded text-white text-xs flex items-center justify-center">
                        {value}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }
      break;
      
    // Default to array visualization
    case 'array':
    default:
      return (
        <ArrayVisualization 
          step={step} 
          width={width} 
          height={height}
        />
      );
  }
  
  // Fallback to array visualization
  return (
    <ArrayVisualization 
      step={step} 
      width={width} 
      height={height}
    />
  );
}