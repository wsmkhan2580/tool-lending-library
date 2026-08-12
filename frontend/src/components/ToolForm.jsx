import { useEffect, useRef, useState } from 'react';
import DOMPurify from 'dompurify';

const CATEGORY_OPTIONS = [
  'Power Tools',
  'Hand Tools',
  'Gardening',
  'Automotive',
  'Woodworking',
  'Painting',
  'Cleaning',
  'Electrical',
  'Plumbing',
  'Other',
];

const CONDITION_OPTIONS = ['New', 'Excellent', 'Good', 'Fair', 'Needs Repair'];

const DEFAULT_FORM_STATE = {
  name: '',
  category: '',
  description: '',
  condition: '',
  availability: true,
  ownerName: '',
  contact: '',
};

/**
 * Sanitizes a raw string with DOMPurify before it is ever placed in
 * state or sent to the server, providing a defense-in-depth XSS guard
 * on top of the backend's sanitize-html pass.
 */
const sanitizeInput = (value) => DOMPurify.sanitize(value, { ALLOWED_TAGS: [] }).trim();

/**
 * Validates a single field and returns an error message, or an empty
 * string if the field is valid. Mirrors the backend validation rules
 * so users get instant feedback without waiting for a round trip.
 */
const validateField = (name, value) => {
  switch (name) {
    case 'name':
      if (!value.trim()) return 'Tool name is required';
      if (value.trim().length < 2) return 'Tool name must be at least 2 characters';
      if (value.trim().length > 80) return 'Tool name cannot exceed 80 characters';
      return '';
    case 'category':
      if (!value) return 'Please select a category';
      return '';
    case 'description':
      if (!value.trim()) return 'Description is required';
      if (value.trim().length < 10) return 'Description must be at least 10 characters';
      if (value.trim().length > 500) return 'Description cannot exceed 500 characters';
      return '';
    case 'condition':
      if (!value) return 'Please select a condition';
      return '';
    case 'ownerName':
      if (!value.trim()) return 'Owner name is required';
      if (value.trim().length < 2) return 'Owner name must be at least 2 characters';
      if (value.trim().length > 60) return 'Owner name cannot exceed 60 characters';
      return '';
    case 'contact':
      if (!value.trim()) return 'Contact information is required';
      if (value.trim().length < 5) return 'Contact must be at least 5 characters';
      if (value.trim().length > 100) return 'Contact cannot exceed 100 characters';
      return '';
    default:
      return '';
  }
};

/**
 * Controlled form used for both creating and editing a tool. Accepts
 * optional initialData for edit mode and calls onSubmit with the
 * sanitized, validated payload.
 */
const ToolForm = ({ initialData, onSubmit, submitLabel = 'Save Tool', isSubmitting }) => {
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const firstInputRef = useRef(null);

  // Auto-focus the first input when the form mounts for faster data entry.
  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  // Populate the form when editing an existing tool.
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        category: initialData.category || '',
        description: initialData.description || '',
        condition: initialData.condition || '',
        availability: initialData.availability ?? true,
        ownerName: initialData.ownerName || '',
        contact: initialData.contact || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    if (touched[name] && type !== 'checkbox') {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const nextErrors = {};
    Object.keys(DEFAULT_FORM_STATE).forEach((key) => {
      if (key === 'availability') return;
      nextErrors[key] = validateField(key, formData[key]);
    });
    setErrors(nextErrors);
    setTouched({
      name: true,
      category: true,
      description: true,
      condition: true,
      ownerName: true,
      contact: true,
    });
    return Object.values(nextErrors).every((msg) => !msg);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAll()) return;

    const sanitizedPayload = {
      name: sanitizeInput(formData.name),
      category: formData.category,
      description: sanitizeInput(formData.description),
      condition: formData.condition,
      availability: formData.availability,
      ownerName: sanitizeInput(formData.ownerName),
      contact: sanitizeInput(formData.contact),
    };

    const success = await onSubmit(sanitizedPayload);

    // Reset the form after a successful create (not on edit, where the
    // user expects to see the saved values remain).
    if (success && !initialData) {
      setFormData(DEFAULT_FORM_STATE);
      setErrors({});
      setTouched({});
      firstInputRef.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div>
        <label htmlFor="name" className="form-label">
          Tool Name <span aria-hidden="true">*</span>
        </label>
        <input
          ref={firstInputRef}
          id="name"
          name="name"
          type="text"
          className="form-input"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={isSubmitting}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder="e.g. Cordless Drill"
          maxLength={80}
        />
        {errors.name && (
          <p id="name-error" className="form-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="form-label">
            Category <span aria-hidden="true">*</span>
          </label>
          <select
            id="category"
            name="category"
            className="form-input"
            value={formData.category}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'category-error' : undefined}
          >
            <option value="">Select a category</option>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="category-error" className="form-error" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="condition" className="form-label">
            Condition <span aria-hidden="true">*</span>
          </label>
          <select
            id="condition"
            name="condition"
            className="form-input"
            value={formData.condition}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.condition)}
            aria-describedby={errors.condition ? 'condition-error' : undefined}
          >
            <option value="">Select a condition</option>
            {CONDITION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.condition && (
            <p id="condition-error" className="form-error" role="alert">
              {errors.condition}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="form-label">
          Description <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className="form-input resize-y"
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={isSubmitting}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : 'description-hint'}
          placeholder="Briefly describe the tool, its features, and any usage notes"
          maxLength={500}
        />
        <p id="description-hint" className="mt-1 text-xs text-slate-500">
          {formData.description.length}/500 characters
        </p>
        {errors.description && (
          <p id="description-error" className="form-error" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="ownerName" className="form-label">
            Owner Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="ownerName"
            name="ownerName"
            type="text"
            className="form-input"
            value={formData.ownerName}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.ownerName)}
            aria-describedby={errors.ownerName ? 'ownerName-error' : undefined}
            placeholder="e.g. Jamie Rivera"
            maxLength={60}
          />
          {errors.ownerName && (
            <p id="ownerName-error" className="form-error" role="alert">
              {errors.ownerName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact" className="form-label">
            Contact <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact"
            name="contact"
            type="text"
            className="form-input"
            value={formData.contact}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            required
            aria-required="true"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? 'contact-error' : undefined}
            placeholder="Email or phone number"
            maxLength={100}
          />
          {errors.contact && (
            <p id="contact-error" className="form-error" role="alert">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="availability"
          name="availability"
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          checked={formData.availability}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        <label htmlFor="availability" className="text-sm font-medium text-slate-700">
          Available for lending
        </label>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="submit" className="btn-primary min-w-[140px]" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
              Saving...
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
};

export default ToolForm;
