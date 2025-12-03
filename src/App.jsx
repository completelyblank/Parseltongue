import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { EditorView } from '@codemirror/view';
import './App.css';

// Custom Slytherin green theme for CodeMirror (Parseltongue)
const parseltongueTheme = EditorView.theme({
  '&': {
    backgroundColor: '#000000',
    color: '#00ff41',
  },
  '.cm-content': {
    caretColor: '#00ff41',
  },
  '.cm-cursor, .cm-dropCursor': {
    borderLeftColor: '#00ff41',
    borderLeftWidth: '2px',
  },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
    backgroundColor: 'rgba(0, 255, 65, 0.2)',
  },
  '.cm-activeLine': {
    backgroundColor: 'rgba(0, 255, 65, 0.08)',
  },
  '.cm-gutters': {
    backgroundColor: '#000000',
    color: '#006622',
    border: 'none',
    borderRight: '1px solid #003311',
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'rgba(0, 255, 65, 0.15)',
  },
  '.cm-lineNumbers .cm-gutterElement': {
    color: '#006622',
  },
}, { dark: true });

function App() {
  const [code, setCode] = useState('# Write your Python spell here\nprint("Hello, Wizarding World!")');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [hoveredLine, setHoveredLine] = useState(null);

  const generateSparkles = () => {
    const newSparkles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.2,
    }));
    setSparkles(newSparkles);
    setTimeout(() => setSparkles([]), 600);
  };

  const runCode = async () => {
    setIsRunning(true);
    generateSparkles();
    
    // Simulate Python execution (in a real app, you'd use Pyodide or a backend)
    setTimeout(() => {
      try {
        // This is a mock execution - replace with actual Python interpreter
        setOutput(`✨ Executing spell...\n\n${code}\n\n📜 Output:\nHello, Wizarding World!\n\n✓ Spell cast successfully!`);
      } catch (error) {
        setOutput(`❌ Spell failed: ${error.message}`);
      }
      setIsRunning(false);
    }, 800);
  };

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      {/* Magical Snake Pattern Header */}
      <motion.div
        className="relative px-4 py-3 border-b-2 border-emerald-500 flex-shrink-0 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #001a0d 0%, #000000 50%, #001a0d 100%)',
          boxShadow: '0 0 30px rgba(0, 255, 65, 0.3)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated snake pattern background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 Q45 15 30 30 Q15 45 30 60' stroke='%2300ff41' fill='none' stroke-width='2'/%3E%3Cpath d='M0 30 Q15 15 30 30 Q45 45 60 30' stroke='%2300ff41' fill='none' stroke-width='2'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        <motion.h1
          className="relative text-2xl font-bold text-center tracking-widest"
          style={{
            color: '#00ff41',
            textShadow: '0 0 20px rgba(0, 255, 65, 0.8), 0 0 40px rgba(0, 255, 65, 0.5)',
            fontFamily: 'monospace',
          }}
          animate={{
            textShadow: [
              '0 0 20px rgba(0, 255, 65, 0.8), 0 0 40px rgba(0, 255, 65, 0.5)',
              '0 0 30px rgba(0, 255, 65, 1), 0 0 60px rgba(0, 255, 65, 0.7)',
              '0 0 20px rgba(0, 255, 65, 0.8), 0 0 40px rgba(0, 255, 65, 0.5)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
         
        </motion.h1>
      </motion.div>

      {/* Main Container - Split View */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Editor Section - 3/4 of screen */}
        <motion.div
          className="relative border-b-2 border-emerald-500 flex flex-col"
          style={{ 
            height: '75%',
            boxShadow: '0 0 20px rgba(0, 255, 65, 0.3)',
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-black border-b border-emerald-600 px-4 py-2 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-semibold text-sm">Code Editor</span>
            </div>
            {/* Run Button */}
            <motion.button
              onClick={runCode}
              disabled={isRunning}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 
                       flex items-center justify-center cursor-pointer border-2 border-emerald-400
                       disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{
                boxShadow: '0 0 20px rgba(0, 255, 65, 0.6)',
              }}
            >
              <motion.span
                className="text-lg"
                animate={isRunning ? { rotate: 360 } : {}}
                transition={{ duration: 1, repeat: isRunning ? Infinity : 0, ease: "linear" }}
              >
                {isRunning ? '⚡' : '▶'}
              </motion.span>
            </motion.button>
          </div>
          <div className="editor-wrapper relative flex-1 min-h-0 overflow-hidden">
            <CodeMirror
              value={code}
              height="100%"
              theme={parseltongueTheme}
              extensions={[python()]}
              onChange={(value) => setCode(value)}
              className="h-full"
              basicSetup={{
                lineNumbers: true,
                highlightActiveLineGutter: true,
                highlightActiveLine: true,
                foldGutter: false,
              }}
            />
          </div>
        </motion.div>

        {/* Output Section - 1/4 of screen */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-black border-t border-emerald-500 flex flex-col"
          style={{ 
            height: '25%',
            boxShadow: '0 0 20px rgba(0, 255, 65, 0.3)',
          }}
        >
          <div className="bg-black border-b border-emerald-600 px-4 py-2 flex items-center gap-2 flex-shrink-0">
            <h2 className="text-sm font-semibold text-emerald-400">Output Console</h2>
          </div>
          <div className="flex-1 min-h-0 overflow-auto p-4">
            {output ? (
              <motion.pre
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-emerald-300 font-mono text-xs whitespace-pre-wrap"
              >
                {output}
              </motion.pre>
            ) : (
              <div className="text-emerald-600 text-xs italic flex items-center justify-center h-full">
                🐍 Sssspeak your Python sssspellsss here... 🐍
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Sparkles - Now green */}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute w-2 h-2 rounded-full pointer-events-none"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              backgroundColor: '#00ff41',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.8)',
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: [0, 1, 0], opacity: [1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: sparkle.delay }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default App;
