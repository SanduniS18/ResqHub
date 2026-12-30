import React from 'react';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { RegisterForm } from '../components/RegisterForm';

export const RegisterPage: React.FC = () => {
  return (
    <AuthLayout
      heading="Be a Voice for Animals."
      subheading="Create your free account to report animals requiring assistance, apply for adoption, join volunteer events, and support verified welfare organizations."
      benefits={[
        'AI-assisted rescue photo submission',
        'Real-time status tracking for your reports',
        'Apply for responsible pet adoption',
      ]}
    >
      <RegisterForm />
    </AuthLayout>
  );
};
