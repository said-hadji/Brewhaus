import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactDetails = [
  { id: 'c-1', icon: MapPin, label: 'Address', value: '18 Roasters Lane, Portland, OR' },
  { id: 'c-2', icon: Phone, label: 'Phone', value: '+1 (503) 555-0142' },
  { id: 'c-3', icon: Mail, label: 'Email', value: 'hello@brewhaus.coffee' },
  { id: 'c-4', icon: Clock, label: 'Opening Hours', value: 'Mon–Sun, 7:00 AM – 8:00 PM' },
];

const ContactInfo = () => {
  return (
    <div className="space-y-6">
      {contactDetails.map(({ id, icon: Icon, label, value }) => (
        <div key={id} className="flex items-start gap-4">
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-accent text-primary-dark shrink-0">
            <Icon size={18} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-ink/50">{label}</p>
            <p className="text-sm font-semibold text-primary-dark mt-0.5">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
