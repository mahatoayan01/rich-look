import React, { createContext, useContext, useEffect, useState } from 'react';
import { SALON_DATA } from '../data/salonData';

const SalonContext = createContext(null);

const BOOKINGS_STORAGE_KEY = 'rich_look_bookings_v1';
const CART_STORAGE_KEY = 'rich_look_cart_v1';
const OWNER_AUTH_KEY = 'rich_look_owner_auth_v1';

export function SalonProvider({ children }) {
  const [selectedServices, setSelectedServices] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : SALON_DATA.sampleBookings;
    } catch {
      return SALON_DATA.sampleBookings;
    }
  });

  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(selectedServices));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [selectedServices]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [bookings]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const addServiceToBooking = (service) => {
    setSelectedServices((prev) => {
      if (prev.some((item) => item.id === service.id)) {
        showToast(`${service.name} is already in your booking list`);
        return prev;
      }
      showToast(`Added "${service.name}" to your booking`);
      return [...prev, service];
    });
  };

  const removeServiceFromBooking = (serviceId) => {
    setSelectedServices((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const clearBookingCart = () => {
    setSelectedServices([]);
  };

  const createBooking = (bookingPayload) => {
    const newBooking = {
      id: `RL-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      ...bookingPayload,
    };
    setBookings((prev) => [newBooking, ...prev]);
    clearBookingCart();
    return newBooking;
  };

  const updateBookingStatus = (bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status: nextStatus } : booking
      )
    );
    showToast(`Booking ${bookingId} updated to ${nextStatus}`);
  };

  const resetDemoBookings = () => {
    setBookings(SALON_DATA.sampleBookings);
    showToast('Demo bookings reset to initial state');
  };

  const loginOwner = (username, password) => {
    const { username: demoUser, password: demoPass } = SALON_DATA.ownerDemoCredentials;
    if (username.trim() === demoUser && password === demoPass) {
      setIsOwnerAuthenticated(true);
      try {
        localStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // ignore
      }
      return true;
    }
    return false;
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
    try {
      localStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServices,
        addServiceToBooking,
        removeServiceFromBooking,
        clearBookingCart,
        bookings,
        createBooking,
        updateBookingStatus,
        resetDemoBookings,
        isOwnerAuthenticated,
        loginOwner,
        logoutOwner,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) throw new Error('useSalon must be used inside SalonProvider');
  return ctx;
}
