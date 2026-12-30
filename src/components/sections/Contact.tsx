import BookingActions from "@/components/sections/BookingActions";

const Contact = () => {
  return (
    <section className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Google Maps Column */}
          <div className="h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13387.042682617857!2d-96.6120887!3d32.9837155!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xca0bcbef6016df08!2sWiese%20Dental!5e0!3m2!1sen!2sus!4v1642011618916!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Wiese Dental office location"
            />
          </div>

          {/* Booking Column */}
          <div className="bg-background rounded-lg shadow-md p-8 lg:p-10 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Have Questions?<br />
              Get Answers.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Book your visit online, or call our office with any questions.
            </p>
            <BookingActions />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
