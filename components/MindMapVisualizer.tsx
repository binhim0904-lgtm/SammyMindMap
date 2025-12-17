
import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import type { MindMapNode } from '../types';

interface MindMapVisualizerProps {
  data: MindMapNode;
}

export const MindMapVisualizer: React.FC<MindMapVisualizerProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!data || !svgRef.current || !containerRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); 

    const container = containerRef.current;
    if (!container) return;
    
    const width = container.clientWidth;
    const margin = { top: 30, right: 150, bottom: 30, left: 150 };

    const root = d3.hierarchy(data);
    const dx = 25; // Vertical separation
    const dy = width / (root.height + 2); // Horizontal separation

    const tree = d3.tree<MindMapNode>().nodeSize([dx, dy]);
    const treeRoot = tree(root);

    let x0 = Infinity;
    let x1 = -x0;
    treeRoot.each(d => {
      if (d.x > x1) x1 = d.x;
      if (d.x < x0) x0 = d.x;
    });

    const height = x1 - x0 + dx * 2;

    svg.attr("viewBox", [-margin.left, x0 - margin.top, width, height])
       .style("font", "14px 'Inter', sans-serif")
       .style("user-select", "none");

    const g = svg.append("g")
      .attr("transform", `translate(0, ${-x0 + margin.top})`);

    const mainBranches = root.children ? root.children.map(c => c.data.name) : [];
    const color = d3.scaleOrdinal(d3.schemeTableau10).domain(mainBranches);

    const getNodeColor = (d: d3.HierarchyNode<MindMapNode>): string => {
        if (d.depth <= 1) return color(d.data.name);
        let ancestor = d;
        while (ancestor.depth > 1) {
            ancestor = ancestor.parent!;
        }
        return color(ancestor.data.name);
    }

    const linkGenerator = d3.link(d3.curveBumpX)
        .x((d: any) => d.y)
        .y((d: any) => d.x);

    g.append("g")
      .attr("fill", "none")
      .selectAll("path")
      .data(root.links())
      .join("path")
        .attr("stroke", d => getNodeColor(d.target))
        .attr("stroke-opacity", 0.7)
        .attr("stroke-width", 2)
        .attr("d", linkGenerator as any);

    const node = g.append("g")
      .selectAll("g")
      .data(root.descendants())
      .join("g")
        .attr("transform", d => `translate(${d.y},${d.x})`);

    node.append("circle")
      .attr("fill", d => getNodeColor(d))
      .attr("r", 5);

    node.append("text")
      .attr("x", d => d.children ? -10 : 10)
      .attr("dy", "0.32em")
      .attr("text-anchor", d => d.children ? "end" : "start")
      .text(d => d.data.name)
      .clone(true).lower()
      .attr("stroke", "white")
      .attr("stroke-width", 4);
      
    // Style root node
    const rootNode = node.filter(d => d.depth === 0);
    rootNode.select('circle').attr('r', 8);
    rootNode.select('text')
        .attr('text-anchor', 'middle')
        .attr('x', 0)
        .attr('y', -20)
        .style('font-size', '16px')
        .style('font-weight', 'bold');
        
    // Zoom functionality
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on("zoom", (event) => {
        g.attr("transform", event.transform.toString());
      });

    svg.call(zoom);

  }, [data]);

  return (
    <div ref={containerRef} className="w-full h-full">
        <svg ref={svgRef} className="w-full h-full"></svg>
    </div>
  );
};
