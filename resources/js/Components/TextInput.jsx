import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const TextInput = forwardRef(
    ({ type = "text", className = "", isFocused = false, ...props }, ref) => {
        const localRef = useRef(null);

        // Expose focus method to parent via ref
        useImperativeHandle(ref, () => ({
            focus: () => localRef.current?.focus(),
        }));

        // Focus on mount if isFocused is true
        useEffect(() => {
            if (isFocused) {
                localRef.current?.focus();
            }
        }, [isFocused]);

        return (
            <input
                {...props}
                type={type}
                ref={localRef}
                className={
                    "rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 " +
                    className
                }
            />
        );
    }
);

export default TextInput;
