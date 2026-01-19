import ContactForm from "@/components/contact-form";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-headline text-2xl xs:text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
                Contactez-nous
            </h2>
            <p className="mt-3 xs:mt-2 md:mt-4 text-base xs:text-sm sm:text-lg text-muted-foreground leading-relaxed">
                Vous avez des questions ou souhaitez nous contacter ? N'hésitez pas à nous envoyer un message. Nous sommes là pour vous aider.
            </p>
        </div>
        <div className="mt-8 xs:mt-6 md:mt-12 max-w-2xl mx-auto">
            <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default RegisterSection;
