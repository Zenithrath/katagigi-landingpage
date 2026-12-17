"use client";

import { useState } from "react";
import SmoothScrollProvider, { smoothScrollToId } from "./SmoothScrollProvider";
import Navbar from "./Navbar";
import Hero from "./Hero";
import {
  TracedClinicShowcase,
  TracedEditorialReveal,
  TracedHowItWorks,
  TracedServicesCarousel,
} from "./TracedBelowHero";
import CabangSection, { type BranchId } from "./CabangSection";
import ReservasiSection from "./ReservasiSection";
import FaqCompactSection from "./FaqCompactSection";
import FooterSection from "./FooterSection";

export default function KataGigiLanding() {
  const [selectedBranchId, setSelectedBranchId] =
    useState<BranchId>("banjarmasin");
  const [selectedService, setSelectedService] = useState<string>(
    "Umum · Scaling & Checkup"
  );

  const jumpToReservasi = () => {
    smoothScrollToId("reservasi");
  };

  const handleSelectService = (bookingLabel: string) => {
    setSelectedService(bookingLabel);
    jumpToReservasi();
  };

  const handleSelectBranch = (branchId: BranchId) => {
    setSelectedBranchId(branchId);
    jumpToReservasi();
  };

  return (
    <SmoothScrollProvider>
      <Navbar />
      <main>
        <Hero />
        <TracedEditorialReveal />
        <TracedServicesCarousel onSelectService={handleSelectService} />
        <TracedHowItWorks />
        <TracedClinicShowcase />
        <CabangSection onSelectBranchForBooking={handleSelectBranch} />
        <ReservasiSection
          selectedBranchId={selectedBranchId}
          onBranchChange={setSelectedBranchId}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <FaqCompactSection />
      </main>
      <FooterSection onSelectService={handleSelectService} />
    </SmoothScrollProvider>
  );
}
