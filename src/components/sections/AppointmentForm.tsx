import { Clock, MapPin, Phone } from "lucide-react";
import BookingActions from "@/components/sections/BookingActions";
import { PHONE_DISPLAY, PHONE_TEL } from "@/config/contact";

const AppointmentForm = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto">

          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                We're Here for You
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our team at Wiese Dental is committed to making your visit as comfortable and convenient as possible. Request your visit online or give us a call.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(184_82%_40%)] flex-shrink-0">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Call Us Directly</p>
                  <a
                    href={PHONE_TEL}
                    className="text-[hsl(184_82%_40%)] hover:underline font-medium"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(184_82%_40%)] flex-shrink-0">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Office Hours</p>
                  <p className="text-muted-foreground text-sm">Mon – Thu: 8:30 am – 5:00 pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(184_82%_40%)] flex-shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Our Location</p>
                  <a
                    href="https://goo.gl/maps/LgVp1s89q9FR2bBG7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground text-sm hover:text-[hsl(184_82%_40%)] transition-colors"
                  >
                    6810 Murphy Rd #100,<br />Sachse, TX 75048
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Online booking */}
          <div className="lg:col-span-2 bg-card rounded-2xl shadow-lg p-8 lg:p-10 border border-border self-start">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Request Your Appointment
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Use our online booking page, or call the office and we'll help you find a time.
            </p>
            <BookingActions />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;
