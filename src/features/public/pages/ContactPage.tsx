import React, { useState } from 'react';
import { Mail, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { PageHeader } from '../../../components/common/PageHeader';
import { APP_CONTACT } from '../../../utils/constants';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-10">
      <PageHeader
        title="Contact & Support"
        subtitle="Reach out to the ResQHub coordination team for inquiries, verification help, or feedback."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-[#26352E]">Message Sent!</h2>
              <p className="mt-1.5 max-w-md text-sm text-[#6B7770]">
                Thank you for contacting ResQHub. Our team will get back to you at {email} shortly.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-6"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setSubject('');
                  setMessage('');
                }}
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-semibold text-[#26352E]">Send us a message</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Full Name" required>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </FormField>
                <FormField label="Email Address" required>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                  />
                </FormField>
              </div>
              <FormField label="Subject">
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help?"
                />
              </FormField>
              <FormField label="Message" required>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  maxLength={800}
                  showCount
                  required
                />
              </FormField>
              <Button type="submit">Send Message</Button>
            </form>
          )}
        </Card>

        <Card className="space-y-5 bg-[#E9F5EF]/50 border-[#C5E6D6]">
          <h2 className="text-base font-semibold text-[#26352E]">Contact Information</h2>
          <div className="space-y-4 text-sm text-[#495750]">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#176B52]" />
              <span>{APP_CONTACT.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#176B52]" />
              <span>{APP_CONTACT.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-[#176B52]" />
              <span>{APP_CONTACT.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-[#176B52]" />
              <span>{APP_CONTACT.hours}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
