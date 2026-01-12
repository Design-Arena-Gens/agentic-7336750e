'use client'

import { useState } from 'react'
import { Play, Pause, RotateCcw, Activity, CheckCircle, Clock, AlertCircle } from 'lucide-react'

interface AgentState {
  id: string
  name: string
  role: string
  status: 'idle' | 'running' | 'completed' | 'error'
  currentTask: string
  progress: number
  logs: string[]
}

export function AgentExecutor() {
  const [agents, setAgents] = useState<AgentState[]>([
    {
      id: '1',
      name: 'Orchestrator',
      role: 'Master Agent',
      status: 'idle',
      currentTask: 'Awaiting task assignment',
      progress: 0,
      logs: []
    },
    {
      id: '2',
      name: 'Analyst',
      role: 'Research Agent',
      status: 'idle',
      currentTask: 'Ready for analysis',
      progress: 0,
      logs: []
    },
    {
      id: '3',
      name: 'Builder',
      role: 'Implementation Agent',
      status: 'idle',
      currentTask: 'Ready to build',
      progress: 0,
      logs: []
    },
    {
      id: '4',
      name: 'Validator',
      role: 'Quality Agent',
      status: 'idle',
      currentTask: 'Ready to validate',
      progress: 0,
      logs: []
    }
  ])

  const [isExecuting, setIsExecuting] = useState(false)

  const startExecution = async () => {
    setIsExecuting(true)

    const tasks = [
      { agent: '1', task: 'Decomposing main objective', duration: 1000 },
      { agent: '2', task: 'Analyzing requirements', duration: 1500 },
      { agent: '3', task: 'Building components', duration: 2000 },
      { agent: '4', task: 'Validating outputs', duration: 1200 }
    ]

    for (const taskInfo of tasks) {
      setAgents(prev => prev.map(agent =>
        agent.id === taskInfo.agent
          ? {
              ...agent,
              status: 'running',
              currentTask: taskInfo.task,
              logs: [...agent.logs, `[${new Date().toLocaleTimeString()}] Started: ${taskInfo.task}`]
            }
          : agent
      ))

      // Simulate progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, taskInfo.duration / 10))
        setAgents(prev => prev.map(agent =>
          agent.id === taskInfo.agent ? { ...agent, progress: i } : agent
        ))
      }

      setAgents(prev => prev.map(agent =>
        agent.id === taskInfo.agent
          ? {
              ...agent,
              status: 'completed',
              progress: 100,
              logs: [...agent.logs, `[${new Date().toLocaleTimeString()}] Completed: ${taskInfo.task}`]
            }
          : agent
      ))
    }

    setIsExecuting(false)
  }

  const resetExecution = () => {
    setAgents(prev => prev.map(agent => ({
      ...agent,
      status: 'idle',
      progress: 0,
      logs: []
    })))
  }

  const getStatusIcon = (status: AgentState['status']) => {
    switch (status) {
      case 'idle':
        return <Clock className="w-5 h-5 text-slate-400" />
      case 'running':
        return <Activity className="w-5 h-5 text-blue-400 animate-pulse" />
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />
    }
  }

  const getStatusColor = (status: AgentState['status']) => {
    switch (status) {
      case 'idle':
        return 'bg-slate-600/20 border-slate-500/30'
      case 'running':
        return 'bg-blue-600/20 border-blue-500/30'
      case 'completed':
        return 'bg-green-600/20 border-green-500/30'
      case 'error':
        return 'bg-red-600/20 border-red-500/30'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">Agent Execution Control</h2>
        </div>

        <div className="flex gap-2">
          <button
            onClick={startExecution}
            disabled={isExecuting}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Play className="w-4 h-4" />
            Start
          </button>

          <button
            onClick={resetExecution}
            disabled={isExecuting}
            className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map(agent => (
          <div
            key={agent.id}
            className={`border rounded-lg p-4 transition-all ${getStatusColor(agent.status)}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                {getStatusIcon(agent.status)}
                <div>
                  <h3 className="font-semibold text-white">{agent.name}</h3>
                  <p className="text-xs text-slate-400">{agent.role}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                agent.status === 'running' ? 'bg-blue-500/30 text-blue-200' :
                agent.status === 'completed' ? 'bg-green-500/30 text-green-200' :
                'bg-slate-500/30 text-slate-200'
              }`}>
                {agent.status.toUpperCase()}
              </span>
            </div>

            <p className="text-sm text-slate-300 mb-3">{agent.currentTask}</p>

            <div className="mb-3">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Progress</span>
                <span>{agent.progress}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    agent.status === 'running' ? 'bg-blue-500' :
                    agent.status === 'completed' ? 'bg-green-500' :
                    'bg-slate-500'
                  }`}
                  style={{ width: `${agent.progress}%` }}
                />
              </div>
            </div>

            {agent.logs.length > 0 && (
              <div className="bg-slate-900/50 rounded p-2 max-h-24 overflow-y-auto">
                {agent.logs.map((log, idx) => (
                  <p key={idx} className="text-xs text-slate-400 font-mono">
                    {log}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
        <h3 className="font-semibold text-white mb-2">Execution Pipeline</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {agents.map((agent, idx) => (
            <div key={agent.id} className="flex items-center gap-2">
              <div className={`px-3 py-2 rounded-lg whitespace-nowrap ${getStatusColor(agent.status)}`}>
                <span className="text-sm font-medium text-white">{agent.name}</span>
              </div>
              {idx < agents.length - 1 && (
                <div className="text-slate-600">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
