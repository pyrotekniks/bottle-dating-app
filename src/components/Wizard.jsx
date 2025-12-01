import React from 'react';

const Wizard = ({ currentNode, onOptionSelect, onReset }) => {
    if (!currentNode) return null;

    const isResult = currentNode.type === 'result';

    return (
        <div className="wizard-container">
            <div className={`wizard-card ${isResult ? 'result-card' : ''}`}>
                <h2 className="wizard-title">{isResult ? 'Result' : 'Question'}</h2>
                <p className="wizard-text">{currentNode.text}</p>

                {isResult && currentNode.description && (
                    <p className="wizard-description">{currentNode.description}</p>
                )}

                <div className="wizard-options">
                    {isResult ? (
                        <button className="btn btn-primary" onClick={onReset}>
                            Start Over
                        </button>
                    ) : (
                        currentNode.options.map((option, index) => (
                            <button
                                key={index}
                                className="btn btn-option"
                                onClick={() => onOptionSelect(option.nextId)}
                            >
                                {option.label}
                            </button>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Wizard;
