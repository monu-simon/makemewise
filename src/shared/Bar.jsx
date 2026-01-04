import React, { useState } from 'react'

const TOTAL_STEPS = 5;

const Bar = ({ activeStep, totalSteps }) => {


    const handleStepClick = (step) => {
        setActiveStep(step);
    };

    return (
        <div className='progress-container'>
            <div className="progress-header">
                <div className="progress-steps">
                    {
                        [...Array(totalSteps)].map((_, index) => {
                            const stepNumber = index;
                            return (
                                <div key={stepNumber} className={`step ${stepNumber <= activeStep ? 'active' : ''}`} ></div>
                            )
                        })
                    }
                </div>
                <div className='logo'>
                    <span>makemewise</span>
                </div>
            </div>
            <div className="progress-bar-wrapper">
                <div
                    className="progress-bar"
                    style={{
                        width: `${((activeStep + 1) / (TOTAL_STEPS )) * 100}%`,
                    }}
                />
            </div>

        </div>
    )
}

export default Bar