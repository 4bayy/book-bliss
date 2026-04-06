import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Loader2 } from "lucide-react";
import { Treatment, practitioners, timeSlots } from "@/data/treatments";
import BookingCalendar from "./BookingCalendar";

interface BookingSheetProps {
  treatment: Treatment | null;
  onClose: () => void;
}

type Step = "date" | "time" | "practitioner" | "checkout";

const sheetVariants = {
  hidden: { x: "100%", transition: { ease: [0.16, 1, 0.3, 1], duration: 0.4 } },
  visible: { x: 0, transition: { ease: [0.16, 1, 0.3, 1], duration: 0.4 } },
};

const mobileSheetVariants = {
  hidden: { y: "100%", transition: { ease: [0.16, 1, 0.3, 1], duration: 0.4 } },
  visible: { y: 0, transition: { ease: [0.16, 1, 0.3, 1], duration: 0.4 } },
};

const stepContent = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

const BookingSheet = ({ treatment, onClose }: BookingSheetProps) => {
  const [step, setStep] = useState<Step>("date");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPractitioner, setSelectedPractitioner] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  if (!treatment) return null;

  const availableSlots = timeSlots.filter((_, i) => {
    if (!selectedDate) return true;
    const day = selectedDate.getDay();
    if (day === 0) return false;
    if (day === 6) return i < 8;
    return true;
  });

  const handleNext = () => {
    console.log("Current Step:", step);
    if (step === "date" && selectedDate) setStep("time");
    else if (step === "time" && selectedTime) setStep("practitioner");
    else if (step === "practitioner" && selectedPractitioner) setStep("checkout");
  };

  const handleBack = () => {
    if (step === "time") setStep("date");
    else if (step === "practitioner") setStep("time");
    else if (step === "checkout") setStep("practitioner");
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBooked(true);
    }, 1500);
  };

  const stepLabels: Record<Step, string> = {
    date: "Choose a date",
    time: "Choose a time",
    practitioner: "Choose practitioner",
    checkout: "Confirm details",
  };

  const canProceed =
    (step === "date" && !!selectedDate) ||
    (step === "time" && !!selectedTime) ||
    (step === "practitioner" && !!selectedPractitioner) ||
    (step === "checkout" && !!formData.name && !!formData.email);

  return (
    <AnimatePresence>
      {treatment && (
        <>
          <motion.div
            className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Desktop */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-md bg-card z-50 shadow-card-hover hidden md:flex flex-col"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <SheetContent
              treatment={treatment}
              step={step}
              stepLabels={stepLabels}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              selectedPractitioner={selectedPractitioner}
              setSelectedPractitioner={setSelectedPractitioner}
              formData={formData}
              setFormData={setFormData}
              availableSlots={availableSlots}
              canProceed={canProceed}
              isSubmitting={isSubmitting}
              isBooked={isBooked}
              onClose={onClose}
              onNext={handleNext}
              onBack={handleBack}
              onSubmit={handleSubmit}
            />
          </motion.div>

          {/* Mobile */}
          <motion.div
            className="fixed bottom-0 left-0 w-full max-h-[90vh] bg-card z-50 shadow-card-hover rounded-t-[20px] flex md:hidden flex-col"
            variants={mobileSheetVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <SheetContent
              treatment={treatment}
              step={step}
              stepLabels={stepLabels}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              selectedPractitioner={selectedPractitioner}
              setSelectedPractitioner={setSelectedPractitioner}
              formData={formData}
              setFormData={setFormData}
              availableSlots={availableSlots}
              canProceed={canProceed}
              isSubmitting={isSubmitting}
              isBooked={isBooked}
              onClose={onClose}
              onNext={handleNext}
              onBack={handleBack}
              onSubmit={handleSubmit}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface SheetContentProps {
  treatment: Treatment;
  step: Step;
  stepLabels: Record<Step, string>;
  selectedDate: Date | undefined;
  setSelectedDate: (d: Date | undefined) => void;
  selectedTime: string | null;
  setSelectedTime: (t: string) => void;
  selectedPractitioner: string | null;
  setSelectedPractitioner: (p: string) => void;
  formData: { name: string; email: string; phone: string };
  setFormData: (d: { name: string; email: string; phone: string }) => void;
  availableSlots: string[];
  canProceed: boolean;
  isSubmitting: boolean;
  isBooked: boolean;
  onClose: () => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
}

const SheetContent = ({
  treatment, step, stepLabels,
  selectedDate, setSelectedDate,
  selectedTime, setSelectedTime,
  selectedPractitioner, setSelectedPractitioner,
  formData, setFormData,
  availableSlots, canProceed, isSubmitting, isBooked,
  onClose, onNext, onBack, onSubmit,
}: SheetContentProps) => {
  const practitionerList = practitioners;
  const selectedPract = practitionerList.find(p => p.id === selectedPractitioner);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-6 pb-4 border-b border-border/50">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-accent">{treatment.category}</p>
          <h2 className="text-lg font-medium text-foreground mt-0.5">{treatment.name}</h2>
          <p className="text-sm text-muted-foreground tabular-nums mt-0.5">{treatment.duration} min • ${treatment.price}</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-[8px] hover:bg-secondary transition-colors duration-150">
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Progress */}
      {!isBooked && (
        <div className="px-6 pt-4 pb-2">
          <div className="flex gap-1.5">
            {(["date", "time", "practitioner", "checkout"] as Step[]).map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  s === step ? "bg-accent" : (["date", "time", "practitioner", "checkout"].indexOf(s) < ["date", "time", "practitioner", "checkout"].indexOf(step)) ? "bg-accent/40" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <p className="text-[13px] font-medium text-foreground mt-3">{stepLabels[step]}</p>
        </div>
      )}

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <AnimatePresence mode="wait">
          {isBooked ? (
            <motion.div key="booked" {...stepContent} className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-medium text-foreground">Booking confirmed</h3>
              <p className="text-sm text-muted-foreground mt-2 max-w-[280px]">
                You'll receive a confirmation email at {formData.email} shortly.
              </p>
              <button
                onClick={onClose}
                className="mt-8 px-6 py-2.5 rounded-[8px] bg-primary text-primary-foreground text-sm font-medium transition-all duration-150 active:scale-[0.98] hover:opacity-90"
              >
                Done
              </button>
            </motion.div>
          ) : step === "date" ? (
            <motion.div key="date" {...stepContent}>
              <BookingCalendar selected={selectedDate} onSelect={setSelectedDate} />
            </motion.div>
          ) : step === "time" ? (
            <motion.div key="time" {...stepContent}>
              <div className="grid grid-cols-3 gap-2">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`py-2.5 rounded-[8px] text-[13px] font-medium tabular-nums transition-all duration-150 active:scale-95 ${
                      selectedTime === slot
                        ? "bg-primary text-primary-foreground shadow-base"
                        : "bg-secondary text-secondary-foreground hover:bg-muted"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : step === "practitioner" ? (
            <motion.div key="practitioner" {...stepContent}>
              <div className="space-y-2">
                {practitionerList.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPractitioner(p.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-[12px] transition-all duration-150 active:scale-[0.98] ${
                      selectedPractitioner === p.id
                        ? "bg-primary text-primary-foreground shadow-base"
                        : "bg-secondary text-secondary-foreground hover:bg-muted"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-medium ${
                      selectedPractitioner === p.id ? "bg-primary-foreground/20 text-primary-foreground" : "bg-accent/10 text-accent"
                    }`}>
                      {p.initials}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className={`text-[11px] ${selectedPractitioner === p.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{p.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="checkout" {...stepContent}>
              <div className="space-y-4">
                <div>
                  <label className="text-[13px] font-medium text-foreground block mb-1.5">Full name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-[8px] bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-medium text-foreground block mb-1.5">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-[8px] bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow"
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-medium text-foreground block mb-1.5">Phone (optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-[8px] bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 transition-shadow"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                {/* Receipt */}
                <div className="mt-6 pt-4 border-t border-dashed border-border">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Treatment</span>
                      <span className="font-medium text-foreground">{treatment.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="tabular-nums text-foreground">{selectedDate?.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span className="tabular-nums text-foreground">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Practitioner</span>
                      <span className="text-foreground">{selectedPract?.name}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border/50">
                      <span className="font-medium text-foreground">Total</span>
                      <span className="font-medium text-foreground tabular-nums">${treatment.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      {!isBooked && (
        <div className="p-6 pt-4 border-t border-border/50 flex gap-2">
          {step !== "date" && (
            <button
              onClick={onBack}
              className="px-4 py-2.5 rounded-[8px] bg-secondary text-secondary-foreground text-sm font-medium transition-all duration-150 active:scale-[0.98] hover:bg-muted"
            >
              Back
            </button>
          )}
          <button
            onClick={step === "checkout" ? onSubmit : onNext}
            disabled={!canProceed || isSubmitting}
            className="flex-1 py-2.5 rounded-[8px] bg-primary text-primary-foreground text-sm font-medium shadow-base transition-all duration-150 active:scale-[0.98] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed relative"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin mx-auto" />
            ) : step === "checkout" ? (
              `Confirm Booking — $${treatment.price}`
            ) : (
              "Continue"
            )}
          </button>
        </div>
      )}
    </>
  );
};

export default BookingSheet;
