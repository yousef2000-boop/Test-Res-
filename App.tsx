import React, { useState } from 'react';
import { generateDeploymentPackage } from './services/geminiService';
import { GeneratedFiles, Tab, DeploymentState } from './types';
import { CodeBlock } from './components/CodeBlock';
import { DeploymentSteps } from './components/DeploymentSteps';
import { Bot, Code2, Loader2, ArrowRight, Play, Terminal, AlertCircle } from 'lucide-react';

const DEFAULT_CODE = `# =======================
# 1. Load Data
# =======================
import pandas as pd
import numpy as np

DATA = pd.read_csv(r"C:\\Users\\21892\\Desktop\\cvs\\fulldata.csv")

# =======================
# 2. Split Data (80/20)
# =======================
from sklearn.model_selection import train_test_split

X = DATA.drop(columns=['Response','ID','Education','Marital_Status','Dt_Customer'], axis=1)
y = DATA['Response']

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print('# Random Forest Classifier')

# =======================
# 3. Train Random Forest
# =======================
from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

# =======================
# 4. Predict
# =======================
y_pred = model.predict(X_test)`;

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.INPUT);
  const [inputCode, setInputCode] = useState<string>(DEFAULT_CODE);
  const [generatedFiles, setGeneratedFiles] = useState<GeneratedFiles | null>(null);
  const [state, setState] = useState<DeploymentState>({ status: 'idle' });

  const handleGenerate = async () => {
    setState({ status: 'generating' });
    try {
      const result = await generateDeploymentPackage(inputCode);
      setGeneratedFiles(result);
      setState({ status: 'success' });
      setActiveTab(Tab.FILES);
    } catch (error: any) {
      setState({ status: 'error', error: error.message || 'An error occurred' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Bot className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Render Deployer Helper
            </h1>
          </div>
          <div className="flex gap-1">
             <button
              onClick={() => setActiveTab(Tab.INPUT)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === Tab.INPUT ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              1. Input Code
            </button>
            <ArrowRight size={16} className="text-slate-600 self-center" />
             <button
              disabled={!generatedFiles}
              onClick={() => setActiveTab(Tab.FILES)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === Tab.FILES ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white disabled:opacity-50'}`}
            >
              2. Get Files
            </button>
            <ArrowRight size={16} className="text-slate-600 self-center" />
             <button
              onClick={() => setActiveTab(Tab.GUIDE)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === Tab.GUIDE ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              3. Deploy Guide
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {state.status === 'error' && (
          <div className="mb-6 p-4 rounded-lg bg-red-900/20 border border-red-800 flex items-center gap-3 text-red-300">
            <AlertCircle size={20} />
            <p>{state.error}</p>
          </div>
        )}

        {activeTab === Tab.INPUT && (
          <div className="animate-fade-in">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Analyze Your Model</h2>
                <p className="text-slate-400 max-w-2xl">
                  Paste your raw Python data science script below. Gemini will analyze the dependencies, 
                  inputs, and model type to generate a production-ready FastAPI backend for Render.
                </p>
              </div>
              <button
                onClick={handleGenerate}
                disabled={state.status === 'generating'}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white rounded-lg font-semibold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
              >
                {state.status === 'generating' ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Analyzing Code...
                  </>
                ) : (
                  <>
                    <Code2 size={20} />
                    Generate Deployment Files
                  </>
                )}
              </button>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl opacity-30 group-hover:opacity-50 transition duration-500 blur"></div>
              <div className="relative">
                <div className="absolute top-0 left-0 right-0 h-8 bg-slate-800 rounded-t-xl flex items-center px-4 gap-2 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-xs text-slate-400 font-mono">raw_script.py</span>
                </div>
                <textarea
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  className="w-full h-[600px] bg-slate-900 text-slate-300 font-mono text-sm p-4 pt-10 rounded-xl border-none focus:ring-0 resize-none outline-none"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === Tab.FILES && generatedFiles && (
          <div className="animate-fade-in">
             <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Your Deployment Package</h2>
                <p className="text-slate-400">
                  Create these files in a new folder on your computer. You also need to rename your CSV file to <code className="text-indigo-300">data.csv</code> and put it in the same folder.
                </p>
              </div>
              <button
                 onClick={() => setActiveTab(Tab.GUIDE)}
                 className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
              >
                Next: View Instructions <ArrowRight size={16} />
              </button>
             </div>

            <div className="grid gap-8">
              <CodeBlock filename="main.py" code={generatedFiles.main_py} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CodeBlock filename="requirements.txt" code={generatedFiles.requirements_txt} />
                <CodeBlock filename="Procfile" code={generatedFiles.procfile} />
              </div>
              <CodeBlock filename="README.md" code={generatedFiles.readme_md} />
            </div>
          </div>
        )}

        {activeTab === Tab.GUIDE && (
          <div className="animate-fade-in">
             <DeploymentSteps />
             
             <div className="mt-8 flex justify-center">
                <a 
                  href="https://render.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-slate-200 transition-colors"
                >
                  Open Render.com <Play size={16} fill="black" />
                </a>
             </div>
          </div>
        )}
      </main>
    </div>
  );
}