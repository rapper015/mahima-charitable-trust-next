'use client';
import React from 'react';
import { Controller } from 'react-hook-form';
import InputWithIcon from '../Input/InputWithIcon';

export default function FormInput({
    label,
    className,
    control,
    name,
    type = 'text',
    isDisabled = false,
    placeholder = '',
    isRequired = false,
    leftIcon,
    rightIcon,
    rightIconOnClick,
    rows
}) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <InputWithIcon
                    rows={rows}
                    label={label}
                    className={className}
                    onChange={onChange}
                    onBlur={onBlur}
                    value={value}
                    type={type}
                    isDisabled={isDisabled}
                    placeholder={placeholder}
                    isRequired={isRequired}
                    error={error}
                    leftIcon={leftIcon}
                    rightIcon={rightIcon}
                    rightIconOnClick={rightIconOnClick}
                />
            )}
        />
    );
}
