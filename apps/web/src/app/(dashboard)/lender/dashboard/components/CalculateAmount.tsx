"use client";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

const CalculateAmount = () => {
  const [amount, setAmount] = useState(2000);
  const [years, setYears] = useState(5);
  const [paymentMethod, setPaymentMethod] = useState("bank");

  return (
    <div className="w-96 h-[545px] p-8 bg-white shadow-lg rounded-xl border">
      
      <div>
        <h3 className="text-text-gray font-semibold mb-4">AMOUNT</h3>
        <Slider
          value={[amount]}
          onValueChange={(value) => setAmount(value[0])}
          min={1000}
          max={20000}
          step={100}
          className="mb-2"
        />
        <div className="flex justify-between text-gray-500 text-sm">
          <span>$1000</span>
          <span>$20k</span>
        </div>
        <p className="text-2xl font-bold text-center mt-6">£{amount.toLocaleString("en-GB")}.00</p>
      </div>

      <div className="mt-6">
        <h3 className="text-text-gray font-semibold mb-4">PAYMENT PERIOD</h3>
        <Slider
          value={[years]}
          onValueChange={(value) => setYears(value[0])}
          min={0.5}
          max={15}
          step={0.5}
          className="mb-2"
        />
        <div className="flex justify-between text-gray-500 text-sm">
          <span>6 months</span>
          <span>15 years</span>
        </div>
        <p className="text-2xl font-bold text-center mt-6">{years} years</p>
      </div>

      <p className="text-center text-gray-500 text-sm mt-4">Interest Rate 4.95%</p>

      <RadioGroup
        className="flex justify-center gap-4 mt-6"
        value={paymentMethod}
        onValueChange={setPaymentMethod}
      >
        <div className="flex items-center gap-1">
          <RadioGroupItem className="border-4 " value="bank" id="bank" />
          <label htmlFor="bank" className="text-sm">Deposit Bank transfer</label>
        </div>
        <div className="flex items-center gap-1">
          <RadioGroupItem className="border-4 " value="cash" id="cash" />
          <label htmlFor="cash" className="text-sm">Cash</label>
        </div>
      </RadioGroup>

      <div className="mt-8 flex justify-center">
        <Button className="px-6 py-2 text-blue-600 border-2 border-blue-600 rounded-lg bg-transparent hover:bg-blue-600 hover:text-white">
          Send
        </Button>
      </div>
    </div>
  );
};

export default CalculateAmount;
