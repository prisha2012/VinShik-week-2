export default function Button({
  children,
  loading = false,
  disabled,
  className = "",
  variant = "primary",
  fullWidth = true,
  ...props
}) {
  const isDisabled = disabled || loading;
  const base = `inline-flex items-center justify-center rounded-md border text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors`;
  const sizes = `py-2 px-4`;
  const width = fullWidth ? "w-full" : "w-auto";
  const styles =
    variant === "secondary"
      ? `border-teal-600 text-teal-700 bg-white hover:bg-teal-50 focus:ring-teal-500`
      : `border-transparent text-white bg-teal-600 hover:bg-teal-700 focus:ring-teal-500`;

  const disabledClasses = isDisabled ? "opacity-70 cursor-not-allowed hover:none" : "";

  return (
    <button
      {...props}
      disabled={isDisabled}
      aria-busy={loading}
      className={`${base} ${sizes} ${width} ${styles} ${disabledClasses} ${className}`}
    >
      {loading && (
        <span
          className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}
