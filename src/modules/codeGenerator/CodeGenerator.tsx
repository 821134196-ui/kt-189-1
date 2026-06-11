import React, { useState, useMemo } from 'react';
import { Code, Copy, Check, FileCode, FileText } from 'lucide-react';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useClipboard } from '@/hooks/useClipboard';
import { generateCode } from './generateCode';
import { Tabs } from '@/components/Tabs';

export const CodeGenerator: React.FC = () => {
  const { document } = useLayoutStore();
  const { copyToClipboard, copied } = useClipboard();
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'full'>('html');

  const code = useMemo(() => generateCode(document), [document]);

  const displayCode = useMemo(() => {
    switch (activeTab) {
      case 'html':
        return code.html;
      case 'css':
        return code.css;
      case 'full':
        return code.fullHtml;
      default:
        return code.html;
    }
  }, [activeTab, code]);

  const handleCopy = async () => {
    await copyToClipboard(displayCode);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-slate-200">代码生成</span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 
              border border-cyan-500/30 rounded-md text-xs text-cyan-400 
              transition-all hover:border-cyan-500/50"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                已复制
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                复制代码
              </>
            )}
          </button>
        </div>

        <Tabs
          value={activeTab}
          onChange={(val) => setActiveTab(val as any)}
          tabs={[
            { id: 'html', label: 'HTML', icon: <FileCode className="w-3.5 h-3.5" /> },
            { id: 'css', label: 'CSS', icon: <FileText className="w-3.5 h-3.5" /> },
            { id: 'full', label: '完整', icon: <Code className="w-3.5 h-3.5" /> },
          ]}
        />
      </div>

      <div className="flex-1 overflow-auto p-4">
        <pre className="text-xs font-mono text-slate-300 bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 overflow-x-auto whitespace-pre-wrap">
          <code>{displayCode}</code>
        </pre>
      </div>
    </div>
  );
};
