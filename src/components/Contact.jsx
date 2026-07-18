import SectionHeading from './SectionHeading.jsx';
import ContactInfo from './ContactInfo.jsx';
import ContactForm from './ContactForm.jsx';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Visit or Reach Out"
          description="Stop by for a cup or send us a message — we reply within one business day."
        />
        <div className="grid md:grid-cols-2 gap-10">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
