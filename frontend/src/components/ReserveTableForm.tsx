import { useState } from 'react';
import { useSubmitReservation } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CheckCircle, Loader2 } from 'lucide-react';

interface ReserveTableFormProps {
  onSuccess?: () => void;
}

export default function ReserveTableForm({ onSuccess }: ReserveTableFormProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    numGuests: 2,
  });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitReservation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'numGuests' ? Number(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      setSubmitted(true);
      onSuccess?.();
    } catch {
      // error handled via mutation.isError
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-8 gap-3 text-center">
        <CheckCircle size={48} className="text-gold" />
        <h3 className="font-serif text-xl font-bold text-gold">Reservation Confirmed!</h3>
        <p className="text-muted-foreground text-sm">
          Thank you, {form.name}! We've received your reservation for {form.numGuests} guests on {form.date} at {form.time}. We'll see you soon!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="res-name" className="text-foreground/80 text-sm">Full Name *</Label>
          <Input
            id="res-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="bg-surface border-border text-foreground placeholder:text-muted-foreground focus:border-gold"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="res-phone" className="text-foreground/80 text-sm">Phone Number *</Label>
          <Input
            id="res-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            required
            className="bg-surface border-border text-foreground placeholder:text-muted-foreground focus:border-gold"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="res-date" className="text-foreground/80 text-sm">Date *</Label>
          <Input
            id="res-date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
            min={new Date().toISOString().split('T')[0]}
            className="bg-surface border-border text-foreground focus:border-gold"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="res-time" className="text-foreground/80 text-sm">Time *</Label>
          <Input
            id="res-time"
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            required
            min="11:00"
            max="22:30"
            className="bg-surface border-border text-foreground focus:border-gold"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="res-guests" className="text-foreground/80 text-sm">Number of Guests *</Label>
        <Input
          id="res-guests"
          name="numGuests"
          type="number"
          value={form.numGuests}
          onChange={handleChange}
          min={1}
          max={20}
          required
          className="bg-surface border-border text-foreground focus:border-gold"
        />
      </div>
      {mutation.isError && (
        <p className="text-destructive text-sm">Something went wrong. Please try again.</p>
      )}
      <Button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-gold text-primary-foreground hover:opacity-90 font-semibold py-3 text-base"
      >
        {mutation.isPending ? (
          <><Loader2 size={18} className="animate-spin mr-2" /> Booking...</>
        ) : (
          'Confirm Reservation'
        )}
      </Button>
    </form>
  );
}
