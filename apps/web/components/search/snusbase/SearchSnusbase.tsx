"use client";
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import { Search,  } from 'lucide-react'
import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'
import { Card, CardContent } from '@workspace/ui/components/card'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@workspace/ui/components/form'
import { SelectDropdown } from '@/components/ui/select-dropdown'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@workspace/ui/components/select'
import { SearchSnusbaseSchema } from '../schemas/SearchSnusbaseSchema';


type FormValues = z.infer<typeof SearchSnusbaseSchema>

export default function SearchSnusbase() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const form = useForm<FormValues>({
    resolver: zodResolver(SearchSnusbaseSchema),
    defaultValues: { query: '', type: 'email', wildcard: 'false' },
  })

  const onSubmit = form.handleSubmit(async (data) => {
    setIsSubmitting(true)
    const params = new URLSearchParams({ q: data.query, type: data.type, wildcard: data.wildcard })
    try {
      // const res = await fetch(`/api/snusbase/search?${params.toString()}`)
      // const json = await res.json()
      // console.log(json)
    } finally {
      setIsSubmitting(false)
    }
  })

  return (
    <div className='mx-auto w-full'>
      <Card className='overflow-hidden'>
       
        <CardContent className='pt-4'>
          <Form {...form}>
            <form onSubmit={onSubmit} className='flex flex-col gap-4'>
              <div className='flex flex-col md:flex-row gap-3 items-stretch w-full'>
                <div className='w-full'>
                  <FormField
                    control={form.control}
                    name='query'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className='text-xs uppercase tracking-wide'>Query</FormLabel>
                        <FormControl>
                          <Input placeholder='Email, username, password hash, domain...' {...field} />
                        </FormControl>
                        {form.formState.errors.query && (
                          <p className='text-xs text-red-500 mt-1'>{form.formState.errors.query.message}</p>
                        )}
                      </FormItem>
                    )}
                  />
                </div>
                <div className='md:w-max'>
                  <FormField
                    control={form.control}
                    name='type'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className='text-xs uppercase tracking-wide'>Type</FormLabel>
                        <SelectDropdown
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          items={[
                            { label: 'Email', value: 'email' },
                            { label: 'Username', value: 'username' },
                            { label: 'Password', value: 'password' },
                            { label: 'Name', value: 'name' },
                            { label: 'Domain', value: 'domain' },
                          ]}
                          className='w-full'
                        />
                      </FormItem>
                    )}
                  />
                </div>
                <div className='md:w-max'>
                  <FormField
                    control={form.control}
                    name='wildcard'
                    render={({ field }) => (
                      <FormItem >
                        <FormLabel className='text-xs uppercase tracking-wide'>Wildcard</FormLabel>
                        <Select  value={field.value} onValueChange={field.onChange}>
                          <FormControl className='max-md:w-full'>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value='false'>False</SelectItem>
                            <SelectItem value='true'>True</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className='flex w-full'>
                <Button type='submit' size='lg' disabled={isSubmitting} className='gap-2 w-full '>
                  <Search className='h-5 w-5' />
                  {isSubmitting ? 'Searching...' : 'Search'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
