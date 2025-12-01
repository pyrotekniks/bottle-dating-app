import React from 'react';

const FlowchartVisual = ({ data, history, currentNodeId }) => {
    // This is a simplified visual representation. 
    // For a full visual graph, we might need a library like React Flow, 
    // but for this task, we'll render a list of steps taken so far.

    return (
        <div className="visual-container">
            <h3>Your Path</h3>
            <div className="path-list">
                {history.map((stepId, index) => {
                    const node = data.find(n => n.id === stepId);
                    if (!node) return null;
                    return (
                        <div key={index} className="path-item completed">
                            <span className="path-node">{node.text}</span>
                            {index < history.length - 1 && <div className="path-arrow">↓</div>}
                        </div>
                    );
                })}

                {/* Current Node */}
                {currentNodeId && !history.includes(currentNodeId) && (
                    <>
                        <div className="path-arrow">↓</div>
                        <div className="path-item current">
                            <span className="path-node">
                                {data.find(n => n.id === currentNodeId)?.text}
                            </span>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default FlowchartVisual;
