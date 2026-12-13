import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { BookingRecord } from '../config/salonConfig';
import { buildWhatsAppBookingUrl, formatInr } from '../logic/bookingLogic';
import {
  ConciergeState,
  createInitialConciergeState,
  processConciergeMessage,
} from '../logic/chatbotLogic';
import { UnikaaLogoMark } from './UnikaaLogo';

interface UnikaaConciergeChatProps {
  bookedSlotsMap: Record<string, string[]>;
  onConfirmBooking: (record: BookingRecord, nextBookedMap: Record<string, string[]>) => void;
}

export const UnikaaConciergeChat: React.FC<UnikaaConciergeChatProps> = ({
  bookedSlotsMap,
  onConfirmBooking,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [chatState, setChatState] = useState<ConciergeState>(() =>
    createInitialConciergeState()
  );
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatState.messages, isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const { nextState, newBooking } = processConciergeMessage({
      userText: text,
      state: chatState,
      bookedSlotsMap,
    });
    setChatState(nextState);
    setInput('');
    if (newBooking) {
      onConfirmBooking(newBooking.record, newBooking.nextBookedMap);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setChatState(createInitialConciergeState());
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-16 right-4 md:bottom-6 md:right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Unikaa Concierge chat' : 'Open Unikaa Concierge chat'}
          className="btn-shimmer inline-flex items-center gap-2.5 rounded-full border border-[#d4af61]/55 bg-[#121018]/95 px-4 py-3 text-xs sm:text-sm font-medium text-[#f5efe6] shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md hover:border-[#d4af61] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61]"
        >
          {isOpen ? (
            <>
              <X className="w-4 h-4 text-[#d4af61]" aria-hidden="true" />
              <span className="whitespace-nowrap">Close Concierge</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#d4af61]" aria-hidden="true" />
              <span className="whitespace-nowrap">Unikaa Concierge</span>
            </>
          )}
        </button>
      </div>

      {/* Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-32 right-4 left-4 sm:left-auto sm:w-[390px] md:bottom-22 md:right-6 z-40 rounded-2xl border border-[#d4af61]/35 bg-[#0e0c14]/98 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col overflow-hidden max-h-[70vh] sm:max-h-[540px]"
            role="dialog"
            aria-label="Unikaa Concierge Booking Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[#d4af61]/18 bg-[#14111c]">
              <div className="flex items-center gap-2.5 min-w-0">
                <UnikaaLogoMark className="w-8 h-8 shrink-0" />
                <div className="min-w-0">
                  <div className="font-display text-lg font-semibold text-[#f5efe6] leading-tight truncate">
                    Unikaa Concierge
                  </div>
                  <div className="text-[11px] text-[#a69ea8] truncate">
                    Instant Slot Booking Assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Restart conversation"
                  aria-label="Restart chat"
                  className="p-2 rounded-lg text-[#a69ea8] hover:text-[#f5efe6] hover:bg-[#1e1a29] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize chat"
                  className="p-2 rounded-lg text-[#a69ea8] hover:text-[#f5efe6] hover:bg-[#1e1a29] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 text-sm"
            >
              {chatState.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#d4af61] text-[#07060a] font-medium rounded-br-sm'
                        : 'bg-[#171420] border border-[#d4af61]/18 text-[#f5efe6] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Embedded Booking Confirmation Slip */}
                  {msg.bookingReceipt && (
                    <div className="mt-2.5 w-[90%] rounded-xl border border-[#d4af61]/35 bg-[#09080c] p-3.5 space-y-2 text-xs">
                      <div className="text-[#edd294] font-medium tracking-wide uppercase">
                        Confirmed · {msg.bookingReceipt.id}
                      </div>
                      <div className="text-[#f5efe6] font-medium">
                        {msg.bookingReceipt.serviceName} ({formatInr(msg.bookingReceipt.priceInr)})
                      </div>
                      <div className="text-[#a69ea8] tabular-nums">
                        {msg.bookingReceipt.dateLabel} at {msg.bookingReceipt.timeSlot}
                      </div>
                      <div className="text-[#a69ea8] tabular-nums">
                        Guest: {msg.bookingReceipt.customerName} · {msg.bookingReceipt.customerPhone}
                      </div>
                      <a
                        href={buildWhatsAppBookingUrl(msg.bookingReceipt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[#edd294] hover:underline font-medium"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Share slip on WhatsApp</span>
                      </a>
                    </div>
                  )}

                  {/* Interactive Quick Replies */}
                  {msg.sender === 'concierge' && msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                      {msg.quickReplies.map((reply) => (
                        <button
                          key={reply}
                          type="button"
                          onClick={() => sendMessage(reply)}
                          className="rounded-lg border border-[#d4af61]/30 bg-[#14111c] px-2.5 py-1.5 text-xs text-[#edd294] hover:bg-[#d4af61] hover:text-[#07060a] transition-colors cursor-pointer text-left"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-[#d4af61]/18 bg-[#121019] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  chatState.step === 'awaiting_name'
                    ? 'Type your name...'
                    : chatState.step === 'awaiting_phone'
                      ? 'Enter 10-digit mobile number...'
                      : 'Ask or type your reply...'
                }
                className="flex-1 rounded-xl border border-[#d4af61]/20 bg-[#09080c] px-3.5 py-2.5 text-xs sm:text-sm text-[#f5efe6] placeholder:text-[#a69ea8]/55 focus:border-[#d4af61] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-[#d4af61] text-[#07060a] hover:bg-[#edd294] transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
