import './Input.css'

export default function Input({
  label,
  error,
  id,
  className = '',
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-group__label">
          {label}
        </label>
      )}
      <input id={inputId} className="input-group__field" {...props} />
      {error && <span className="input-group__error">{error}</span>}
    </div>
  )
}
