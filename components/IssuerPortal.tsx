
import React, { useState } from 'react';
import { blockchainService } from '../services/blockchainMock';
import { geminiService } from '../services/geminiService';
import { Certificate } from '../types';

interface IssuerPortalProps {
  onIssue: (cert: Certificate) => void;
}

const IssuerPortal: React.FC<IssuerPortalProps> = ({ onIssue }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    degreeName: '',
    institution: 'Global Tech University',
    grade: 'A',
    description: '',
  });
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [isIssuing, setIsIssuing] = useState(false);
  const [isGeneratingSkills, setIsGeneratingSkills] = useState(false);

  const handleSuggestSkills = async () => {
    if (!formData.degreeName) return;
    setIsGeneratingSkills(true);
    const skills = await geminiService.suggestSkills(formData.degreeName);
    setSuggestedSkills(skills);
    setIsGeneratingSkills(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.degreeName) return;

    setIsIssuing(true);
    try {
      const newCert = await blockchainService.issueCertificate({
        ...formData,
        id: `CERT-${Date.now()}`,
        issueDate: new Date().toISOString().split('T')[0],
        skills: suggestedSkills.length > 0 ? suggestedSkills : ['General Proficiency'],
      });
      onIssue(newCert);
      setFormData({
        studentName: '',
        degreeName: '',
        institution: 'Global Tech University',
        grade: 'A',
        description: '',
      });
      setSuggestedSkills([]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsIssuing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn pb-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold">Issue Certificate</h2>
          <p className="text-slate-400">Anchor a new credential to the distributed ledger.</p>
        </div>
        <div className="bg-green-600/10 border border-green-600/30 px-3 py-1 rounded text-[10px] text-green-400 font-bold uppercase tracking-wider">
          Node Status: Operational
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Student Name</label>
              <input
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                placeholder="Full Name"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Qualification</label>
              <input
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                value={formData.degreeName}
                onChange={(e) => setFormData({ ...formData, degreeName: e.target.value })}
                placeholder="Degree or Certificate Title"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Grade / Standing</label>
              <select
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              >
                <option value="Distinction">Distinction</option>
                <option value="Merit">Merit</option>
                <option value="Pass">Pass</option>
                <option value="A">Grade A</option>
                <option value="B">Grade B</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Professional Skills</label>
              <button
                type="button"
                onClick={handleSuggestSkills}
                disabled={isGeneratingSkills || !formData.degreeName}
                className="text-[10px] px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded font-bold text-white transition-all disabled:opacity-50"
              >
                {isGeneratingSkills ? 'PROCESSING...' : 'AUTO-GENERATE'}
              </button>
            </div>
            
            <div className="flex-1 min-h-[120px] bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 mb-4 flex flex-wrap gap-2 items-start">
              {suggestedSkills.length > 0 ? (
                suggestedSkills.map((s, idx) => (
                  <span key={idx} className="bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-full text-xs border border-indigo-500/20">
                    {s}
                  </span>
                ))
              ) : (
                <div className="w-full text-center text-slate-600 text-xs mt-8">
                  Click 'AUTO-GENERATE' to populate skills for this degree type.
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-slate-500">Additional Context</label>
              <textarea
                className="w-full h-20 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:border-indigo-500 outline-none resize-none transition-all"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Optional notes for the record..."
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <button
            type="submit"
            disabled={isIssuing || !formData.studentName || !formData.degreeName}
            className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-bold text-lg shadow-xl shadow-indigo-600/20 transition-all disabled:opacity-50 disabled:grayscale"
          >
            {isIssuing ? 'MINING TRANSACTION...' : 'COMMIT TO BLOCKCHAIN'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default IssuerPortal;
