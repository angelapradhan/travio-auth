"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import { RegisterDto } from "../dtos/auth.dto";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
    defaultValues: {
      fullName: "",
      email: "",
      countryCode: "+977",
      phone: "",
      password: "",
      acceptTerms: false,
    },
  });

  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">
      {/* Full Name */}
      <div>
        <label className="block text-[11.5px] font-semibold text-[#1f1c18] mb-1">
          Full Name
        </label>
        <div className="relative">
          <User className="h-3.5 w-3.5 text-[#7c7368] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Enter your full name"
            {...register("fullName")}
            className="w-full rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] pl-9 pr-3 py-1.5 text-[13px] text-[#1f1c18] placeholder:text-[#8a8278] outline-none focus:border-[#634832] focus:bg-white transition"
          />
        </div>
        {errors.fullName && (
          <p className="text-red-600 text-[11px] mt-0.5">
            {errors.fullName.message}
          </p>
        )} 
      </div>

      {/* Email */}
      <div>
        <label className="block text-[11.5px] font-semibold text-[#1f1c18] mb-1">
          Email Address
        </label>
        <div className="relative">
          <Mail className="h-3.5 w-3.5 text-[#7c7368] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            placeholder="name@gmail.com"
            {...register("email")}
            className="w-full rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] pl-9 pr-3 py-1.5 text-[13px] text-[#1f1c18] placeholder:text-[#8a8278] outline-none focus:border-[#634832] focus:bg-white transition"
          />
        </div>
        {errors.email && (
          <p className="text-red-600 text-[11px] mt-0.5">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Mobile Number */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-[11.5px] font-semibold text-[#1f1c18]">
            Mobile Number
          </label>
          <span className="text-[10px] text-[#7c7368]">
            Required for emergency SMS dispatch
          </span>
        </div>
        <div className="flex gap-2">
          <select
            {...register("countryCode")}
            className="rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] px-2.5 py-1.5 text-[12.5px] text-[#1f1c18] outline-none focus:border-[#634832] focus:bg-white transition"
          >
            <option value="+977">🇳🇵 +977</option>
            <option value="+91">🇮🇳 +91</option>
            <option value="+1">🇺🇸 +1</option>
          </select>
          <div className="relative flex-1">
            <Phone className="h-3.5 w-3.5 text-[#7c7368] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              placeholder="9841672828"
              {...register("phone")}
              className="w-full rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] pl-9 pr-3 py-1.5 text-[13px] text-[#1f1c18] placeholder:text-[#8a8278] outline-none focus:border-[#634832] focus:bg-white transition"
            />
          </div>
        </div>
        {errors.phone && (
          <p className="text-red-600 text-[11px] mt-0.5">
            {errors.phone.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="block text-[11.5px] font-semibold text-[#1f1c18] mb-1">
          Password
        </label>
        <div className="relative">
          <Lock className="h-3.5 w-3.5 text-[#7c7368] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••••••"
            {...register("password")}
            className="w-full rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] pl-9 pr-9 py-1.5 text-[13px] text-[#1f1c18] placeholder:text-[#8a8278] outline-none focus:border-[#634832] focus:bg-white transition"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6d665d] hover:text-[#1f1c18]"
          >
            {showPassword ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#7c7368] mt-1">
          <span>Enter at least 8 characters</span>
          <span>8+ chars, numbers &amp; symbols</span>
        </div>
        {errors.password && (
          <p className="text-red-600 text-[11px] mt-0.5">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Terms */}
      <label className="flex items-start gap-2 text-[11px] text-[#5f584f] pt-0.5 cursor-pointer">
        <input
          type="checkbox"
          {...register("acceptTerms")}
          className="mt-0.5 h-3.5 w-3.5 rounded border-[#d8d0c5] accent-[#634832]"
        />
        <span>
          I agree to Travio&apos;s{" "}
          <span className="underline text-[#1f1c18] font-medium">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="underline text-[#1f1c18] font-medium">
            Privacy Policy
          </span>
          , including spatial location routing.
        </span>
      </label>
      {errors.acceptTerms && (
        <p className="text-red-600 text-[11px]">{errors.acceptTerms.message}</p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-[#634832] hover:bg-[#4f3826] text-white py-2 text-[13px] font-medium transition flex items-center justify-center gap-1.5"
      >
        Create Account &amp; Start Safer Travel
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* OR Divider */}
      <div className="relative flex items-center py-0.5">
        <div className="flex-grow border-t border-[#ebe5dc]" />
        <span className="shrink-0 mx-3 text-[10px] font-medium uppercase tracking-wider text-[#6d665d]">
          OR
        </span>
        <div className="flex-grow border-t border-[#ebe5dc]" />
      </div>

      <p className="text-center text-xs text-[#5f584f]">
        Already have a Travio account?{" "}
        <Link
          href="/login"
          className="underline font-semibold text-[#1f1c18] hover:text-[#634832]"
        >
          Log In
        </Link>
      </p>
    </form>
  );
}