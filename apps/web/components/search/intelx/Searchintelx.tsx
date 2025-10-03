"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Search } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Card, CardContent } from "@workspace/ui/components/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@workspace/ui/components/form";
import { SelectDropdown } from "@/components/ui/select-dropdown";
import { SearchIntelxSchema } from "../schemas/SearchIntelx";

type FormValues = z.infer<typeof SearchIntelxSchema>;

export default function SearchIntelx() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(SearchIntelxSchema),
    defaultValues: { query: "", sourceType: "all" },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setIsSubmitting(true);
    try {
      // Placeholder: aquí puedes integrar tu llamada real al backend
      // const res = await fetch(`/api/search?query=${encodeURIComponent(data.query)}&sourceType=${data.sourceType}`)
      // const json = await res.json()
      // console.log(json)
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="mx-auto  w-full">
      <Card>
        <CardContent>
          <Form {...form}>
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-3 items-stretch">
                <div className="flex-1">
                  <FormField
                    control={form.control}
                    name="query"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide">
                          Query
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter a domain, URL, Email, IP, CIDR, Bitcoin address, and more..."
                            {...field}
                          />
                        </FormControl>
                        {/* Errores: */}
                        {form.formState.errors.query && (
                          <p className="text-xs text-red-500 mt-1">
                            {form.formState.errors.query.message}
                          </p>
                        )}
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-full md:w-56">
                  <FormField
                    control={form.control}
                    name="sourceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide">
                          Query Type
                        </FormLabel>
                        <SelectDropdown
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          placeholder="All"
                          items={[
                            { label: "All", value: "all" },
                            { label: "Darknet", value: "darknet" },
                            { label: "Darknet Tor", value: "darknet_tor" },
                            { label: "Darknet I2P", value: "darknet_i2p" },
                            {
                              label: "Private Data Leaks",
                              value: "private_leaks",
                            },
                            {
                              label: "Public Data Leaks",
                              value: "public_leaks",
                            },
                            {
                              label: "WikiLeaks / Snowden",
                              value: "wikileaks",
                            },
                            { label: "Leaks HOT", value: "leaks_hot" },
                            { label: "WHOIS", value: "whois" },
                            { label: "Pastes", value: "pastes" },
                            { label: "Dumpster", value: "dumpster" },
                          ]}
                          className="w-full"
                        />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="flex w-full justify-end">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="gap-2 w-full"
                >
                  <Search className="h-5 w-5" />
                  {isSubmitting ? "Searching..." : "Search"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
