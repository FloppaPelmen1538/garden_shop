import { useId } from 'react';
import { useForm } from 'react-hook-form';
import { ActionButton } from '../ActionButton';
import styles from './CustomerForm.module.css';

const fields = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    maxLength: 100,
    validate: (value) => Boolean(value.trim()) || 'Enter your name.',
  },
  {
    name: 'phone',
    label: 'Phone number',
    type: 'tel',
    maxLength: 30,
    validate: (value) => {
      const digits = value.replace(/\D/g, '').length;
      return (
        (/^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15) ||
        'Enter a valid phone number.'
      );
    },
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    maxLength: 254,
    validate: (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
      'Enter a valid email address.',
  },
];

export function CustomerForm({
  onSubmit,
  actionLabel,
  variant = 'standard',
  submitted = false,
  completedLabel,
}) {
  const formId = useId();
  const buttonVariant = submitted ? 'confirmed' : 'primary';
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  async function submit(values) {
    try {
      await onSubmit(
        Object.fromEntries(
          Object.entries(values).map(([field, value]) => [field, value.trim()]),
        ),
      );
    } catch {
      setError('root', {
        message: 'We couldn’t send your request. Please try again.',
      });
    }
  }

  return (
    <form
      className={styles.form + ' ' + styles[variant]}
      noValidate
      onSubmit={handleSubmit(submit)}
    >
      <div className={styles.fields}>
        {fields.map(({ name, label, type, validate, maxLength }) => {
          const id = formId + '-' + name;
          return (
            <div className={styles.field} key={name}>
              <label className="visually-hidden" htmlFor={id}>
                {label}
              </label>
              <input
                id={id}
                type={type}
                autoComplete={name === 'phone' ? 'tel' : name}
                placeholder={label}
                maxLength={maxLength}
                readOnly={submitted || isSubmitting}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={errors[name] ? id + '-error' : undefined}
                {...register(name, {
                  validate: (value) => validate(value.trim()),
                })}
              />
              {errors[name] && (
                <span className={styles.error} id={id + '-error'} role="alert">
                  {errors[name].message}
                </span>
              )}
            </div>
          );
        })}
      </div>
      {errors.root && (
        <p className={styles.error} role="alert">
          {errors.root.message}
        </p>
      )}
      <ActionButton
        type="submit"
        variant={variant === 'promo' ? 'light' : buttonVariant}
        disabled={submitted || isSubmitting}
      >
        <span aria-live="polite">
          {submitted ? completedLabel : isSubmitting ? 'Sending…' : actionLabel}
        </span>
      </ActionButton>
    </form>
  );
}
