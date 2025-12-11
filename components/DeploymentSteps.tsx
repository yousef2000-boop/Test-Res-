import React from 'react';
import { GitBranch, Globe, UploadCloud, FileJson } from 'lucide-react';

export const DeploymentSteps: React.FC = () => {
  return (
    <div className="space-y-8 max-w-3xl mx-auto pb-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">How to Deploy to Render</h2>
        <p className="text-slate-400">Follow these steps to get your model online for free.</p>
      </div>

      <div className="relative border-l-2 border-slate-800 ml-4 space-y-12">
        {/* Step 1 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-blue-500 border-4 border-slate-950"></div>
          <div className="mb-2 flex items-center gap-2">
            <GitBranch className="text-blue-400" size={20} />
            <h3 className="text-lg font-semibold text-white">1. Create a GitHub Repository</h3>
          </div>
          <p className="text-slate-400 mb-4">
            Go to GitHub and create a new repository. Do not add a README or .gitignore yet.
          </p>
        </div>

        {/* Step 2 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-indigo-500 border-4 border-slate-950"></div>
          <div className="mb-2 flex items-center gap-2">
            <FileJson className="text-indigo-400" size={20} />
            <h3 className="text-lg font-semibold text-white">2. Prepare Your Files</h3>
          </div>
          <p className="text-slate-400 mb-2">
            Create a folder on your computer and add the files generated in the "Generated Files" tab:
          </p>
          <ul className="list-disc list-inside text-slate-400 ml-4 space-y-1 text-sm">
            <li><code className="bg-slate-800 px-1 rounded text-white">main.py</code> (The application code)</li>
            <li><code className="bg-slate-800 px-1 rounded text-white">requirements.txt</code> (Dependencies)</li>
            <li><code className="bg-slate-800 px-1 rounded text-white">Procfile</code> (Startup command)</li>
            <li><code className="bg-slate-800 px-1 rounded text-white">data.csv</code> (Rename your <span className="italic">fulldata.csv</span> to this)</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-purple-500 border-4 border-slate-950"></div>
          <div className="mb-2 flex items-center gap-2">
            <UploadCloud className="text-purple-400" size={20} />
            <h3 className="text-lg font-semibold text-white">3. Push to GitHub</h3>
          </div>
          <div className="bg-slate-900 p-4 rounded-md border border-slate-800">
            <p className="text-xs text-slate-500 mb-2 font-mono">Run in your terminal:</p>
            <pre className="text-sm font-mono text-green-400">
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
            </pre>
          </div>
        </div>

        {/* Step 4 */}
        <div className="relative pl-8">
          <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-green-500 border-4 border-slate-950"></div>
          <div className="mb-2 flex items-center gap-2">
            <Globe className="text-green-400" size={20} />
            <h3 className="text-lg font-semibold text-white">4. Deploy on Render</h3>
          </div>
          <ul className="list-decimal list-inside text-slate-400 space-y-2 mt-2">
            <li>Log in to <a href="https://render.com" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">Render.com</a>.</li>
            <li>Click <strong>New +</strong> and select <strong>Web Service</strong>.</li>
            <li>Connect your GitHub repository.</li>
            <li>Select the <strong>Python 3</strong> environment.</li>
            <li>The "Build Command" should be <code className="bg-slate-800 px-1 rounded text-white text-xs">pip install -r requirements.txt</code></li>
            <li>The "Start Command" should be <code className="bg-slate-800 px-1 rounded text-white text-xs">uvicorn main:app --host 0.0.0.0 --port $PORT</code></li>
            <li>Click <strong>Deploy Web Service</strong>.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};