"use client";
import { useState, FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";

const AutoInsurance = () => {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg">
        {/* Card Header */}
        <div className="text-center p-6">
          {/* Logo */}
          <div className="mx-auto mb-4 relative w-40 h-40">
            <Image
              src="/sovefi.png"
              alt="Sovefi Logo"
              width={140}
              height={40}
              className="object-contain w-full h-full"
              priority
            />
          </div>

          {/* Title and Description */}
          <h2 className="text-3xl font-bold">Sovefi Auto-Insurance</h2>
          <p className="text-lg mt-2">Coming Soon</p>
        </div>

        {/* Card Content */}
        <div className="p-6">
          <p className="text-center mb-6">
            We’re working hard to bring you competitive auto insurance. Please
            stay tuned!
          </p>

          {/* Form or Success Message */}
          {isSubmitted ? (
            <div className="text-center text-green-600 font-semibold">
              Notification sent successfully!
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="flex items-center space-x-2">
                <Mail className="text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-grow py-2 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3D83FF]"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-between py-3 px-4 mt-4 bg-[#3D83FF] text-white rounded-md hover:bg-[#316bcb] focus:outline-none focus:ring-2 focus:ring-[#3D83FF]"
              >
                Notify Me
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        {/* Card Footer */}
        <div className="text-center text-sm text-muted-foreground p-6">
          By subscribing, you agree to our Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  );
};

export default AutoInsurance;
