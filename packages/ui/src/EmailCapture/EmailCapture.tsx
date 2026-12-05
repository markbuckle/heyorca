'use client';

import { type FormEvent } from 'react';

import { Button } from '../Button/Button';
import { TextField } from '../TextField/TextField';
import * as styles from './EmailCapture.css';

export type EmailCaptureProps = {
  /** Called with the entered email. TODO(api): sign-up endpoint. */
  onSubmit?: (email: string) => void;
  onBookTour?: () => void;
  className?: string;
};

/** Hero sign-up: work email, Start free trial (submits) and Book a tour. */
export function EmailCapture({ onSubmit, onBookTour, className }: EmailCaptureProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    onSubmit?.(typeof email === 'string' ? email : '');
  };

  return (
    <form className={[styles.form, className].filter(Boolean).join(' ')} onSubmit={handleSubmit}>
      <TextField
        label="Work email"
        hideLabel
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@agency.com"
        className={styles.field}
      />
      <Button type="submit" variant="primary" size="lg">
        Start free trial
      </Button>
      <Button size="lg" onClick={onBookTour}>
        Book a tour
      </Button>
    </form>
  );
}
