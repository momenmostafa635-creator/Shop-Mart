"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  loginSchemaType,
} from "@/lib/validationSchema/auth.schema";
import { signInUser } from "@/services/auth.services";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function Login() {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handeleLogin(values: loginSchemaType) {
    // const response = await signInUser(values);
    // console.log(response);
    // if (response.message == "success") {
    //   toast.success("Logged Successfully")
    //   router.push("/")
    // }else{
    //   toast.error(response.message)
    // }
    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });
    if (response?.ok) {
      toast.success("Logged Successfully");
      router.push("/");
    } else {
        toast.error(response?.error)
    }
  }

  return (
    <>
      <main>
        <div className=" max-w-6xl mx-auto p-10">
          <h1 className="text-4xl font-bold mb-6">Welcome to ShopMart</h1>
          <p className=" text-xl font-medium "> Login Now!</p>
          <form
            onSubmit={form.handleSubmit(handeleLogin)}
            className=" max-w-4xl mx-auto mt-10 space-y-8"
          >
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

            <Button className=" w-full cursor-pointer">
              {form.formState.isSubmitting ? <Spinner /> : "Login"}
            </Button>
          </form>
        </div>
      </main>
    </>
  );
}
