export default function Input({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  required = false,
  error,
  helperText,
  className = "",
  ...rest
}) {
  const inputId = id || name || label?.toLowerCase().replace(/\s+/g, "-");
  const helpId = `${inputId}-help`;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-600"> *</span>}
        </label>
      )}
      <div className="mt-1">
        <input
          id={inputId}
          name={name || inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={!!error}
          aria-describedby={helperText || error ? helpId : undefined}
          className={`block w-full rounded-md border px-3 py-2 shadow-sm placeholder-gray-400 focus:border-teal-500 focus:ring-teal-500 sm:text-sm ${
            error ? "border-red-300" : "border-gray-300"
          }`}
          {...rest}
        />
      </div>
      {(error || helperText) && (
        <p id={helpId} className={`mt-1 text-xs ${error ? "text-red-600" : "text-gray-500"}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}
