import React, { useState } from 'react';
import Wizard from './components/Wizard';
import FlowchartVisual from './components/FlowchartVisual';
import flowchartData from './data/flowchartData';
import './index.css'; // Ensure styles are imported

function App() {
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [history, setHistory] = useState([]);
  const [viewMode, setViewMode] = useState('wizard'); // 'wizard' or 'visual'

  const currentNode = flowchartData.find(node => node.id === currentNodeId);

  const handleOptionSelect = (nextId) => {
    setHistory([...history, currentNodeId]);
    setCurrentNodeId(nextId);
  };

  const handleReset = () => {
    setHistory([]);
    setCurrentNodeId('start');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Antique Bottle Dating Guide</h1>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'wizard' ? 'active' : ''}`}
            onClick={() => setViewMode('wizard')}
          >
            Wizard
          </button>
          <button
            className={`toggle-btn ${viewMode === 'visual' ? 'active' : ''}`}
            onClick={() => setViewMode('visual')}
          >
            Visual Path
          </button>
        </div>
      </header>

      <main className="app-content">
        {viewMode === 'wizard' ? (
          <Wizard
            currentNode={currentNode}
            onOptionSelect={handleOptionSelect}
            onReset={handleReset}
          />
        ) : (
          <FlowchartVisual
            data={flowchartData}
            history={history}
            currentNodeId={currentNodeId}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Based on the Bottle Dating Flowchart (Jan 31 2025)</p>
      </footer>
    </div>
  );
}

export default App;
