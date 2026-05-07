import * as d3 from 'd3'
import { useEffect, useRef } from 'react'
import type { AssociationRule } from '../../types'

interface GraphNode extends d3.SimulationNodeDatum {
  id: string
  weight: number
}

interface Props {
  rules: AssociationRule[]
}

export function AssociationNetwork({ rules }: Props) {
  const ref = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    if (!ref.current) return
    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()

    const nodesMap = new Map<string, GraphNode>()
    const links = rules.slice(0, 30).map((rule) => {
      const source = rule.antecedent.join(' + ')
      const target = rule.consequent.join(' + ')
      nodesMap.set(source, { id: source, weight: (nodesMap.get(source)?.weight ?? 0) + rule.confidence })
      nodesMap.set(target, { id: target, weight: (nodesMap.get(target)?.weight ?? 0) + rule.lift })
      return { source, target, confidence: rule.confidence, lift: rule.lift }
    })
    const nodes = Array.from(nodesMap.values())

    const width = 720
    const height = 450
    const simulation = d3
      .forceSimulation(nodes)
      .force('link', d3.forceLink<GraphNode, d3.SimulationLinkDatum<GraphNode>>(links).id((d) => d.id).distance(120))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2))

    const line = svg
      .append('g')
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', (d) => (d.lift > 2 ? '#3b82f6' : '#10b981'))
      .attr('stroke-width', (d) => 1 + d.confidence * 6)
      .attr('stroke-opacity', 0.6)

    const node = svg
      .append('g')
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .call(
        d3
          .drag<SVGGElement, GraphNode>()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart()
            d.fx = d.x
            d.fy = d.y
          })
          .on('drag', (event, d) => {
            d.fx = event.x
            d.fy = event.y
          })
          .on('end', (event, d) => {
            if (!event.active) simulation.alphaTarget(0)
            d.fx = null
            d.fy = null
          }),
      )

    node.append('circle')
      .attr('r', (d) => 8 + Math.min(d.weight * 2, 15))
      .attr('fill', '#0d1117')
      .attr('stroke', (d) => d.weight > 1 ? '#3b82f6' : '#94a3b8')
      .attr('stroke-width', 2)

    node.append('text')
      .text((d) => d.id.length > 15 ? d.id.substring(0, 12) + '...' : d.id)
      .attr('x', 12)
      .attr('y', 4)
      .attr('fill', '#f8fafc')
      .style('font-size', '10px')
      .style('font-family', 'Outfit, sans-serif')
      .style('pointer-events', 'none')

    node.append('title').text((d) => d.id)

    simulation.on('tick', () => {
      line
        .attr('x1', (d) => (d.source as d3.SimulationNodeDatum).x ?? 0)
        .attr('y1', (d) => (d.source as d3.SimulationNodeDatum).y ?? 0)
        .attr('x2', (d) => (d.target as d3.SimulationNodeDatum).x ?? 0)
        .attr('y2', (d) => (d.target as d3.SimulationNodeDatum).y ?? 0)
      node.attr('transform', (d) => `translate(${d.x ?? 0}, ${d.y ?? 0})`)
    })

    return () => {
      simulation.stop()
    }
  }, [rules])

  return (
    <svg 
      ref={ref} 
      viewBox="0 0 720 450" 
      preserveAspectRatio="xMidYMid meet"
      style={{ width: '100%', height: '100%' }}
      aria-label="Association network graph" 
    />
  )
}
