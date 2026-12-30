import React from 'react';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { LoginForm } from '../components/LoginForm';

export const LoginPage: React.FC = () => {
  return (
    <AuthLayout
      heading="Every Life Deserves a Chance."
      subheading="Connect with animal rescuers, support rescue efforts and help animals find loving homes."
      benefits={[
        'Report Animals in Need',
        'Track Rescue Progress',
        'Support Animal Adoption',
      ]}
    >
      <LoginForm />
    </AuthLayout>
  );
};
