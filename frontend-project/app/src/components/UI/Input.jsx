import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label className="text-sm font-medium text-gray-700 ml-1">
                    {label}
                </label>
            )}
            <input
                className={`
          px-4 py-2.5 rounded-lg border bg-gray-50 border-gray-200 
          text-gray-900 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
          transition-all duration-200
          disabled:bg-gray-100 disabled:text-gray-500
          ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
        `}
                {...props}
            />
            {error && (
                <span className="text-xs text-red-500 ml-1 mt-0.5">{error}</span>
            )}
        </div>
    );
};

export default Input;
