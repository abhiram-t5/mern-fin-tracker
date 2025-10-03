import React, { useMemo, useRef, useState } from "react";
import { HiOutlineX } from "react-icons/hi";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

export default function Input({
  value,
  onChange,
  label,
  type,
  placeholder,
  placholder,
  error,
  helperText,
  min,
  max,
  step,
  name,
  required,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef(null);
  const effectivePlaceholder = useMemo(() => placeholder || placholder || "", [placeholder, placholder]);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div>
      <label className="text-[13px] text-muted">{label}</label>
      <div className={`input-box ${error ? 'border-red-400' : ''}`}>
        <input
          ref={inputRef}
          type={
            type == "password" ? (showPassword ? "text" : "password") : type
          }
          placeholder={effectivePlaceholder}
          value={value}
          onChange={(e) => onChange(e)}
          name={name}
          min={min}
          max={max}
          step={step}
          required={required}
          className="w-full bg-transparent outline-none placeholder:text-muted"
          aria-invalid={!!error}
          aria-describedby={helperText ? `${name || label}-helper` : undefined}
          onKeyDown={(e) => {
            if (type === 'date' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
              e.preventDefault();
              if (!value) return;
              const current = new Date(value);
              if (isNaN(current.getTime())) return;
              const delta = e.key === 'ArrowUp' ? 1 : -1;
              current.setDate(current.getDate() + delta);
              const iso = current.toISOString().slice(0,10);
              const syntheticEvent = { target: { value: iso } };
              onChange(syntheticEvent);
            }
          }}
        />
        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye
                size={22}
                className="text-primary cursor-pointer"
                onClick={() => toggleShowPassword()}
              />
            ) : (
              <FaRegEyeSlash
                size={22}
                className="text-muted curson-pointer"
                onClick={() => toggleShowPassword()}
              />
            )}
          </>
        )}
        {type === 'date' && value && (
          <button
            type="button"
            aria-label="Clear date"
            className="text-muted hover:text-primary pl-2"
            onClick={() => onChange({ target: { value: "" } })}
          >
            <HiOutlineX className="text-base" />
          </button>
        )}
      </div>
      {error && (
        <p id={`${name || label}-helper`} className="text-xs text-red-400 mt-1">{error}</p>
      )}
      {!error && helperText && (
        <p id={`${name || label}-helper`} className="text-xs text-muted mt-1">{helperText}</p>
      )}
    </div>
  );
}
