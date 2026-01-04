import './Select.css';

/**
 * Select Component - Reusable select dropdown with label and error handling
 */
const Select = ({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select...',
  required = false,
  error,
}) => {
  return (
    <div className="select-group">
      <label className="select-label">
        {label}
        {required && <span className="select-required">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={`select-field ${error ? 'select-error' : ''}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <span className="select-error-message">{error}</span>}
    </div>
  );
};

export default Select;

