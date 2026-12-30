import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Info, Trash2, UploadCloud } from 'lucide-react';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { useAuth } from '../../../hooks/useAuth';
import { SRI_LANKA_DISTRICTS } from '../../../utils/constants';
import { formatFileSize, validateDocumentFile } from '../../../services/uploadService';
import { isValidEmail } from '../../../utils/validators';
import { ROUTES } from '../../../routes/routePaths';

export const OrganizationRegisterPage: React.FC = () => {
  const { registerOrganization, isLoading } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [organizationName, setOrganizationName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [description, setDescription] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [representativeName, setRepresentativeName] = useState('');
  const [representativeEmail, setRepresentativeEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [documents, setDocuments] = useState<File[]>([]);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [docError, setDocError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const validFiles: File[] = [];
    for (const file of Array.from(files)) {
      const check = validateDocumentFile(file);
      if (!check.valid) {
        setDocError(check.error || 'Unsupported file.');
        return;
      }
      validFiles.push(file);
    }
    setDocError('');
    setDocuments((prev) => [...prev, ...validFiles]);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!organizationName.trim()) next.organizationName = 'Organization name is required.';
    if (!description.trim()) next.description = 'Brief description is required.';
    if (!isValidEmail(officialEmail)) next.officialEmail = 'Valid official email is required.';
    if (!contactNumber.trim()) next.contactNumber = 'Contact number is required.';
    if (!address.trim()) next.address = 'Address is required.';
    if (!district) next.district = 'District is required.';
    if (!representativeName.trim()) next.representativeName = 'Representative name is required.';
    if (!isValidEmail(representativeEmail)) next.representativeEmail = 'Valid representative email is required.';
    if (password.length < 8) next.password = 'Password must be at least 8 characters.';
    if (confirmPassword !== password) next.confirmPassword = 'Passwords do not match.';
    if (documents.length === 0) next.documents = 'Please upload at least one verification document.';
    if (!acceptTerms) next.acceptTerms = 'Please confirm the terms above.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await registerOrganization({
      organizationName,
      registrationNumber,
      description,
      officialEmail,
      contactNumber,
      address,
      district,
      representativeName,
      representativeEmail,
      password,
      confirmPassword,
      documents,
      acceptTerms,
    });
    navigate(ROUTES.VERIFY_EMAIL, {
      state: { email: representativeEmail, isOrganization: true, organizationName },
    });
  };

  return (
    <AuthLayout
      wideForm
      heading="Partner With ResQHub."
      subheading="Verified animal welfare organizations coordinate rescue responses, manage adoptions, host volunteer events, and run transparent donation campaigns."
      benefits={[
        'Administrator-led trust verification badge',
        'Dedicated rescue case & animal management portal',
        'Verified donation campaigns in LKR',
      ]}
    >
      <div className="space-y-6 py-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#26352E] sm:text-3xl">
            Register Your Organization
          </h2>
          <p className="mt-1 text-sm text-[#6B7770]">
            Join ResQHub and help coordinate animal rescue and welfare activities.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF] p-4 text-sm text-[#176B52]">
          <Info className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="leading-relaxed">
            Your organization will undergo administrator verification before accessing
            verified-organization features. Newly registered organizations are never automatically
            marked as verified.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Section 1: Organization Information */}
          <section className="space-y-4 rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7]/50 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#176B52]">
              1. Organization Information
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Organization Name" required error={errors.organizationName}>
                <Input
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="e.g., Human Society – UOK"
                  hasError={Boolean(errors.organizationName)}
                />
              </FormField>
              <FormField label="Registration Number (where applicable)">
                <Input
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  placeholder="e.g., NGO-KUR-0184"
                />
              </FormField>
            </div>
            <FormField label="Organization Description" required error={errors.description}>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your mission, rescue capacity, and areas served..."
                maxLength={500}
                showCount
                hasError={Boolean(errors.description)}
              />
            </FormField>
          </section>

          {/* Section 2: Contact Information */}
          <section className="space-y-4 rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7]/50 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#176B52]">
              2. Contact Information
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Official Email Address" required error={errors.officialEmail}>
                <Input
                  type="email"
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  placeholder="official@organization.lk"
                  hasError={Boolean(errors.officialEmail)}
                />
              </FormField>
              <FormField label="Contact Number" required error={errors.contactNumber}>
                <Input
                  type="tel"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="+94 11 234 5678"
                  hasError={Boolean(errors.contactNumber)}
                />
              </FormField>
              <FormField label="Address" required error={errors.address}>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address or sanctuary location"
                  hasError={Boolean(errors.address)}
                />
              </FormField>
              <FormField label="District" required error={errors.district}>
                <Select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Select district"
                  options={SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d }))}
                  hasError={Boolean(errors.district)}
                />
              </FormField>
            </div>
          </section>

          {/* Section 3: Account Information */}
          <section className="space-y-4 rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7]/50 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#176B52]">
              3. Account Information
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="Full Name of Organization Representative"
                required
                error={errors.representativeName}
              >
                <Input
                  value={representativeName}
                  onChange={(e) => setRepresentativeName(e.target.value)}
                  placeholder="Representative full name"
                  hasError={Boolean(errors.representativeName)}
                />
              </FormField>
              <FormField label="Representative Email" required error={errors.representativeEmail}>
                <Input
                  type="email"
                  value={representativeEmail}
                  onChange={(e) => setRepresentativeEmail(e.target.value)}
                  placeholder="representative@organization.lk"
                  hasError={Boolean(errors.representativeEmail)}
                />
              </FormField>
              <FormField label="Password" required error={errors.password}>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  hasError={Boolean(errors.password)}
                />
              </FormField>
              <FormField label="Confirm Password" required error={errors.confirmPassword}>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  hasError={Boolean(errors.confirmPassword)}
                />
              </FormField>
            </div>
          </section>

          {/* Section 4: Verification Documents */}
          <section className="space-y-4 rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7]/50 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#176B52]">
              4. Verification Documents
            </h3>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,image/jpeg,image/png"
              className="hidden"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = '';
              }}
            />
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                addFiles(e.dataTransfer.files);
              }}
              className="flex flex-col items-center rounded-2xl border-2 border-dashed border-[#C9D8D0] bg-white px-5 py-8 text-center hover:border-[#176B52]"
            >
              <UploadCloud className="h-8 w-8 text-[#176B52]" />
              <p className="mt-3 text-sm font-medium text-[#26352E]">
                Drag &amp; drop verification documents here
              </p>
              <p className="mt-1 text-xs text-[#6B7770]">
                Registration certificate, NGO approval letter, or university society confirmation
                (PDF, JPG, PNG — max 10 MB each)
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => fileInputRef.current?.click()}
              >
                Select Documents
              </Button>
            </div>
            {(docError || errors.documents) && (
              <p className="text-xs font-medium text-[#DC4545]">{docError || errors.documents}</p>
            )}
            {documents.length > 0 && (
              <ul className="space-y-2">
                {documents.map((doc, idx) => (
                  <li
                    key={`${doc.name}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E9E4] bg-white px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="h-4 w-4 shrink-0 text-[#176B52]" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#26352E]">{doc.name}</p>
                        <p className="text-xs text-[#6B7770]">{formatFileSize(doc.size)}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDocuments((prev) => prev.filter((_, i) => i !== idx))}
                      className="rounded-lg p-1.5 text-[#DC4545] hover:bg-[#FCEEEE]"
                      aria-label={`Remove ${doc.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div>
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#495750] cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#E2E9E4] accent-[#176B52]"
              />
              <span>
                I confirm that the submitted organization information is accurate and agree to
                administrator review prior to accessing verified-organization publishing tools.
              </span>
            </label>
            {errors.acceptTerms && (
              <p className="mt-1 text-xs font-medium text-[#DC4545]">{errors.acceptTerms}</p>
            )}
          </div>

          <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
            Submit Organization Registration
          </Button>
        </form>

        <p className="text-center text-sm text-[#6B7770]">
          Already registered?{' '}
          <Link to={ROUTES.LOGIN} className="font-semibold text-[#176B52] hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};
