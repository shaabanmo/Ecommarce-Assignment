"use client";

import { useForm } from "react-hook-form";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";
import { registerUser } from "@/api/auth.api";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const registerSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters")
      .max(30, "Name must be at most 30 characters"),

    email: z
      .string()
      .min(1, "Email is required")
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),

    password: z
      .string()
      .regex(
        /^[A-Z][a-z0-9]{5,10}$/,
        "Start with a capital letter, then 5-10 lowercase letters or numbers",
      ),

    rePassword: z.string().min(1, "Please confirm your password"),

    phone: z
      .string()
      .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export default function Register() {
  type RegisterValues = z.infer<typeof registerSchema>;

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  const router = useRouter();

  const [msg, setmsg] = useState<string | null>(null);

  async function handleRegister(values: RegisterValues) {
    const responseRe = await registerUser(values);
    if (responseRe.message === "success") {
      router.push("/login");
    } else {
      setmsg(responseRe.message);
    }
  }
  return (
    <>
      <div className="container mx-auto">
        <form onSubmit={handleSubmit(handleRegister)}>
          <FieldSet className="w-full max-w-xs">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="username">Name</FieldLabel>
                <Input
                  id="username"
                  type="text"
                  placeholder="Max Leiter"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="Email">Email</FieldLabel>
                <Input
                  id="Email"
                  type="email"
                  placeholder="Max Leiter"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="repassword">Repassword</FieldLabel>
                <Input
                  id="repassword"
                  type="password"
                  placeholder="••••••••"
                  {...register("rePassword")}
                />
                {errors.rePassword && (
                  <p className="text-sm text-red-500">
                    {errors.rePassword.message}
                  </p>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="phone">Phone</FieldLabel>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="01xxxxxxxxx"
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone.message}</p>
                )}
              </Field>
            </FieldGroup>
          </FieldSet>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Register"}
          </Button>
        </form>
        {msg && <p className="text-red-500">{msg}</p>}
      </div>
    </>
  );
}
