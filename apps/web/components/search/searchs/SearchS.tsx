"use client";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { Search, X, Filter, ChevronDown, ChevronUp } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@workspace/ui/components/popover";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@workspace/ui/components/form";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Separator } from "@workspace/ui/components/separator";
import { SearchSSchema } from "../schemas/SearchSSchema";

type FormValues = z.infer<typeof SearchSSchema>;

export default function SearchPageS() {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(SearchSSchema),
    defaultValues: {
      name: "",
      firstSurname: "",
      secondSurname: "",
      phone: "",
      username: "",
      dni: "",
      email: "",
      description: "",
    },
  });

  const watched = form.watch();
  const activeFilters = Object.entries(watched).filter(
    ([_, value]) => value !== ""
  );
  const activeFilterCount = activeFilters.length;

  const onSubmit = form.handleSubmit((data) => {
    // search logic here
  });

  const clearFilters = () => form.reset();

  const removeFilter = (key: keyof FormValues) => {
    form.setValue(key, "");
  };

  return (
    <div>
      <div className="mx-auto">
        <Card>
          <CardContent className="space-y-6">
            {/* Active Filters Display (same visual as SearchC) */}
            {activeFilterCount > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">Active Filters:</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="h-8 text-xs"
                  >
                    Clear all
                  </Button>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto">
                  {activeFilters.map(([key, value]) => (
                    <Badge
                      key={key}
                      variant="secondary"
                      className="gap-1 pr-1 max-w-[12rem] truncate"
                    >
                      <span className="font-medium capitalize">
                        {key.replace(/([A-Z])/g, " $1").trim()}:
                      </span>
                      <span
                        className="max-w-[8rem] truncate ml-1"
                        title={String(value)}
                      >
                        {String(value)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 hover:bg-transparent"
                        onClick={() => removeFilter(key as keyof FormValues)}
                        type="button"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
                <Separator />
              </div>
            )}

            <Form {...form}>
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="flex flex-col md:flex-row items-end gap-3">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full ">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input
                              id="name"
                              placeholder="Enter name..."
                              {...field}
                            />
                          </FormControl>
                          {/* {form.formState.errors?.name?.message && (
                            <FormDescription>
                              <span className="text-red-500">
                                {form.formState.errors.name.message}
                              </span>
                            </FormDescription>
                          )} */}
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
                            <Input
                              id="firstSurname"
                              placeholder="Enter first surname..."
                              {...field}
                            />
                          </FormControl>
                          {/* {form.formState.errors?.firstSurname?.message && (
                            <FormDescription>
                              <span className="text-red-500">
                                {form.formState.errors.firstSurname.message}
                              </span>
                            </FormDescription>
                          )} */}
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex items-center gap-2 ml-auto max-md:w-full">
                    
                    <Button  type="submit" className="gap-2 " size="lg">
                      <Search className="h-5 w-5" />
                      Search
                    </Button>

                    <div className="flex  ">
                      <Popover
                        open={showAdvanced}
                        onOpenChange={setShowAdvanced}
                      >
                        <PopoverTrigger className="" asChild>
                          <Button variant="outline" size="lg" className="gap-2">
                            <Filter className="h-4 w-4" />
                            Filters
                            {activeFilterCount > 0 && (
                              <Badge variant="secondary" className="ml-1">
                                {activeFilterCount}
                              </Badge>
                            )}
                            {showAdvanced ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </Button>
                        </PopoverTrigger>

                        <PopoverContent
                          side="bottom"
                          align="end"
                          className="w-[380px] "
                        >
                          <Form {...form}>
                            <div className="space-y-4">
                              <div className="grid gap-4 md:grid-cols-2">
                                <FormField
                                  control={form.control}
                                  name="secondSurname"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Second Surname</FormLabel>
                                      <FormControl>
                                        <Input
                                          id="secondSurname"
                                          placeholder="Enter second surname..."
                                          {...field}
                                        />
                                      </FormControl>
                                      <FormDescription>
                                        {form.formState.errors?.secondSurname
                                          ?.message && (
                                          <span className="text-red-500">
                                            {
                                              form.formState.errors
                                                .secondSurname.message
                                            }
                                          </span>
                                        )}
                                      </FormDescription>
                                    </FormItem>
                                  )}
                                />

                                <FormField
                                  control={form.control}
                                  name="phone"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Phone</FormLabel>
                                      <FormControl>
                                        <Input
                                          id="phone"
                                          placeholder="Enter phone..."
                                          {...field}
                                        />
                                      </FormControl>
                                      <FormDescription>
                                        {form.formState.errors?.phone
                                          ?.message && (
                                          <span className="text-red-500">
                                            {
                                              form.formState.errors.phone
                                                .message
                                            }
                                          </span>
                                        )}
                                      </FormDescription>
                                    </FormItem>
                                  )}
                                />
                              </div>

                              <div className="grid gap-4 md:grid-cols-2">
                                <FormField
                                  control={form.control}
                                  name="username"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Username</FormLabel>
                                      <FormControl>
                                        <Input
                                          id="username"
                                          placeholder="Enter username..."
                                          {...field}
                                        />
                                      </FormControl>
                                      <FormDescription>
                                        {form.formState.errors?.username
                                          ?.message && (
                                          <span className="text-red-500">
                                            {
                                              form.formState.errors.username
                                                .message
                                            }
                                          </span>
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
                                        <Input
                                          id="dni"
                                          placeholder="Enter DNI..."
                                          {...field}
                                        />
                                      </FormControl>
                                      <FormDescription>
                                        {form.formState.errors?.dni
                                          ?.message && (
                                          <span className="text-red-500">
                                            {form.formState.errors.dni.message}
                                          </span>
                                        )}
                                      </FormDescription>
                                    </FormItem>
                                  )}
                                />
                              </div>

                              <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                      <Input
                                        id="email"
                                        placeholder="Enter email..."
                                        {...field}
                                      />
                                    </FormControl>
                                    <FormDescription>
                                      {form.formState.errors?.email
                                        ?.message && (
                                        <span className="text-red-500">
                                          {form.formState.errors.email.message}
                                        </span>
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
                                      <Textarea
                                        id="description"
                                        placeholder="Enter description..."
                                        rows={3}
                                        {...field}
                                      />
                                    </FormControl>
                                    <FormDescription>
                                      {form.formState.errors?.description
                                        ?.message && (
                                        <span className="text-red-500">
                                          {
                                            form.formState.errors.description
                                              .message
                                          }
                                        </span>
                                      )}
                                    </FormDescription>
                                  </FormItem>
                                )}
                              />

                              <div className="flex items-center justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={clearFilters}
                                  type="button"
                                >
                                  Clear
                                </Button>
                                <Button
                                  variant="default"
                                  size="sm"
                                  type="button"
                                  onClick={onSubmit}
                                >
                                  Apply
                                </Button>
                              </div>
                            </div>
                          </Form>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
