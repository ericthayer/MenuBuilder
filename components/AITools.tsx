
import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Wand2, Loader2, Camera, Download } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { ImageSize } from '../types';

const AITools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generate' | 'edit'>('generate');
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt || isLoading) return;
    setIsLoading(true);
    setError(null);
    try {
      // Logic for key selection check would go here if mandated for every call, 
      // but assuming initial check is handled in App level.
      const img = await GeminiService.generateImage(prompt, size);
      setGeneratedImg(img);
    } catch (e: any) {
      setError(e.message || "Failed to generate image.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !prompt) return;

    setIsLoading(true);
    setError(null);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        try {
          const edited = await GeminiService.editImage(base64, prompt);
          setGeneratedImg(edited);
        } catch (e: any) {
          setError("Requested entity not found or edit failed.");
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (e: any) {
      setError("Failed to read file.");
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 mb-12 border-2 border-[#008c45]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-stencil text-[#008c45] flex items-center gap-2">
            <Sparkles className="animate-pulse" />
            AI CULINARY STUDIO
          </h2>
          <p className="text-gray-600 italic">Visualize your perfect pasta or customize your food photos.</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setActiveTab('generate')}
            className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 font-bold ${activeTab === 'generate' ? 'bg-white shadow-sm text-[#008c45]' : 'text-gray-500'}`}
          >
            <ImageIcon size={18} /> Generate
          </button>
          <button 
            onClick={() => setActiveTab('edit')}
            className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 font-bold ${activeTab === 'edit' ? 'bg-white shadow-sm text-[#008c45]' : 'text-gray-500'}`}
          >
            <Wand2 size={18} /> Edit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="prompt-input" className="block font-bold text-gray-700">What's on your mind?</label>
            <textarea
              id="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={activeTab === 'generate' ? "e.g., A gourmet plate of steaming fettuccine alfredo with fresh parsley, cinematic lighting" : "e.g., Add a vintage sepia filter and more steam to this dish"}
              className="w-full h-32 p-4 border rounded-xl focus:ring-2 focus:ring-[#008c45] outline-none"
            />
          </div>

          {activeTab === 'generate' && (
            <div className="space-y-2">
              <label className="block font-bold text-gray-700">Image Quality</label>
              <div className="flex gap-4">
                {(['1K', '2K', '4K'] as ImageSize[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`flex-1 py-2 rounded-lg font-bold border-2 transition-all ${size === s ? 'bg-[#008c45] border-[#008c45] text-white' : 'border-gray-200 text-gray-500 hover:border-[#008c45]'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4">
            {activeTab === 'generate' ? (
              <button
                onClick={handleGenerate}
                disabled={isLoading || !prompt}
                className="w-full bg-[#008c45] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#006a34] transition-colors disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                Generate Masterpiece
              </button>
            ) : (
              <div className="space-y-4">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleEdit}
                  disabled={isLoading || !prompt}
                />
                <label
                  htmlFor="file-upload"
                  className="w-full bg-[#008c45] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#006a34] cursor-pointer transition-colors disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <Camera />}
                  {isLoading ? 'Processing...' : 'Upload & Edit'}
                </label>
                {!prompt && <p className="text-xs text-red-500 text-center">Enter an edit prompt first!</p>}
              </div>
            )}
          </div>
          
          {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-200">{error}</p>}
        </div>

        <div className="bg-gray-100 rounded-2xl flex items-center justify-center relative min-h-[400px] border-2 border-dashed border-gray-300">
          {generatedImg ? (
            <div className="w-full h-full relative group">
              <img src={generatedImg} alt="AI Generated culinary content" className="w-full h-full object-cover rounded-2xl" />
              <a 
                href={generatedImg} 
                download="pasta-ai.png"
                className="absolute bottom-4 right-4 bg-black/50 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Download />
              </a>
            </div>
          ) : (
            <div className="text-center text-gray-400 p-8">
              <ImageIcon size={64} className="mx-auto mb-4 opacity-20" />
              <p className="font-stencil">Your creation will appear here</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AITools;
