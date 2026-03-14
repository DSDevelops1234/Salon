'use client';

import { useState, useEffect } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, ChevronRight, ArrowLeft, Star, CalendarDays, Clock, User, Phone, Mail, Scissors } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

const steps = [
  "Style",
  "Stylist",
  "Time",
  "Details"
];

const next7Days = Array.from({ length: 7 }).map((_, i) => addDays(new Date(), i));
const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

export default function BookAppointment() {
  const router = useRouter();
  const supabase = createClient();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [userData, setUserData] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  
  const { 
    serviceId, setService, 
    stylistId, setStylist,
    date, setDate,
    timeSlot, setTimeSlot,
    resetBooking
  } = useBookingStore();

  useEffect(() => {
    const fetchData = async () => {
      const { data: servicesData } = await supabase.from('services').select('*').eq('active', true);
      const { data: staffData } = await supabase.from('staff').select('*');
      if (servicesData) setServices(servicesData);
      if (staffData) setStaff(staffData);

      // Try to pre-fill user data
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        if (profile) {
          setUserData({
            firstName: profile.first_name || '',
            lastName: profile.last_name || '',
            email: user.email || '',
            phone: profile.phone || ''
          });
        }
      }
    };
    fetchData();
  }, [supabase]);

  const handleNext = () => {
    if (currentStep === steps.length - 1) {
      handleCompleteBooking();
    } else {
      setCurrentStep(curr => curr + 1);
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(curr => curr - 1);
  };

  const handleCompleteBooking = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const bookingData = {
        customer_id: user?.id || null,
        service_id: serviceId,
        staff_id: stylistId,
        booking_date: format(date!, 'yyyy-MM-dd'),
        booking_time: timeSlot,
        status: 'pending',
        notes: `Customer: ${userData.firstName} ${userData.lastName}, Phone: ${userData.phone}, Email: ${userData.email}`
      };

      const { error: bookingError } = await supabase
        .from('bookings')
        .insert(bookingData);

      if (bookingError) {
        if (bookingError.code === '23505') {
          throw new Error('This time slot has just been taken. Please choose another time.');
        }
        throw bookingError;
      }

      // Send Confirmation Email
      const selectedService = services.find(s => s.id === serviceId);
      const selectedStylist = staff.find(s => s.id === stylistId);

      await fetch('/api/send-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: userData.firstName,
          customerEmail: userData.email,
          serviceName: selectedService?.name,
          date: format(date!, 'MMMM do, yyyy'),
          time: timeSlot,
          stylistName: selectedStylist?.name
        })
      });

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isNextDisabled = () => {
    if (currentStep === 0 && !serviceId) return true;
    if (currentStep === 1 && !stylistId) return true;
    if (currentStep === 2 && (!date || !timeSlot)) return true;
    if (currentStep === 3 && (!userData.firstName || !userData.email)) return true;
    return false;
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3.5rem] border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] text-center max-w-lg w-full"
        >
          <div className="w-24 h-24 bg-vibrant-yellow border-4 border-black rounded-[2rem] flex items-center justify-center mx-auto mb-8 rotate-12">
            <Check className="w-12 h-12 text-black" strokeWidth={3} />
          </div>
          <h2 className="text-5xl md:text-6xl font-heading font-black text-black uppercase mb-6 leading-none">BOOKED IN!</h2>
          <p className="text-xl md:text-2xl text-black/70 font-bold mb-10 leading-tight">
            You&apos;re all set. We&apos;ve sent a confirmation to your email. See you soon!
          </p>
          <Button 
            className="w-full bg-vibrant-orange hover:bg-black text-white font-heading text-2xl uppercase py-8 rounded-full border-4 border-black transition-all shadow-xl"
            onClick={() => {
              resetBooking();
              setIsSuccess(false);
              setCurrentStep(0);
              router.push('/');
            }}
          >
            BACK TO HOME
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary pt-40 pb-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-vibrant-orange rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-vibrant-yellow rounded-full blur-3xl opacity-20" />

      <div className="container relative z-10 mx-auto px-4 max-w-5xl">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-7xl md:text-9xl font-heading font-black text-white uppercase mb-8 leading-[0.85] tracking-tighter"
          >
            GET <br/><span className="text-vibrant-orange">READY</span>
          </motion.h1>
          <p className="text-xl md:text-2xl text-white/80 font-bold uppercase tracking-widest">
            Book your session in 4 simple steps.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-16 relative px-4">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-2 bg-black/20 rounded-full" />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-2 bg-vibrant-orange rounded-full transition-all duration-700 ease-out" 
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }} 
          />
          
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            return (
              <div key={index} className="flex flex-col items-center gap-4 relative z-10">
                <div 
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-[1.25rem] flex items-center justify-center font-heading text-2xl border-4 transition-all duration-300 ${
                    isActive ? 'bg-vibrant-yellow border-black text-black scale-110 rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' :
                    isCompleted ? 'bg-black border-black text-white' :
                    'bg-white border-black text-black opacity-30'
                  }`}
                >
                  {isCompleted ? <Check className="w-8 h-8" strokeWidth={3} /> : index + 1}
                </div>
                <span className={`text-sm md:text-base font-black uppercase tracking-widest ${isActive ? 'text-vibrant-yellow translate-y-2' : 'text-white/40'}`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="bg-white border-8 border-black p-8 md:p-12 rounded-[4rem] shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] relative min-h-[600px] flex flex-col overflow-hidden">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {currentStep === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-10"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-vibrant-orange border-2 border-black rounded-xl rotate-12 flex items-center justify-center">
                      <Scissors className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading text-black uppercase leading-none">Choose Your Style</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map(service => (
                      <button 
                        key={service.id}
                        onClick={() => setService(service.id)}
                        className={`p-8 rounded-[2rem] border-4 text-left transition-all group ${
                          serviceId === service.id 
                            ? 'bg-black border-black text-white shadow-[10px_10px_0px_0px_rgba(255,100,50,1)] -translate-y-1' 
                            : 'bg-vibrant-beige border-black text-black hover:bg-black/5'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-3xl font-heading uppercase leading-none">{service.name}</h3>
                          <span className={`text-2xl font-heading ${serviceId === service.id ? 'text-vibrant-orange' : 'text-black'}`}>₹{service.price}</span>
                        </div>
                        <p className={`text-lg font-bold ${serviceId === service.id ? 'text-white/60' : 'text-black/50'} uppercase tracking-wider`}>
                          {service.duration} MIN SESSION
                        </p>
                      </button>
                    ))}
                    {services.length === 0 && (
                      <div className="col-span-2 py-20 text-center">
                        <div className="animate-spin w-12 h-12 border-4 border-vibrant-orange border-t-transparent rounded-full mx-auto" />
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-10"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-vibrant-blue border-2 border-black rounded-xl rotate-12 flex items-center justify-center">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading text-black uppercase leading-none">Pick Your Stylist</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {staff.map(member => (
                      <button 
                        key={member.id}
                        onClick={() => setStylist(member.id)}
                        className={`relative group rounded-[2.5rem] border-4 transition-all overflow-hidden ${
                          stylistId === member.id 
                            ? 'border-vibrant-orange shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]' 
                            : 'border-black opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="aspect-[4/5]">
                          <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                        </div>
                        <div className={`absolute bottom-0 left-0 right-0 p-6 ${stylistId === member.id ? 'bg-vibrant-orange' : 'bg-white'} border-t-4 border-black transition-colors`}>
                          <h3 className="text-2xl font-heading uppercase leading-none mb-1">{member.name}</h3>
                          <p className={`text-xs font-black uppercase tracking-widest ${stylistId === member.id ? 'text-black' : 'text-black/50'}`}>Master Craftsman</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-12"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-vibrant-yellow border-2 border-black rounded-xl rotate-12 flex items-center justify-center">
                      <CalendarDays className="w-6 h-6 text-black" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading text-black uppercase leading-none">Select Date & Time</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <label className="text-xl font-black uppercase tracking-widest text-black/40 px-2 flex items-center gap-2">
                       Pick a Date
                    </label>
                    <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide -mx-2 px-2">
                      {next7Days.map((d, i) => (
                        <button 
                          key={i}
                          onClick={() => setDate(d)}
                          className={`min-w-[100px] p-6 rounded-[2rem] border-4 flex flex-col items-center justify-center transition-all ${
                            date?.toDateString() === d.toDateString()
                              ? 'bg-black border-black text-white shadow-[6px_6px_0px_0px_rgba(255,100,50,1)] scale-105'
                              : 'bg-vibrant-beige border-black text-black hover:bg-black/5'
                          }`}
                        >
                          <span className="text-sm uppercase tracking-widest font-black opacity-60 mb-2">{format(d, 'EEE')}</span>
                          <span className="text-4xl font-heading leading-none">{format(d, 'dd')}</span>
                          <span className="text-xs font-black uppercase tracking-widest mt-2">{format(d, 'MMM')}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {date && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <label className="text-xl font-black uppercase tracking-widest text-black/40 px-2 flex items-center gap-2">
                         <Clock className="w-6 h-6" /> Choose a Time
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {timeSlots.map((time) => (
                          <button 
                            key={time}
                            onClick={() => setTimeSlot(time)}
                            className={`p-6 rounded-2xl border-4 text-2xl font-heading transition-all ${
                              timeSlot === time
                                ? 'bg-vibrant-orange border-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                                : 'bg-white border-black text-black hover:bg-black/5'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-12"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-secondary border-2 border-black rounded-xl -rotate-12 flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading text-black uppercase leading-none">Your Details</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { label: "First Name", key: "firstName", icon: <User className="w-5 h-5" />, placeholder: "John" },
                      { label: "Last Name", key: "lastName", icon: <Check className="w-5 h-5" />, placeholder: "Doe" },
                      { label: "Email", key: "email", icon: <Mail className="w-5 h-5" />, placeholder: "john@example.com", type: "email" },
                      { label: "Phone", key: "phone", icon: <Phone className="w-5 h-5" />, placeholder: "+91..." }
                    ].map((field) => (
                      <div key={field.key} className="space-y-3">
                        <label className="text-sm font-black uppercase tracking-widest text-black/50 ml-2">
                          {field.label}
                        </label>
                        <div className="relative group">
                          <input 
                            type={field.type || "text"}
                            placeholder={field.placeholder}
                            value={userData[field.key as keyof typeof userData]}
                            onChange={(e) => setUserData({ ...userData, [field.key]: e.target.value })}
                            className="w-full bg-vibrant-beige border-4 border-black rounded-2xl p-5 text-xl font-bold text-black placeholder:text-black/20 focus:outline-none focus:bg-white transition-all peer"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Summary Card */}
                  <div className="mt-12 bg-black p-10 rounded-[3rem] border-4 border-vibrant-orange shadow-[15px_15px_0px_0px_rgba(255,100,50,0.3)] text-white">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-3 h-10 bg-vibrant-orange rounded-full" />
                      <h3 className="text-3xl font-heading uppercase">Booking Summary</h3>
                    </div>
                    
                    <div className="space-y-4 mb-10">
                      {[
                        { label: "Style", value: services.find(s => s.id === serviceId)?.name },
                        { label: "Stylist", value: staff.find(s => s.id === stylistId)?.name },
                        { label: "Date", value: date ? format(date, 'MMMM do, yyyy') : '' },
                        { label: "Time", value: timeSlot }
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-white/10 pb-4">
                          <span className="text-sm font-black uppercase tracking-widest text-white/40">{item.label}</span>
                          <span className="text-xl font-heading text-white uppercase">{item.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xl font-black uppercase tracking-widest text-vibrant-orange">Estimated Total</span>
                      <span className="text-5xl font-heading text-white">₹{services.find(s => s.id === serviceId)?.price}</span>
                    </div>
                  </div>

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 bg-red-500 text-white rounded-2xl border-4 border-black font-bold text-center"
                    >
                      {error}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 border-t-8 border-black pt-10">
            <button
              onClick={handleBack}
              disabled={currentStep === 0 || isSubmitting}
              className="group flex items-center gap-3 text-xl font-black uppercase tracking-widest text-black transition-all hover:-translate-x-2 disabled:opacity-0"
            >
              <div className="w-12 h-12 bg-vibrant-beige border-4 border-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                <ArrowLeft className="w-6 h-6" />
              </div>
              Back
            </button>
            
            <Button
              onClick={handleNext}
              disabled={isNextDisabled() || isSubmitting}
              className={`w-full md:w-auto bg-black hover:bg-vibrant-orange text-white font-heading text-3xl uppercase px-16 py-10 rounded-[2rem] border-4 border-black transition-all shadow-[10px_10px_0px_0px_rgba(255,100,50,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 ${isSubmitting ? 'animate-pulse' : ''}`}
            >
              {isSubmitting ? 'BOOKING...' : (currentStep === steps.length - 1 ? 'CONFIRM NOW' : 'NEXT STEP')} 
              {!isSubmitting && <ChevronRight className="w-8 h-8 ml-2" />}
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
