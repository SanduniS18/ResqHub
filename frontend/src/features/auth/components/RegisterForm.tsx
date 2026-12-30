import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { FormField } from '../../../components/forms/FormField';
import { useAuth } from '../../../hooks/useAuth';
import { SRI_LANKA_DISTRICTS } from '../../../utils/constants';
import { evaluatePasswordStrength, isValidEmail, isValidPhone } from '../../../utils/validators';
import { ROUTES } from '../../../routes/routePaths';

export const RegisterForm: React.FC = () => {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [district, setDistrict] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const strength = evaluatePasswordStrength(password);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Full name is required.';
    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (!phoneNumber.trim()) next.phoneNumber = 'Phone number is required.';
    else if (!isValidPhone(phoneNumber)) next.phoneNumber = 'Enter a valid Sri Lankan phone number.';
    if (!district) next.district = 'Please select your district.';
    if (!password) next.password = 'Password is required.';
    else if (strength.score < 3) next.password = 'Please choose a stronger password.';
    if (confirmPassword !== password) next.confirmPassword = 'Passwords do not match.';
    if (!acceptTerms) next.acceptTerms = 'Please accept the Terms and Privacy Policy.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await register({
      fullName,
      email,
      phoneNumber,
      district,
      password,
      confirmPassword,
      acceptTerms,
    });
    navigate(ROUTES.VERIFY_EMAIL, { state: { email, isOrganization: false } });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-[#26352E]">Create Your Account</h2>
        <p className="mt-1 text-sm text-[#6B7770]">Join the ResQHub community.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        <FormField label="Full Name" htmlFor="reg-name" required error={errors.fullName}>
          <Input
            id="reg-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            leftIcon={<User className="h-4 w-4" />}
            hasError={Boolean(errors.fullName)}
          />
        </FormField>

        <FormField label="Email Address" htmlFor="reg-email" required error={errors.email}>
          <Input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            leftIcon={<Mail className="h-4 w-4" />}
            hasError={Boolean(errors.email)}
            isValid={Boolean(email && isValidEmail(email) && !errors.email)}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <FormField label="Phone Number" htmlFor="reg-phone" required error={errors.phoneNumber}>
            <Input
              id="reg-phone"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+94 77 123 4567"
              leftIcon={<Phone className="h-4 w-4" />}
              hasError={Boolean(errors.phoneNumber)}
            />
          </FormField>

          <FormField label="District" htmlFor="reg-district" required error={errors.district}>
            <Select
              id="reg-district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Select district"
              options={SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d }))}
              hasError={Boolean(errors.district)}
            />
          </FormField>
        </div>

        <FormField label="Password" htmlFor="reg-password" required error={errors.password}>
          <Input
            id="reg-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a strong password"
            leftIcon={<Lock className="h-4 w-4" />}
            hasError={Boolean(errors.password)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="text-[#6B7770] hover:text-[#176B52]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          {password && (
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6B7770]">Password strength</span>
                <span className="font-semibold text-[#26352E]">{strength.label}</span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-1.5 rounded-full transition-colors ${
                      strength.score >= level ? strength.colorClass : 'bg-[#E2E9E4]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5">
                {strength.requirements.slice(0, 4).map((req) => (
                  <span
                    key={req.label}
                    className={`inline-flex items-center gap-1 text-[11px] ${
                      req.met ? 'text-[#238B68]' : 'text-[#738078]'
                    }`}
                  >
                    <Check className="h-3 w-3" />
                    {req.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </FormField>

        <FormField
          label="Confirm Password"
          htmlFor="reg-confirm"
          required
          error={errors.confirmPassword}
        >
          <Input
            id="reg-confirm"
            type={showConfirm ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password"
            leftIcon={<Lock className="h-4 w-4" />}
            hasError={Boolean(errors.confirmPassword)}
            isValid={Boolean(confirmPassword && confirmPassword === password)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirm((p) => !p)}
                className="text-[#6B7770] hover:text-[#176B52]"
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
        </FormField>

        <div className="pt-1">
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#495750] cursor-pointer">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#E2E9E4] accent-[#176B52]"
            />
            <span>
              I agree to ResQHub&apos;s Terms of Service and Privacy Policy, and understand that my
              contact details are used strictly to coordinate rescue and adoption activities.
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="mt-1 text-xs font-medium text-[#DC4545]">{errors.acceptTerms}</p>
          )}
        </div>

        <Button type="submit" fullWidth size="lg" isLoading={isLoading} className="mt-2">
          Create Account
        </Button>
      </form>

      <div className="space-y-1.5 text-center text-sm text-[#6B7770]">
        <p>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="font-semibold text-[#176B52] hover:underline">
            Sign In
          </Link>
        </p>
        <p className="text-xs">
          Registering an NGO or sanctuary?{' '}
          <Link
            to={ROUTES.ORGANIZATION_REGISTER}
            className="font-semibold text-[#238B68] hover:underline"
          >
            Organization Registration
          </Link>
        </p>
      </div>
    </div>
  );
};
