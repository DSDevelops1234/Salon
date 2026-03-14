import { create } from 'zustand';

interface BookingState {
  serviceId: string | null;
  stylistId: string | null;
  date: Date | null;
  timeSlot: string | null;
  setService: (id: string) => void;
  setStylist: (id: string) => void;
  setDate: (date: Date) => void;
  setTimeSlot: (time: string) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  serviceId: null,
  stylistId: null,
  date: null,
  timeSlot: null,
  setService: (id) => set({ serviceId: id }),
  setStylist: (id) => set({ stylistId: id }),
  setDate: (date) => set({ date }),
  setTimeSlot: (time) => set({ timeSlot: time }),
  resetBooking: () => set({ serviceId: null, stylistId: null, date: null, timeSlot: null }),
}));
