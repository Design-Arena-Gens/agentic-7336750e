'use client'

import { useState } from 'react'
import { ChevronRight, ChevronDown, Target, CheckCircle2, Circle } from 'lucide-react'

interface Task {
  id: string
  title: string
  description: string
  level: number
  subtasks: Task[]
  status: 'pending' | 'in-progress' | 'completed'
  agent?: string
}

export function TaskDecomposer() {
  const [input, setInput] = useState('')
  const [hierarchy, setHierarchy] = useState<Task | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set())

  const decomposeTask = async () => {
    if (!input.trim()) return

    setIsProcessing(true)

    // Simulate AI task decomposition
    await new Promise(resolve => setTimeout(resolve, 1500))

    const rootTask: Task = {
      id: '0',
      title: input,
      description: 'Primary objective',
      level: 0,
      status: 'pending',
      agent: 'Orchestrator',
      subtasks: generateSubtasks(input, 1)
    }

    setHierarchy(rootTask)
    setExpandedTasks(new Set(['0']))
    setIsProcessing(false)
  }

  const generateSubtasks = (parentTask: string, level: number): Task[] => {
    if (level > 3) return []

    const taskTypes = [
      { title: 'Research & Analysis', agent: 'Analyst' },
      { title: 'Planning & Design', agent: 'Architect' },
      { title: 'Implementation', agent: 'Builder' },
      { title: 'Testing & Validation', agent: 'Validator' }
    ]

    return taskTypes.slice(0, Math.min(4, 5 - level)).map((type, idx) => ({
      id: `${level}-${idx}`,
      title: type.title,
      description: `${type.title} phase for: ${parentTask}`,
      level,
      status: 'pending' as const,
      agent: type.agent,
      subtasks: level < 3 ? generateSubtasks(type.title, level + 1) : []
    }))
  }

  const toggleExpand = (taskId: string) => {
    const newExpanded = new Set(expandedTasks)
    if (newExpanded.has(taskId)) {
      newExpanded.delete(taskId)
    } else {
      newExpanded.add(taskId)
    }
    setExpandedTasks(newExpanded)
  }

  const renderTask = (task: Task, depth: number = 0) => {
    const isExpanded = expandedTasks.has(task.id)
    const hasSubtasks = task.subtasks.length > 0

    return (
      <div key={task.id} className="mb-2">
        <div
          className={`flex items-center gap-3 p-4 rounded-lg transition-all cursor-pointer ${
            depth === 0
              ? 'bg-purple-600/20 border border-purple-500/30'
              : 'bg-slate-700/30 border border-slate-600/30 hover:bg-slate-700/50'
          }`}
          style={{ marginLeft: `${depth * 24}px` }}
          onClick={() => hasSubtasks && toggleExpand(task.id)}
        >
          {hasSubtasks && (
            <div className="flex-shrink-0">
              {isExpanded ? (
                <ChevronDown className="w-5 h-5 text-purple-400" />
              ) : (
                <ChevronRight className="w-5 h-5 text-purple-400" />
              )}
            </div>
          )}

          <div className="flex-shrink-0">
            {task.status === 'completed' ? (
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            ) : (
              <Circle className="w-5 h-5 text-slate-400" />
            )}
          </div>

          <div className="flex-grow">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white">{task.title}</h3>
              {task.agent && (
                <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300">
                  {task.agent}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-400 mt-1">{task.description}</p>
          </div>

          <div className="flex-shrink-0">
            <span className={`text-xs px-3 py-1 rounded-full ${
              task.status === 'completed'
                ? 'bg-green-500/20 text-green-300'
                : task.status === 'in-progress'
                ? 'bg-blue-500/20 text-blue-300'
                : 'bg-slate-500/20 text-slate-300'
            }`}>
              Level {task.level}
            </span>
          </div>
        </div>

        {isExpanded && task.subtasks.map(subtask => renderTask(subtask, depth + 1))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-6 h-6 text-purple-400" />
        <h2 className="text-2xl font-bold text-white">Task Decomposition Engine</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-purple-300 mb-2">
            Enter Complex Task
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Build a full-stack e-commerce platform with AI recommendations"
            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 min-h-[100px]"
          />
        </div>

        <button
          onClick={decomposeTask}
          disabled={isProcessing || !input.trim()}
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-500/25"
        >
          {isProcessing ? 'Decomposing Task...' : 'Decompose Task'}
        </button>
      </div>

      {hierarchy && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-white mb-4">Hierarchical Task Structure</h3>
          <div className="space-y-2">
            {renderTask(hierarchy)}
          </div>
        </div>
      )}
    </div>
  )
}
