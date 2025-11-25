import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { ChevronUp, ChevronDown, Clock, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface AppointmentDialogProps {
  children: React.ReactNode;
}

const AppointmentDialog = ({ children }: AppointmentDialogProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Prevent body scroll and fix overflow when dialog is open
  useEffect(() => {
    if (isOpen) {
      // Get current scroll position
      const scrollY = window.scrollY;
      
      // Store original styles
      const originalBodyOverflow = document.body.style.overflow;
      const originalBodyPosition = document.body.style.position;
      const originalBodyTop = document.body.style.top;
      const originalBodyWidth = document.body.style.width;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalHtmlOverflowX = document.documentElement.style.overflowX;
      
      // Prevent scrolling by fixing body position
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.overflowX = 'hidden';
      
      return () => {
        // Restore original styles
        document.body.style.overflow = originalBodyOverflow;
        document.body.style.position = originalBodyPosition;
        document.body.style.top = originalBodyTop;
        document.body.style.width = originalBodyWidth;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.documentElement.style.overflowX = originalHtmlOverflowX;
        
        // Restore scroll position
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const incrementHour = () => {
    setHour((prev) => (prev >= 23 ? 0 : prev + 1));
  };

  const decrementHour = () => {
    setHour((prev) => (prev <= 0 ? 23 : prev - 1));
  };

  const incrementMinute = () => {
    setMinute((prev) => {
      const next = prev + 15;
      return next >= 60 ? 0 : next;
    });
  };

  const decrementMinute = () => {
    setMinute((prev) => {
      const next = prev - 15;
      return next < 0 ? 45 : next;
    });
  };

  const handleSubmit = () => {
    if (!date) return;
    
    // Format date and time for the toast message
    const formattedDate = format(date, 'EEEE, MMMM d, yyyy');
    const formattedTime = formatTime(hour, minute);
    
    // Close dialog first
    setIsOpen(false);
    
    // Show success toast after a small delay to ensure dialog closes smoothly
    setTimeout(() => {
      toast.success('Appointment Booked Successfully!', {
        description: `Your meeting has been booked for ${formattedDate} at ${formattedTime}. We will contact you soon to confirm.`,
        duration: 5000,
        icon: <CheckCircle2 className="w-5 h-5 text-primary" />,
      });
    }, 100);
    
    // Here you can add API call to save the appointment
    // Example: await bookAppointment({ date, hour, minute });
  };

  const formatTime = (h: number, m: number) => {
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${displayHour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${period}`;
  };

  const dialogBaseClasses =
    'max-w-[95vw] sm:max-w-[620px] md:max-w-[680px] p-0 gap-0 w-full';
  const dialogSizeClasses = isDesktop
    ? 'md:max-h-none overflow-visible'
    : 'max-h-[85vh] md:max-h-[calc(100vh-4rem)] overflow-y-auto';

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className={`${dialogBaseClasses} ${dialogSizeClasses}`}>
        <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 md:pb-3 border-b">
            <DialogTitle className="text-xl sm:text-2xl font-heading font-bold flex items-center gap-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              >
                <CalendarIcon className="w-5 h-5 text-primary" />
              </motion.div>
              Book Appointment
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-1.5">
              Select your preferred date and time for consultation
            </DialogDescription>
          </DialogHeader>

          <div className="px-4 sm:px-5 py-3 md:py-3.5">
            {/* Desktop: Flex Row Layout */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-start w-full">
              {/* Date Picker */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 w-full md:w-auto md:min-w-0"
              >
                <div className="space-y-2">
                  <Label className="text-sm font-semibold flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-primary" />
                    Select Date
                  </Label>
                  <div className="flex justify-center md:justify-start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                      className="rounded-md border shadow-sm w-full max-w-[320px]"
                    />
                  </div>
                  {date && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs md:text-sm text-muted-foreground text-center md:text-left mt-1"
                    >
                      Selected: <span className="font-medium text-foreground">{format(date, 'EEEE, MMMM d, yyyy')}</span>
                    </motion.p>
                  )}
                </div>
              </motion.div>

              {/* Divider - Only on Desktop */}
              <div className="hidden md:block self-stretch">
                <Separator orientation="vertical" className="h-auto min-h-[220px]" />
              </div>

              {/* Time Picker */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 w-full md:w-auto flex flex-col items-center md:items-start md:min-w-0"
              >
                <div className="space-y-2 w-full">
                  <Label className="text-sm font-semibold flex items-center gap-2 justify-center md:justify-start">
                    <Clock className="w-4 h-4 text-primary" />
                    Select Time
                  </Label>
                  <div className="flex items-center justify-center gap-3 md:gap-3.5">
                    {/* Hour Picker */}
                    <div className="flex flex-col items-center">
                      <Label className="text-xs text-muted-foreground mb-1.5">Hour</Label>
                      <div className="flex flex-col items-center gap-0.5">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 md:h-7 md:w-7 rounded-md hover:bg-primary/10 active:bg-primary/20 transition-all"
                          onClick={incrementHour}
                        >
                          <ChevronUp className="h-3.5 w-3.5 md:h-4 md:w-4" />
                        </Button>
                        <motion.div
                          key={hour}
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 border-primary/30 bg-primary/10 flex items-center justify-center shadow-sm"
                        >
                          <span className="text-lg md:text-xl font-bold text-foreground tabular-nums">
                            {hour.toString().padStart(2, '0')}
                          </span>
                        </motion.div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 md:h-7 md:w-7 rounded-md hover:bg-primary/10 active:bg-primary/20 transition-all"
                          onClick={decrementHour}
                        >
                          <ChevronDown className="h-3.5 w-3.5 md:h-4 md:w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Separator */}
                    <div className="flex items-center pt-6 md:pt-8">
                      <span className="text-xl md:text-2xl font-bold text-primary">:</span>
                    </div>

                    {/* Minute Picker */}
                    <div className="flex flex-col items-center">
                      <Label className="text-xs text-muted-foreground mb-1.5">Minute</Label>
                      <div className="flex flex-col items-center gap-0.5">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 md:h-7 md:w-7 rounded-md hover:bg-primary/10 active:bg-primary/20 transition-all"
                          onClick={incrementMinute}
                        >
                          <ChevronUp className="h-3.5 w-3.5 md:h-4 md:w-4" />
                        </Button>
                        <motion.div
                          key={minute}
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="w-12 h-12 md:w-14 md:h-14 rounded-lg border-2 border-primary/30 bg-primary/10 flex items-center justify-center shadow-sm"
                        >
                          <span className="text-lg md:text-xl font-bold text-foreground tabular-nums">
                            {minute.toString().padStart(2, '0')}
                          </span>
                        </motion.div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 md:h-8 md:w-8 rounded-md hover:bg-primary/10 active:bg-primary/20 transition-all"
                          onClick={decrementMinute}
                        >
                          <ChevronDown className="h-3.5 w-3.5 md:h-4 md:w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs md:text-sm text-center text-primary font-medium"
                  >
                    {formatTime(hour, minute)}
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </div>

          <DialogFooter className="px-4 sm:px-6 pb-4 md:pb-5 gap-2 flex-col sm:flex-row border-t pt-3 md:pt-3.5">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="w-full sm:w-auto sm:flex-initial order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!date}
              className="w-full sm:w-auto sm:flex-initial order-1 sm:order-2"
            >
              Confirm Appointment
            </Button>
          </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentDialog;

