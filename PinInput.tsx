
import React, { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';

interface PinInputProps {
  length: number;
  onComplete: (pin: string) => void;
}

const PinInput: React.FC<PinInputProps> = ({ length, onComplete }) => {
  const [pin, setPin] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/^[0-9]$/.test(value) || value === '') {
      const newPin = [...pin];
      newPin[index] = value;
      setPin(newPin);

      if (value !== '' && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      const fullPin = newPin.join('');
      if (fullPin.length === length) {
        onComplete(fullPin);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && pin[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex justify-center space-x-2 md:space-x-4">
      {pin.map((digit, index) => (
        <input
          key={index}
          // FIX: The ref callback was implicitly returning a value, which is not a valid ref callback type.
          // Changed to a block body to ensure a `void` return type.
          ref={(el) => { inputRefs.current[index] = el; }}
          type="tel"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="w-12 h-12 md:w-14 md:h-14 text-center text-2xl font-semibold bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
        />
      ))}
    </div>
  );
};

export default PinInput;
