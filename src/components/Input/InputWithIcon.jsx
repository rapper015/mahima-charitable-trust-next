'use client';
import { Calendar } from 'lucide-react';
import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function InputWithIcon({
  leftIcon,
  rightIcon,
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  onBlur,
  error = '',
  className = '',
  isDisabled = false,
  isRequired = false,
  rows,
  rightIconOnClick,
}) {
  const commonProps = {
    placeholder,
    value,
    onChange,
    onBlur,
    disabled: isDisabled,
    required: isRequired,
    className: [
      'w-full',
      'outline-none',
      'bg-transparent',
      'text-sm',
      'resize-none',
      className
    ].filter(Boolean).join(' '),
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div
        className={`flex items-start border rounded px-3 py-2 bg-white ${
          error ? 'border-red-500' : 'border-gray-400'
        } ${className}`}
      >
        {leftIcon && <span className="text-gray-400 mr-2">{leftIcon}</span>}

        {type === 'date' ? (
          <DatePicker
            selected={value}
            onChange={onChange}
            onBlur={onBlur}
            disabled={isDisabled}
            placeholderText={placeholder}
            className={commonProps.className}
            dateFormat="dd/MM/yyyy"            
          />
        ) : rows ? (
          <textarea rows={rows} {...commonProps} />
        ) : (
          <input type={type} {...commonProps} />
        )}

        {rightIcon && !rows && (
          <span
            onClick={rightIconOnClick}
            className="text-gray-400 ml-2 cursor-pointer"
          >
            {rightIcon}
          </span>
        )}
      </div>

      {error?.message && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  );
}
