import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Input from './Input.jsx';
import Button from './Button.jsx';
import Select from './Select.jsx';
import Textarea from './Textarea.jsx';
import { useToast } from './ToastContext.jsx';

export const DemoForm = () => {
  const { showToast } = useToast();
  const [serverError, setServerError] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    mode: 'onChange',
  });

  const onSubmit = async (data) => {
    setServerError(null);
    setIsSuccess(false);

    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate random validation rule or user existence check
    if (data.email.toLowerCase() === 'taken@globetrotter.com') {
      setServerError('This email address is already registered on GlobeTrotter.');
      showToast({
        title: 'Form Submission Failed',
        description: 'Please correct the highlighted errors.',
        variant: 'danger',
      });
      return;
    }

    setIsSuccess(true);
    showToast({
      title: 'Trip Created successfully!',
      description: `Your trip to ${data.destination} has been registered.`,
      variant: 'success',
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="gt-card" style={{ maxWidth: '500px', width: '100%' }}>
      <div className="gt-card-header">
        <h3 style={{ fontSize: 'var(--gt-text-md)', fontWeight: 'var(--gt-weight-semibold)' }}>Plan Your Next Trip</h3>
        <p style={{ fontSize: 'var(--gt-text-xs)', color: 'var(--gt-color-text-secondary)', marginTop: '4px' }}>
          Fill in details below. Submit with email <strong>taken@globetrotter.com</strong> to test server validation failures.
        </p>
      </div>

      <div className="gt-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-2)' }}>
        {serverError && (
          <div className="gt-error-state" style={{ padding: 'var(--gt-space-3) var(--gt-space-4)', marginBottom: '8px' }}>
            <span style={{ fontSize: 'var(--gt-text-sm)', color: '#b91c1c' }}>{serverError}</span>
          </div>
        )}

        {isSuccess && (
          <div className="gt-badge--success" style={{ padding: 'var(--gt-space-3) var(--gt-space-4)', borderRadius: 'var(--gt-radius-md)', border: '1px solid var(--gt-color-success-border)', marginBottom: '8px' }}>
            <span style={{ fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-success)', fontWeight: 'var(--gt-weight-medium)' }}>
              ✓ Trip created successfully! We sent an email itinerary.
            </span>
          </div>
        )}

        <Input
          label="Your Email"
          placeholder="e.g. wanderer@globetrotter.com"
          error={errors.email?.message}
          disabled={isSubmitting}
          {...register('email', {
            required: 'Email address is required.',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address format.',
            },
          })}
        />

        <Input
          label="Destination City"
          placeholder="e.g. Paris, Tokyo, Bali"
          error={errors.destination?.message}
          disabled={isSubmitting}
          {...register('destination', {
            required: 'Destination city is required.',
            minLength: {
              value: 2,
              message: 'City name must be at least 2 characters long.',
            },
          })}
        />

        <Select
          label="Travel Style"
          placeholder="Choose travel preference"
          options={[
            { value: 'backpack', label: 'Backpacker / Budget' },
            { value: 'leisure', label: 'Leisure / Standard' },
            { value: 'luxury', label: 'Luxury / Premium' },
          ]}
          error={errors.style?.message}
          disabled={isSubmitting}
          {...register('style', {
            required: 'Travel style selection is required.',
          })}
        />

        <Textarea
          label="Itinerary Notes"
          placeholder="e.g. Must visit local sushi spots and historic temples..."
          error={errors.notes?.message}
          disabled={isSubmitting}
          {...register('notes', {
            maxLength: {
              value: 200,
              message: 'Notes cannot exceed 200 characters.',
            },
          })}
        />
      </div>

      <div className="gt-card-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
        <Button 
          type="button" 
          variant="secondary" 
          disabled={isSubmitting} 
          onClick={() => { reset(); setServerError(null); setIsSuccess(false); }}
        >
          Reset Form
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          disabled={!isValid}
        >
          Create Itinerary
        </Button>
      </div>
    </form>
  );
};

export default DemoForm;
