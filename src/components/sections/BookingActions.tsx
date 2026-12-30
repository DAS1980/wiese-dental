import { CalendarDays, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_TEL } from "@/config/contact";

// Online booking and click-to-call, used wherever visitors ask for a visit.
const BookingActions = () => (
  <div className="space-y-4">
    <Button asChild className="w-full h-auto min-h-12 py-3 whitespace-normal text-center text-base font-semibold bg-[hsl(184_82%_40%)] hover:bg-[hsl(184_82%_35%)] text-white">
      <a href={BOOKING_URL}>
        <CalendarDays className="mr-2 h-5 w-5" />
        Request Appointment Online
      </a>
    </Button>
    <Button asChild variant="outline" className="w-full h-auto min-h-12 py-3 whitespace-normal text-center text-base font-semibold">
      <a href={PHONE_TEL}>
        <Phone className="mr-2 h-5 w-5" />
        Call {PHONE_DISPLAY}
      </a>
    </Button>
  </div>
);

export default BookingActions;
