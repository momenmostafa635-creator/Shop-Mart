"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  registerSchemaType,
} from "@/lib/validationSchema/auth.schema";
import { signUpUser } from "@/services/auth.services";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(registerSchema),
    mode:"all",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  async function handeleRegister(values: registerSchemaType) {
    console.log(values);
    const response = await signUpUser(values);
    console.log(response);
    if (response.message == "success") {
      toast.success("Registered Successfully")
      router.push("/login")
    }else{
      toast.error(response.message)
    }
  }

  return (
    <>
      <main>
        <div className=" max-w-6xl mx-auto p-10">
          <h1 className="text-4xl font-bold mb-6">Welcome to ShopMart</h1>
          <p className=" text-xl font-medium "> Register Now!</p>
          <form
            onSubmit={form.handleSubmit(handeleRegister)}
            className=" max-w-4xl mx-auto mt-10 space-y-8"
          >
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input
                    type="text"
                    {...field}
                    id={field.name}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    type="email"
                    {...field}
                    id={field.name}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>password</FieldLabel>
                  <Input
                    type="password"
                    {...field}
                    id={field.name}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>rePassword</FieldLabel>
                  <Input
                    type="password"
                    {...field}
                    id={field.name}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>phone</FieldLabel>
                  <Input
                    type="tel"
                    {...field}
                    id={field.name}
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Button className=" w-full cursor-pointer">
              {form.formState.isSubmitting ? <Spinner/> : "Rrgister"}
            </Button>
          </form>
        </div>
      </main>
    </>
  );
}
