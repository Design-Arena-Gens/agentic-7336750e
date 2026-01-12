'use client'

import { useState } from 'react'
import { TaskDecomposer } from '@/components/TaskDecomposer'
import { HierarchyVisualizer } from '@/components/HierarchyVisualizer'
import { AgentExecutor } from '@/components/AgentExecutor'
import { Brain, Network, Sparkles } from 'lucide-react'

export default function Home() {
  const [currentView, setCurrentView] = useState<'decompose' | 'visualize' | 'execute'>('decompose')

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl font-bold text-white">Hierarchical AI Generalist</h1>
          </div>
          <p className="text-xl text-purple-200">
            Advanced task decomposition and autonomous agent coordination
          </p>
        </header>

        <nav className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setCurrentView('decompose')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentView === 'decompose'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            Task Decomposition
          </button>
          <button
            onClick={() => setCurrentView('visualize')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentView === 'visualize'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Network className="w-5 h-5" />
            Hierarchy View
          </button>
          <button
            onClick={() => setCurrentView('execute')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentView === 'execute'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Brain className="w-5 h-5" />
            Agent Execution
          </button>
        </nav>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-purple-500/20 p-8">
          {currentView === 'decompose' && <TaskDecomposer />}
          {currentView === 'visualize' && <HierarchyVisualizer />}
          {currentView === 'execute' && <AgentExecutor />}
        </div>

        <footer className="mt-12 text-center text-purple-300 text-sm">
          <p>Powered by hierarchical task networks and autonomous agent systems</p>
        </footer>
      </div>
    </main>
  )
}
