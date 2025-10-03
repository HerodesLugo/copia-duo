"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@workspace/ui/components/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import React from "react";
import { Search } from "lucide-react";
import { useForm } from "react-hook-form";
import z from "zod";

const schemaResolver = z.object({
  name: z.string({
    required_error: "Name is required",
  }).min(2, { message: "Name should be at least 2 characters." }),
  firstSurname: z.string({
    required_error: "First surname is required",
  }).min(2, { message: "First surname should be at least 2 characters." }),
  secondSurname: z.string({
    required_error: "Second surname is required",
  }).min(2, { message: "Second surname should be at least 2 characters." }),
  dni: z.string({
    required_error: "DNI is required",
  }).regex(/^C2016\d{4,}$/i, { message: "DNI must start with C2016 and have at least 4 digits after." }),
  postalCode: z.string({
    required_error: "Postal code is required",
  }).min(5, { message: "Postal code should be at least 5 characters." }),
  birthDate: z.string({
    required_error: "Birth date is required",
  }).refine((val) => !isNaN(Date.parse(val)), { message: "Birth date must be a valid date." }),
  description: z.string({
    required_error: "Description is required",
  }).min(10, { message: "Description should be at least 10 characters." }),
});

const FormSearch: React.FC = () => {
  const form = useForm({
    resolver: zodResolver(schemaResolver),
  });
  // console.log(form.watch());
  const onSubmit = form.handleSubmit((data) => {
    // console.log(data);
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-5">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input type="text" {...field} />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.name?.message && (
                  <span className="text-red-500">{form.formState.errors.name.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="firstSurname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First Surname</FormLabel>
              <FormControl>
                <Input type="text" {...field} />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.firstSurname?.message && (
                  <span className="text-red-500">{form.formState.errors.firstSurname.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="secondSurname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Second Surname</FormLabel>
              <FormControl>
                <Input type="text" {...field} />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.secondSurname?.message && (
                  <span className="text-red-500">{form.formState.errors.secondSurname.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="dni"
          render={({ field }) => (
            <FormItem>
              <FormLabel>DNI (Only C2016)</FormLabel>
              <FormControl>
                <Input type="text" {...field} />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.dni?.message && (
                  <span className="text-red-500">{form.formState.errors.dni.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="postalCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Postal Code</FormLabel>
              <FormControl>
                <Input type="text" {...field} />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.postalCode?.message && (
                  <span className="text-red-500">{form.formState.errors.postalCode.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="birthDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Birth Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.birthDate?.message && (
                  <span className="text-red-500">{form.formState.errors.birthDate.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <textarea {...field} className="w-full border rounded p-2 min-h-[80px]" />
              </FormControl>
              <FormDescription>
                {form.formState.errors?.description?.message && (
                  <span className="text-red-500">{form.formState.errors.description.message}</span>
                )}
              </FormDescription>
            </FormItem>
          )}
        />
        </div>
        <Button type="submit" className="mt-4 flex items-center gap-2 w-full">
          <Search className="w-4 h-4" /> Search
        </Button>
      </form>
    </Form>
  );
};

export default FormSearch;
