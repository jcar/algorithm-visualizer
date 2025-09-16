'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Bucket } from '@/types/visualization';

interface BucketVisualizationProps {
  buckets: Bucket[];
  width?: number;
  height?: number;
}

export default function BucketVisualization({ 
  buckets, 
  width = 800, 
  height = 400 
}: BucketVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !buckets.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 20, bottom: 60, left: 20 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Calculate bucket dimensions
    const bucketWidth = Math.min(80, innerWidth / buckets.length - 10);
    const bucketSpacing = innerWidth / buckets.length;

    // Draw buckets
    buckets.forEach((bucket, bucketIndex) => {
      const bucketX = bucketIndex * bucketSpacing + (bucketSpacing - bucketWidth) / 2;
      const bucketY = innerHeight - 100;

      // Bucket container (like a real bucket!)
      const bucketGroup = g.append("g")
        .attr("class", `bucket-${bucketIndex}`);

      // Bucket base shape
      bucketGroup.append("path")
        .attr("d", `
          M ${bucketX} ${bucketY}
          L ${bucketX + bucketWidth} ${bucketY}
          L ${bucketX + bucketWidth - 5} ${bucketY + 80}
          L ${bucketX + 5} ${bucketY + 80}
          Z
        `)
        .attr("fill", bucket.isActive ? "#ddd6fe" : "#f3f4f6")
        .attr("stroke", bucket.isActive ? "#8b5cf6" : "#d1d5db")
        .attr("stroke-width", bucket.isActive ? 3 : 2)
        .attr("opacity", 0.8);

      // Bucket rim
      bucketGroup.append("ellipse")
        .attr("cx", bucketX + bucketWidth / 2)
        .attr("cy", bucketY)
        .attr("rx", bucketWidth / 2)
        .attr("ry", 8)
        .attr("fill", bucket.isActive ? "#c4b5fd" : "#e5e7eb")
        .attr("stroke", bucket.isActive ? "#8b5cf6" : "#d1d5db")
        .attr("stroke-width", 2);

      // Bucket label
      bucketGroup.append("text")
        .attr("x", bucketX + bucketWidth / 2)
        .attr("y", bucketY - 15)
        .attr("text-anchor", "middle")
        .attr("fill", "#374151")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text(bucket.label);

      // Items in bucket (stacked)
      const itemHeight = 12;
      const itemWidth = bucketWidth - 20;
      const maxVisibleItems = 5;
      const visibleItems = bucket.items.slice(0, maxVisibleItems);
      
      visibleItems.forEach((item, itemIndex) => {
        const itemY = bucketY + 60 - (itemIndex * (itemHeight + 2));
        
        // Item rectangle
        bucketGroup.append("rect")
          .attr("x", bucketX + 10)
          .attr("y", itemY)
          .attr("width", itemWidth)
          .attr("height", itemHeight)
          .attr("fill", bucket.color || "#3b82f6")
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 1)
          .attr("rx", 3);

        // Item value
        bucketGroup.append("text")
          .attr("x", bucketX + bucketWidth / 2)
          .attr("y", itemY + itemHeight / 2 + 3)
          .attr("text-anchor", "middle")
          .attr("fill", "white")
          .attr("font-size", "10px")
          .attr("font-weight", "bold")
          .text(item);
      });

      // Show count if there are more items
      if (bucket.items.length > maxVisibleItems) {
        bucketGroup.append("text")
          .attr("x", bucketX + bucketWidth / 2)
          .attr("y", bucketY + 35)
          .attr("text-anchor", "middle")
          .attr("fill", "#6b7280")
          .attr("font-size", "10px")
          .text(`+${bucket.items.length - maxVisibleItems} more`);
      }

      // Item count at bottom
      bucketGroup.append("text")
        .attr("x", bucketX + bucketWidth / 2)
        .attr("y", bucketY + 100)
        .attr("text-anchor", "middle")
        .attr("fill", "#6b7280")
        .attr("font-size", "12px")
        .text(`(${bucket.items.length} items)`);
    });

  }, [buckets, width, height]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Buckets</h3>
        <p className="text-sm text-gray-600">
          Elements are distributed into buckets based on their values. Each bucket is then sorted individually.
        </p>
      </div>
      
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="w-full"
        viewBox={`0 0 ${width} ${height}`}
      />
      
      {/* Summary */}
      <div className="mt-4 text-sm text-gray-600">
        <div className="flex flex-wrap gap-4">
          {buckets.map((bucket, index) => (
            <div key={index} className="flex items-center">
              <div 
                className="w-4 h-4 rounded mr-2"
                style={{ backgroundColor: bucket.color || '#3b82f6' }}
              ></div>
              <span>{bucket.label}: {bucket.items.length} items</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}