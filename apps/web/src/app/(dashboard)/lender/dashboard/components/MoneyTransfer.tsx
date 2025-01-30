"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";

const MoneyTransfer = () => {
  const [country, setCountry] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [receiveAmount, setReceiveAmount] = useState("");
  const [receiverMethod, setReceiverMethod] = useState("cash-pickup");
  const [paymentMethod, setPaymentMethod] = useState("pay-online");

  console.log(country);

  return (
    <div className="w-[420px] h-[545px] p-6 bg-white shadow-lg rounded-xl border">
      <h2 className="text-center text-lg font-bold">Send money online</h2>

      {/* Country Dropdown */}
      <div className="mt-4">
        <label className="text-sm text-gray-600">Receiver’s country</label>
        <Select onValueChange={setCountry}>
          <SelectTrigger className="mt-1 w-full border rounded-md p-2 text-gray-700">
            <SelectValue placeholder="Select country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="usa">USA</SelectItem>
            <SelectItem value="uk">UK</SelectItem>
            <SelectItem value="canada">Canada</SelectItem>
            <SelectItem value="germany">Germany</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Amount Inputs */}
      <div className="mt-4 flex gap-2">
        <Input
          type="number"
          placeholder="0.00"
          className="w-1/2 border rounded-md p-2 text-gray-700"
          value={sendAmount}
          onChange={(e) => setSendAmount(e.target.value)}
        />
        <span className="self-center text-xl">⇄</span>
        <Input
          type="number"
          placeholder="Receive amount"
          className="w-1/2 border rounded-md p-2 text-gray-700"
          value={receiveAmount}
          onChange={(e) => setReceiveAmount(e.target.value)}
        />
      </div>

      {/* Receiver's Money Pickup Method */}
      <p className="text-sm text-gray-600 mt-4">How does your receiver want the money?</p>
      <div className="flex gap-2 mt-2">
        <Button
          variant={receiverMethod === "cash-pickup" ? "default" : "outline"}
          className="w-1/2 rounded-xl flex flex-col items-center justify-center gap-1"
          onClick={() => setReceiverMethod("cash-pickup")}
        >
          <Image src='/cash.png' alt="bank" width={20} height={20} /> <p>Cash pick-up</p>
        </Button>
        <Button
          variant={receiverMethod === "bank-account" ? "default" : "outline"}
          className="w-1/2 rounded-xl flex flex-col items-center justify-center gap-1"
          onClick={() => setReceiverMethod("bank-account")}
        >
          <Image src='/bank.png' alt="bank" width={20} height={20} /> <p>Bank account</p>
        </Button>
      </div>

      {/* Payment Method */}
      <p className="text-sm text-gray-600 mt-4">How would you like to pay?</p>
      <RadioGroup
        className="mt-2 flex gap-4"
        value={paymentMethod}
        onValueChange={setPaymentMethod}
      >
        <div className="flex items-center gap-1">
          <RadioGroupItem className="border-4" value="pay-online" id="pay-online" />
          <label htmlFor="pay-online" className="text-sm">Pay online</label>
        </div>
        <div className="flex items-center gap-1">
          <RadioGroupItem className="border-4" value="pay-instore" id="pay-instore" />
          <label htmlFor="pay-instore" className="text-sm">Pay cash in-store</label>
        </div>
      </RadioGroup>

      {/* Payment Options */}
      <div className="flex gap-2 mt-4">
        <Button variant="outline" className="text-sm w-1/3 flex flex-col items-center justify-center gap-1"> <Image src='/card-icon.png' alt="bank" width={20} height={20} /> <p>Credit card</p> </Button>
        <Button variant="outline" className="text-sm w-1/3 flex flex-col items-center justify-center gap-1"><Image src='/card-icon.png' alt="bank" width={20} height={20} /> <p>Debit card</p></Button>
        <Button variant="outline" className="text-sm w-1/3 flex flex-col items-center justify-center gap-1"><Image src='/card-icon.png' alt="bank" width={20} height={20} /> <p>Bank account</p></Button>
      </div>

      {/* Confirm Button */}
      <div className="mt-6 flex justify-center">
        <Button className="px-6 py-2 text-blue-600 border-2 border-blue-600 rounded-lg bg-transparent hover:bg-blue-600 hover:text-white">
          Confirm
        </Button>
      </div>
    </div>
  );
};

export default MoneyTransfer;
