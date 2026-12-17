"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BRANCH_LIST, type BranchId } from "./CabangSection";
import { ALL_POLI } from "./LayananSection";

const BOOKING_SERVICES = ALL_POLI.map((p) => ({
  label: p.bookingLabel,
  short: p.title,
}));

const DAY_HEADERS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const SHORT_DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const FULL_DAYS = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function nextAvailableDate(from: Date): Date {
  const candidate = startOfDay(from);
  if (candidate.getDay() === 0) {
    candidate.setDate(candidate.getDate() + 1);
  }
  return candidate;
}

function formatDateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDateReadable(d: Date) {
  return `${FULL_DAYS[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
}

function formatDateCompact(d: Date) {
  return `${SHORT_DAYS[d.getDay()]}, ${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`;
}

export default function ReservasiSection({
  selectedBranchId,
  onBranchChange,
  selectedService,
  onServiceChange,
}: {
  selectedBranchId: BranchId;
  onBranchChange: (id: BranchId) => void;
  selectedService: string;
  onServiceChange: (service: string) => void;
}) {
  const activeBranch =
    BRANCH_LIST.find((b) => b.id === selectedBranchId) ?? BRANCH_LIST[0];

  const [today, setToday] = useState<Date | null>(null);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>({
    year: 2026,
    month: 11,
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>("10:30");

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const now = startOfDay(new Date());
    const initial = nextAvailableDate(now);
    setToday(now);
    setSelectedDate(initial);
    setViewMonth({ year: initial.getFullYear(), month: initial.getMonth() });
  }, []);

  useEffect(() => {
    if (!activeBranch.slots.includes(selectedSlot)) {
      setSelectedSlot(activeBranch.slots[0]);
    }
  }, [activeBranch, selectedSlot]);

  // Mobile native-style 12 upcoming open days strip (skips Sundays)
  const upcomingOpenDays = useMemo(() => {
    if (!today) return [];
    const list: Date[] = [];
    const cursor = new Date(today);
    while (list.length < 12) {
      if (cursor.getDay() !== 0) {
        list.push(new Date(cursor));
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return list;
  }, [today]);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewMonth.year, viewMonth.month, 1);
    const leadingBlanks = firstDayOfMonth.getDay();
    const totalDays = new Date(
      viewMonth.year,
      viewMonth.month + 1,
      0
    ).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < leadingBlanks; i++) cells.push(null);
    for (let day = 1; day <= totalDays; day++) {
      cells.push(new Date(viewMonth.year, viewMonth.month, day));
    }
    return cells;
  }, [viewMonth]);

  const canGoPrevMonth = useMemo(() => {
    if (!today) return false;
    return (
      viewMonth.year > today.getFullYear() ||
      (viewMonth.year === today.getFullYear() &&
        viewMonth.month > today.getMonth())
    );
  }, [today, viewMonth]);

  const shiftMonth = (delta: number) => {
    setViewMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setErrorMsg("Mohon isi nama lengkap terlebih dahulu.");
      return;
    }
    setErrorMsg("");

    const dateLabel = selectedDate
      ? formatDateReadable(selectedDate)
      : "Jadwal terdekat";

    const lines = [
      `Halo Admin ${activeBranch.title},`,
      `Saya ingin reservasi jadwal periksa gigi:`,
      ``,
      `• Nama: ${patientName.trim()}`,
      patientPhone.trim() ? `• No. WA: ${patientPhone.trim()}` : null,
      `• Cabang: ${activeBranch.shortLabel}`,
      `• Poli / Layanan: ${selectedService}`,
      `• Tanggal: ${dateLabel}`,
      `• Jam: ${selectedSlot} WITA`,
      notes.trim() ? `• Catatan: ${notes.trim()}` : null,
      ``,
      `Mohon konfirmasi ketersediaan slotnya ya. Terima kasih!`,
    ].filter((line): line is string => line !== null);

    const url = `https://wa.me/${activeBranch.waNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reservasi"
      className="relative z-20 bg-gradient-to-b from-[#F4F9FD] via-[#EEF6FC] to-[#F5FAFE] px-4 py-9 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Compact Header */}
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[1.35rem] font-semibold tracking-[-0.03em] text-[#102B46] sm:text-[clamp(1.4rem,2.2vw,1.85rem)]">
            Reservasi
          </h2>
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#40A6D6]">
            Langsung via WA
          </p>
        </div>

        {/* Unified Booking Card */}
        <div className="mt-4 overflow-hidden rounded-[22px] border border-[#264B6F]/10 bg-white shadow-[0_18px_46px_-24px_rgba(38,75,111,0.16)] sm:mt-5">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 divide-y divide-[#264B6F]/8 lg:grid-cols-12 lg:divide-x lg:divide-y-0"
          >
            {/* LEFT PANEL (7 cols) */}
            <div className="space-y-4 p-4 sm:p-6 lg:col-span-7">
              {/* Step 1: Cabang (Compact 2-Col Pill Switcher on Mobile!) */}
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5B7994]">
                  1. Cabang
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {BRANCH_LIST.map((branch) => {
                    const active = branch.id === selectedBranchId;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => onBranchChange(branch.id)}
                        className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all ${
                          active
                            ? "border-[#40A6D6] bg-[#EFF8FE] ring-1 ring-[#40A6D6]/25"
                            : "border-[#264B6F]/12 bg-white hover:border-[#40A6D6]/40"
                        }`}
                      >
                        <MapPin
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? "text-[#40A6D6]" : "text-[#7A96B0]"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-semibold text-[#102B46] sm:text-[12.5px]">
                            <span className="sm:hidden">
                              {branch.id === "banjarmasin"
                                ? "Banjarmasin"
                                : "Banjarbaru"}
                            </span>
                            <span className="hidden sm:inline">
                              {branch.shortLabel}
                            </span>
                          </p>
                          <p className="truncate text-[10.5px] text-[#5B7994]">
                            {branch.id === "banjarmasin"
                              ? "09.00–20.30"
                              : "09.00–21.00"}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Poli (Native Horizontal Swipe Strip on Mobile · Wrapped Grid on sm+) */}
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5B7994]">
                  2. Poli &amp; Layanan
                </p>
                <div className="no-scrollbar -mx-4 mt-2 flex flex-nowrap gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
                  {BOOKING_SERVICES.map((service) => {
                    const active = selectedService === service.label;
                    return (
                      <button
                        key={service.label}
                        type="button"
                        onClick={() => onServiceChange(service.label)}
                        className={`min-h-[34px] shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-all ${
                          active
                            ? "bg-gradient-to-r from-[#40A6D6] to-[#2B8EC0] text-white shadow-[0_4px_12px_rgba(64,166,214,0.28)]"
                            : "border border-[#264B6F]/12 bg-[#F8FBFE] text-[#264B6F] hover:border-[#40A6D6]/50 hover:bg-[#EDF7FD]"
                        }`}
                      >
                        <span className="sm:hidden">{service.short}</span>
                        <span className="hidden sm:inline">{service.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Native Horizontal Date Strip on Mobile · Full Calendar Grid on sm+ */}
              <div className="space-y-3.5 sm:grid sm:grid-cols-12 sm:gap-4 sm:space-y-0 sm:pt-1">
                {/* MOBILE (< sm): Sleek Horizontal Swipe 12-Day Date Strip */}
                <div className="sm:hidden">
                  <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5B7994]">
                    <CalendarDays className="h-3 w-3 text-[#40A6D6]" />
                    3. Tanggal
                  </p>
                  <div className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-0.5">
                    {upcomingOpenDays.map((day) => {
                      const isSelected =
                        selectedDate !== null &&
                        formatDateKey(day) === formatDateKey(selectedDate);
                      return (
                        <button
                          key={formatDateKey(day)}
                          type="button"
                          onClick={() => setSelectedDate(day)}
                          className={`flex w-[56px] shrink-0 cursor-pointer flex-col items-center rounded-xl border py-2 transition-all ${
                            isSelected
                              ? "border-[#264B6F] bg-[#264B6F] text-white shadow-[0_6px_14px_rgba(38,75,111,0.24)]"
                              : "border-[#264B6F]/12 bg-[#F9FCFF] text-[#1D3F5F]"
                          }`}
                        >
                          <span
                            className={`text-[10px] font-medium ${
                              isSelected ? "text-[#9EDDF9]" : "text-[#6B859D]"
                            }`}
                          >
                            {SHORT_DAYS[day.getDay()]}
                          </span>
                          <span className="mt-0.5 text-[15px] font-bold leading-none">
                            {day.getDate()}
                          </span>
                          <span
                            className={`mt-1 text-[9.5px] ${
                              isSelected ? "text-white/80" : "text-[#7A96B0]"
                            }`}
                          >
                            {SHORT_MONTHS[day.getMonth()]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* DESKTOP / TABLET (sm+): Compact Monthly Mini Calendar */}
                <div className="hidden rounded-xl border border-[#264B6F]/10 bg-[#F9FCFF] p-3.5 sm:col-span-7 sm:block">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#102B46]">
                      <CalendarDays className="h-3.5 w-3.5 text-[#40A6D6]" />
                      {MONTH_NAMES[viewMonth.month]} {viewMonth.year}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={!canGoPrevMonth}
                        onClick={() => shiftMonth(-1)}
                        aria-label="Bulan sebelumnya"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#264B6F]/10 bg-white text-[#264B6F] hover:border-[#40A6D6] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => shiftMonth(1)}
                        aria-label="Bulan berikutnya"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#264B6F]/10 bg-white text-[#264B6F] hover:border-[#40A6D6]"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 grid grid-cols-7 gap-1 text-center">
                    {DAY_HEADERS.map((d, idx) => (
                      <span
                        key={d}
                        className={`py-0.5 text-[10px] font-semibold uppercase ${
                          idx === 0 ? "text-[#9AB0C4]" : "text-[#5B7994]"
                        }`}
                      >
                        {d}
                      </span>
                    ))}

                    {calendarCells.map((cell, i) => {
                      if (!cell) {
                        return <span key={`blank-${i}`} aria-hidden="true" />;
                      }

                      const isSunday = cell.getDay() === 0;
                      const isPast = today ? cell < today : false;
                      const disabled = isSunday || isPast;
                      const isSelected =
                        selectedDate !== null &&
                        formatDateKey(cell) === formatDateKey(selectedDate);

                      return (
                        <button
                          key={formatDateKey(cell)}
                          type="button"
                          disabled={disabled}
                          title={
                            isSunday
                              ? "Minggu tutup"
                              : formatDateReadable(cell)
                          }
                          onClick={() => setSelectedDate(cell)}
                          className={`flex h-8 w-full items-center justify-center rounded-lg text-[12px] font-medium transition-all ${
                            isSelected
                              ? "bg-[#264B6F] font-semibold text-white shadow-sm"
                              : disabled
                                ? "cursor-not-allowed text-[#BACAD8]"
                                : "cursor-pointer text-[#1D3F5F] hover:bg-[#E4F3FC]"
                          }`}
                        >
                          {cell.getDate()}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2 text-[10.5px] text-[#6B859D]">
                    Senin–Sabtu · Minggu tutup
                  </p>
                </div>

                {/* Time Slots: Compact 4-Col Grid on Mobile (2 Tight Rows!) · 2-Col on sm+ */}
                <div className="sm:col-span-5">
                  <p className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5B7994]">
                    <Clock className="h-3 w-3 text-[#40A6D6]" />
                    <span className="sm:hidden">4. Jam (WITA)</span>
                    <span className="hidden sm:inline">3. Jam (WITA)</span>
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-2">
                    {activeBranch.slots.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`min-h-[36px] cursor-pointer rounded-lg border px-2 py-1.5 font-mono text-[11.5px] font-semibold transition-all sm:text-[12px] ${
                            active
                              ? "border-[#40A6D6] bg-[#40A6D6] text-white shadow-[0_4px_12px_rgba(64,166,214,0.28)]"
                              : "border-[#264B6F]/12 bg-white text-[#1D3F5F] hover:border-[#40A6D6]/50 hover:bg-[#F1F8FD]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL (5 cols): Patient Details + Live Compact Summary + Submit */}
            <div className="flex flex-col justify-between bg-[#FAFDFF] p-4 sm:p-6 lg:col-span-5">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5B7994]">
                  Data Pasien
                </p>

                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-1">
                  <div>
                    <label
                      htmlFor="reservasi-nama"
                      className="block text-[11.5px] font-semibold text-[#1D3F5F]"
                    >
                      Nama Lengkap <span className="text-[#40A6D6]">*</span>
                    </label>
                    <input
                      id="reservasi-nama"
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder="Nama pasien"
                      className="mt-1 w-full rounded-xl border border-[#264B6F]/15 bg-white px-3 py-2 text-[13px] text-[#102B46] placeholder:text-[#96AEC3] focus:border-[#40A6D6] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-1">
                    <div>
                      <label
                        htmlFor="reservasi-wa"
                        className="block text-[11.5px] font-semibold text-[#1D3F5F]"
                      >
                        No. WhatsApp
                      </label>
                      <input
                        id="reservasi-wa"
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="08xx-xxxx"
                        className="mt-1 w-full rounded-xl border border-[#264B6F]/15 bg-white px-3 py-2 text-[13px] text-[#102B46] placeholder:text-[#96AEC3] focus:border-[#40A6D6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reservasi-catatan"
                        className="block text-[11.5px] font-semibold text-[#1D3F5F]"
                      >
                        Catatan{" "}
                        <span className="font-normal text-[#7B95AC]">
                          (opsional)
                        </span>
                      </label>
                      <input
                        id="reservasi-catatan"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Keluhan singkat"
                        className="mt-1 w-full rounded-xl border border-[#264B6F]/15 bg-white px-3 py-2 text-[13px] text-[#102B46] placeholder:text-[#96AEC3] focus:border-[#40A6D6] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Mobile Single-Bar Summary · Desktop Full Ticket */}
                <div className="mt-3.5 rounded-xl border border-[#40A6D6]/25 bg-white px-3.5 py-2.5 sm:mt-4 sm:p-3.5">
                  <div className="flex items-center justify-between gap-2 sm:border-b sm:border-[#264B6F]/10 sm:pb-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] font-semibold text-[#102B46] sm:text-[10.5px] sm:uppercase sm:tracking-[0.12em] sm:text-[#264B6F]">
                      <Sparkles className="h-3 w-3 shrink-0 text-[#40A6D6]" />
                      <span className="truncate sm:hidden">
                        {activeBranch.id === "banjarmasin"
                          ? "Banjarmasin"
                          : "Banjarbaru"}{" "}
                        ·{" "}
                        {selectedDate ? formatDateCompact(selectedDate) : "—"}
                      </span>
                      <span className="hidden sm:inline">Ringkasan</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-[#ECF7FD] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#264B6F]">
                      {selectedSlot} WITA
                    </span>
                  </div>

                  <dl className="mt-2.5 hidden space-y-1 text-[12px] sm:block">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#637F99]">Cabang</dt>
                      <dd className="text-right font-semibold text-[#102B46]">
                        {activeBranch.shortLabel}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#637F99]">Poli</dt>
                      <dd className="truncate text-right font-semibold text-[#102B46]">
                        {selectedService}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#637F99]">Tanggal</dt>
                      <dd className="text-right font-semibold text-[#102B46]">
                        {selectedDate ? formatDateReadable(selectedDate) : "—"}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#637F99]">Admin WA</dt>
                      <dd className="text-right font-mono text-[11.5px] font-medium text-[#264B6F]">
                        {activeBranch.phone}
                      </dd>
                    </div>
                  </dl>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-2 text-[11.5px] font-medium text-[#C0392B]"
                  >
                    {errorMsg}
                  </p>
                )}

                {submitted && (
                  <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-[#EAF8F0] px-3 py-2 text-[11.5px] font-medium text-[#1D6B42]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp admin {activeBranch.shortLabel} dibuka.</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-3.5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#264B6F] to-[#1B3A58] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(38,75,111,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#2C5882] hover:to-[#204569] sm:mt-4"
              >
                <MessageCircle className="h-4 w-4 text-[#7AD0F5]" />
                <span>Konfirmasi via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
