import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"

const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
]

const unavailableDays = [1, 2, 3, 17, 18, 19, 24, 25, 26]

export function ScheduleCard() {
  const [loading, setLoading] = useState(true)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-w-0">
      <div className="relative mx-auto w-full max-w-sm min-w-0 sm:max-w-md lg:max-w-lg">
        {/* Ambient glow effects */}
        <div className="absolute -top-3 -left-3 h-40 w-40 rounded-full bg-primary/10 blur-3xl sm:-top-4 sm:-left-4 sm:h-56 sm:w-56 lg:h-64 lg:w-64" />
        <div className="absolute -right-3 -bottom-3 h-40 w-40 rounded-full bg-primary/5 blur-3xl sm:-right-4 sm:-bottom-4 sm:h-56 sm:w-56 lg:h-64 lg:w-64" />

        <motion.div
          layout
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-2xl sm:p-5 lg:p-6"
        >
          <AnimatePresence mode="wait">
            {loading ? (
              <Skeleton key="skeleton" />
            ) : isConfirming ? (
              <ConfirmationView
                key="confirm"
                day={selectedDay}
                time={selectedTime}
                onBack={() => {
                  setIsConfirming(false)
                  setSelectedDay(null)
                  setSelectedTime(null)
                }}
              />
            ) : (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col"
              >
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-card-foreground sm:text-xl">Select Date</h2>
                    <p className="text-sm font-medium text-muted-foreground">January 2025</p>
                  </div>
                  <div className="flex gap-2 text-muted-foreground">
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: "var(--muted)" }}
                      whileTap={{ scale: 0.9 }}
                      className="flex h-8 w-8 items-center justify-center rounded border border-border transition-colors hover:text-foreground"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1, backgroundColor: "var(--muted)" }}
                      whileTap={{ scale: 0.9 }}
                      className="flex h-8 w-8 items-center justify-center rounded border border-border transition-colors hover:text-foreground"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Calendar */}
                <motion.div layout className="mb-6">
                  <div className="mb-4 grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-tighter text-muted-foreground/40">
                    {weekDays.map((d) => (
                      <div key={d}>{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 sm:gap-2 text-sm">
                    {Array.from({ length: 31 }, (_, i) => {
                      const day = i + 1
                      const isUnavailable = unavailableDays.includes(day)
                      const isSelected = selectedDay === day

                      return (
                        <motion.button
                          layout
                          key={day}
                          disabled={isUnavailable}
                          onClick={() => {
                            setSelectedDay(day)
                            setSelectedTime(null)
                          }}
                          whileHover={!isUnavailable ? { scale: 1.1 } : {}}
                          whileTap={!isUnavailable ? { scale: 0.95 } : {}}
                          className={`relative flex aspect-square items-center justify-center rounded transition-colors
                            ${isUnavailable
                              ? "cursor-not-allowed text-muted-foreground/20 line-through"
                              : isSelected
                                ? "bg-primary/20 text-primary font-bold"
                                : "text-card-foreground/80 hover:bg-muted cursor-pointer"
                            }
                          `}
                        >
                          {day}
                          {isSelected && (
                            <motion.div
                              layoutId="selected-day"
                              className="absolute inset-0 rounded border border-primary/50"
                              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                </motion.div>

                {/* Time Slots Area */}
                <AnimatePresence>
                  {selectedDay && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mb-4 pt-2 text-xs uppercase tracking-widest text-muted-foreground/50">
                        Available Times
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {timeSlots.map((time, i) => {
                          const isSelected = selectedTime === time
                          return (
                            <motion.button
                              key={time}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.05 }}
                              onClick={() => setSelectedTime(time)}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className={`
                                rounded-xl py-3 text-sm transition-all
                                ${isSelected
                                  ? "bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/10"
                                  : "border border-border text-card-foreground/80 hover:border-primary/40 hover:bg-primary/5"}
                              `}
                            >
                              {time}
                            </motion.button>
                          )
                        })}
                      </div>

                      <AnimatePresence>
                        {selectedTime && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-muted/50 p-4 transition-colors hover:bg-muted"
                          >
                            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                              <div className="text-center text-sm text-muted-foreground sm:text-left">
                                Booking <span className="font-bold text-foreground">Jan {selectedDay}, {selectedTime}</span>
                              </div>
                              <motion.button
                                onClick={() => setIsConfirming(true)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/10 transition-colors hover:bg-primary/90 sm:w-auto"
                              >
                                Continue
                              </motion.button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

function Skeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-3">
          <div className="h-8 w-36 animate-pulse rounded bg-muted" />
          <div className="h-4 w-24 animate-pulse rounded bg-muted/50" />
        </div>
        <div className="flex gap-2">
          <div className="h-8 w-8 animate-pulse rounded bg-muted/50" />
          <div className="h-8 w-8 animate-pulse rounded bg-muted/50" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="mx-auto h-3 w-6 animate-pulse rounded bg-muted/50" />
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {Array.from({ length: 31 }).map((_, i) => (
            <div key={i} className="aspect-square w-full animate-pulse rounded bg-muted/50" />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function ConfirmationView({ day, time, onBack }: { day: number | null, time: string | null, onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center py-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary bg-muted p-1 text-primary"
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-card">
          <CheckCircle2 className="h-10 w-10" />
        </div>
      </motion.div>
      <h3 className="mb-4 text-2xl font-semibold leading-tight text-card-foreground">Booking Confirmed</h3>
      <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
        Your meeting is scheduled for <br />
        <span className="font-medium text-card-foreground">January {day}, 2025 at {time}</span>
      </p>

      <motion.button
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full rounded-xl bg-primary py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/10 transition-colors hover:bg-primary/90"
      >
        Done
      </motion.button>
    </motion.div>
  )
}
