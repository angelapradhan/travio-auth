"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserCheck,
  Shield,
  ArrowRight,
} from "lucide-react";
import { LoginDto } from "../dtos/auth.dto";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    defaultValues: {
      role: "traveler",
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const role = watch("role");

  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
      {/* Role Toggle */}
      <div className="grid grid-cols-2 rounded-lg border border-[#e6e0d8] p-0.5 bg-[#f5f2ed]">
        <button
          type="button"
          onClick={() => setValue("role", "traveler")}
          className={`flex items-center justify-center gap-1.5 py-2 text-[12.5px] rounded-md font-medium transition ${
            role === "traveler"
              ? "bg-white text-[#1f1c18] shadow-xs"
              : "text-[#6d665d] hover:text-[#1f1c18]"
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" />
          Traveler
        </button>
        <button
          type="button"
          onClick={() => setValue("role", "admin")}
          className={`flex items-center justify-center gap-1.5 py-2 text-[12.5px] rounded-md font-medium transition ${
            role === "admin"
              ? "bg-white text-[#1f1c18] shadow-xs"
              : "text-[#6d665d] hover:text-[#1f1c18]"
          }`}
        >
          <Shield className="h-3.5 w-3.5" />
          Admin
        </button>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-semibold text-[#1f1c18] mb-1">
          Email Address
        </label>
        <div className="relative">
          <Mail className="h-3.5 w-3.5 text-[#7c7368] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            placeholder="name@gmail.com"
            {...register("email")}
            className="w-full rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] pl-9 pr-3 py-2.5 text-[13.5px] text-[#1f1c18] placeholder:text-[#8a8278] outline-none focus:border-[#634832] focus:bg-white transition"
          />
        </div>
        {errors.email && (
          <p className="text-red-600 text-[11px] mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-semibold text-[#1f1c18]">
            Password
          </label>
          <Link
            href="/forget-password"
            className="text-[11.5px] text-[#6d665d] hover:text-[#1f1c18] hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Lock className="h-3.5 w-3.5 text-[#7c7368] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••••••"
            {...register("password")}
            className="w-full rounded-lg border border-[#e6e0d8] bg-[#f4f1ec] pl-9 pr-10 py-2.5 text-[13.5px] text-[#1f1c18] placeholder:text-[#8a8278] outline-none focus:border-[#634832] focus:bg-white transition"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6d665d] hover:text-[#1f1c18]"
          >
            {showPassword ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-red-600 text-[11px] mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Remember Me */}
      <label className="flex items-center gap-2 text-xs text-[#5f584f] cursor-pointer">
        <input
          type="checkbox"
          {...register("rememberMe")}
          className="h-3.5 w-3.5 rounded border-[#d8d0c5] accent-[#634832]"
        />
        Keep me signed in on this device
      </label>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-[#634832] hover:bg-[#4f3826] text-white py-2.5 text-[13.5px] font-medium transition flex items-center justify-center gap-1.5"
      >
        Sign In to Travio
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      {/* OR Divider */}
      <div className="relative flex items-center py-1.5">
        <div className="flex-grow border-t border-[#ebe5dc]" />
        <span className="shrink-0 mx-3 text-[10.5px] font-medium uppercase tracking-wider text-[#6d665d]">
          OR
        </span>
        <div className="flex-grow border-t border-[#ebe5dc]" />
      </div>

      <p className="text-center text-[12.5px] text-[#5f584f]">
        Don&apos;t have an account yet?{" "}
        <Link
          href="/register"
          className="underline font-semibold text-[#1f1c18] hover:text-[#634832]"
        >
          Create a Travio account
        </Link>
      </p>
    </form>
  );
}