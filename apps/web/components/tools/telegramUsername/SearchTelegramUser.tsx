"use client";
import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@workspace/ui/components/form";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Separator } from "@workspace/ui/components/separator";

const schema = z.object({
  username: z
    .string()
    .min(1, { message: "Username is required" })
    .max(64, { message: "Username too long" }),
});

type FormValues = z.infer<typeof schema>;

export default function SearchTelegramUser() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: "" },
  });

  const watched = form.watch();
  const activeFilters = Object.entries(watched).filter(([, v]) => v !== "");

  const onSubmit = form.handleSubmit((data) => {
    // Aquí va la lógica de búsqueda por username
    // por ahora dejamos un placeholder
    // console.log('search username', data.username)
  });

  const clearFilters = () => form.reset();
  const removeFilter = (key: keyof FormValues) => form.setValue(key, "");

  return (
    <div className="shadow-none border-none">
      <div className="space-y-4">
        {activeFilters.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Active Filters:</p>
              <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 text-xs">
                Clear all
              </Button>
            </div>
            <div className="flex items-center gap-2">
              {activeFilters.map(([key, value]) => (
                <Badge key={key} variant="secondary" className="gap-1 pr-1 max-w-[12rem] truncate">
                  <span className="font-medium capitalize">{key}:</span>
                  <span className="max-w-[8rem] truncate ml-1">{String(value)}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeFilter(key as keyof FormValues)}
                    type="button"
                  >
                    ✕
                  </Button>
                </Badge>
              ))}
            </div>
            <Separator />
          </div>
        )}

        <Form {...form}>
          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel className="sr-only">Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Buscar username" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="gap-2">
              Buscar
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
