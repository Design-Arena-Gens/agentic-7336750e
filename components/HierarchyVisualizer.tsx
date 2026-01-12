'use client'

import { useState, useEffect } from 'react'
import { Network, Layers, Zap } from 'lucide-react'

interface Node {
  id: string
  label: string
  level: number
  agent: string
  children: Node[]
  x: number
  y: number
}

export function HierarchyVisualizer() {
  const [tree, setTree] = useState<Node | null>(null)
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  useEffect(() => {
    const sampleTree: Node = {
      id: 'root',
      label: 'Orchestrator',
      level: 0,
      agent: 'Master Agent',
      x: 400,
      y: 50,
      children: [
        {
          id: 'analyst',
          label: 'Analyst',
          level: 1,
          agent: 'Research Agent',
          x: 200,
          y: 150,
          children: [
            { id: 'data-1', label: 'Data Collector', level: 2, agent: 'Specialist', x: 100, y: 250, children: [] },
            { id: 'data-2', label: 'Data Processor', level: 2, agent: 'Specialist', x: 200, y: 250, children: [] }
          ]
        },
        {
          id: 'architect',
          label: 'Architect',
          level: 1,
          agent: 'Design Agent',
          x: 400,
          y: 150,
          children: [
            { id: 'design-1', label: 'UI Designer', level: 2, agent: 'Specialist', x: 350, y: 250, children: [] },
            { id: 'design-2', label: 'System Designer', level: 2, agent: 'Specialist', x: 450, y: 250, children: [] }
          ]
        },
        {
          id: 'builder',
          label: 'Builder',
          level: 1,
          agent: 'Implementation Agent',
          x: 600,
          y: 150,
          children: [
            { id: 'build-1', label: 'Frontend Dev', level: 2, agent: 'Specialist', x: 550, y: 250, children: [] },
            { id: 'build-2', label: 'Backend Dev', level: 2, agent: 'Specialist', x: 650, y: 250, children: [] }
          ]
        }
      ]
    }
    setTree(sampleTree)
  }, [])

  const renderNode = (node: Node) => {
    const isHovered = hoveredNode === node.id
    const color = node.level === 0 ? '#a855f7' : node.level === 1 ? '#ec4899' : '#3b82f6'

    return (
      <g key={node.id}>
        {node.children.map(child => (
          <line
            key={`${node.id}-${child.id}`}
            x1={node.x}
            y1={node.y + 20}
            x2={child.x}
            y2={child.y - 20}
            stroke="#475569"
            strokeWidth="2"
            opacity="0.5"
          />
        ))}

        <g
          onMouseEnter={() => setHoveredNode(node.id)}
          onMouseLeave={() => setHoveredNode(null)}
          style={{ cursor: 'pointer' }}
        >
          <circle
            cx={node.x}
            cy={node.y}
            r={isHovered ? 35 : 30}
            fill={color}
            opacity={isHovered ? 1 : 0.8}
            style={{ transition: 'all 0.2s' }}
          />
          <text
            x={node.x}
            y={node.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold"
          >
            {node.label.split(' ')[0]}
          </text>
          {isHovered && (
            <g>
              <rect
                x={node.x - 60}
                y={node.y + 45}
                width="120"
                height="30"
                fill="#1e293b"
                rx="4"
                opacity="0.95"
              />
              <text
                x={node.x}
                y={node.y + 60}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#a855f7"
                fontSize="10"
              >
                {node.agent}
              </text>
            </g>
          )}
        </g>

        {node.children.map(child => renderNode(child))}
      </g>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Network className="w-6 h-6 text-purple-400" />
        <h2 className="text-2xl font-bold text-white">Agent Hierarchy Visualization</h2>
      </div>

      <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-700">
        <svg width="800" height="350" className="mx-auto">
          {tree && renderNode(tree)}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-purple-600/20 border border-purple-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-5 h-5 text-purple-400" />
            <h3 className="font-semibold text-white">Level 0</h3>
          </div>
          <p className="text-sm text-purple-200">Orchestrator - Master coordination</p>
        </div>

        <div className="bg-pink-600/20 border border-pink-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-5 h-5 text-pink-400" />
            <h3 className="font-semibold text-white">Level 1</h3>
          </div>
          <p className="text-sm text-pink-200">Domain Experts - Specialized coordination</p>
        </div>

        <div className="bg-blue-600/20 border border-blue-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Level 2+</h3>
          </div>
          <p className="text-sm text-blue-200">Specialists - Task execution</p>
        </div>
      </div>
    </div>
  )
}
