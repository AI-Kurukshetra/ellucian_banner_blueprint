'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { createCalendarEvent, importCalendarEvents } from '@/lib/actions/calendar'
import { bulkCalendarImportSchema, calendarEventSchema } from '@/lib/validations/calendar'

export function CalendarEventForm({ terms }) {
  const form = useForm({
    resolver: zodResolver(calendarEventSchema),
    defaultValues: {
      termId: terms?.[0]?.id || '',
      title: '',
      eventType: 'academic',
      startsOn: '',
      endsOn: '',
      audience: 'all',
      description: '',
    },
  })

  async function onSubmit(values) {
    const result = await createCalendarEvent(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Unable to create calendar event')
      return
    }

    toast.success('Calendar event created')
    form.reset({
      termId: terms?.[0]?.id || '',
      title: '',
      eventType: 'academic',
      startsOn: '',
      endsOn: '',
      audience: 'all',
      description: '',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Create Calendar Event</h3>

      <div>
        <label htmlFor="termId" className="text-sm font-medium text-slate-700">Term</label>
        <ControlledSearchableSelect
          control={form.control}
          name="termId"
          id="termId"
          options={(terms || []).map((term) => ({
            value: term.id,
            label: term.name,
            keywords: term.name,
          }))}
          placeholder={terms?.length ? 'Select term' : 'No terms found'}
          searchPlaceholder="Search term"
          disabled={!terms?.length}
        />
        <FormError message={form.formState.errors.termId?.message} />
      </div>

      <div>
        <label htmlFor="title" className="text-sm font-medium text-slate-700">Title</label>
        <input
          id="title"
          className="field-input"
          placeholder="Add/Drop Deadline"
          {...form.register('title')}
        />
        <FormError message={form.formState.errors.title?.message} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="eventType" className="text-sm font-medium text-slate-700">Type</label>
          <ControlledSearchableSelect
            control={form.control}
            name="eventType"
            id="eventType"
            options={[
              { value: 'academic', label: 'Academic' },
              { value: 'registration', label: 'Registration' },
              { value: 'financial', label: 'Financial' },
              { value: 'deadline', label: 'Deadline' },
              { value: 'holiday', label: 'Holiday' },
              { value: 'other', label: 'Other' },
            ]}
            searchPlaceholder="Search event type"
          />
          <FormError message={form.formState.errors.eventType?.message} />
        </div>

        <div>
          <label htmlFor="audience" className="text-sm font-medium text-slate-700">Audience</label>
          <ControlledSearchableSelect
            control={form.control}
            name="audience"
            id="audience"
            options={[
              { value: 'all', label: 'All' },
              { value: 'students', label: 'Students' },
              { value: 'faculty', label: 'Faculty' },
              { value: 'staff', label: 'Staff' },
            ]}
            searchPlaceholder="Search audience"
          />
          <FormError message={form.formState.errors.audience?.message} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="startsOn" className="text-sm font-medium text-slate-700">Start date</label>
          <input id="startsOn" type="date" className="field-input" {...form.register('startsOn')} />
          <FormError message={form.formState.errors.startsOn?.message} />
        </div>
        <div>
          <label htmlFor="endsOn" className="text-sm font-medium text-slate-700">End date</label>
          <input id="endsOn" type="date" className="field-input" {...form.register('endsOn')} />
          <FormError message={form.formState.errors.endsOn?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium text-slate-700">Description</label>
        <textarea
          id="description"
          rows={3}
          className="field-textarea"
          placeholder="Optional detail for students and faculty"
          {...form.register('description')}
        />
        <FormError message={form.formState.errors.description?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Creating...' : 'Create Event'}
      </Button>
    </form>
  )
}

export function CalendarImportForm() {
  const form = useForm({
    resolver: zodResolver(bulkCalendarImportSchema),
    defaultValues: {
      eventsJson: '[\n  {\n    "termId": "",\n    "title": "Orientation",\n    "eventType": "academic",\n    "startsOn": "2026-08-20",\n    "endsOn": "2026-08-20",\n    "audience": "students",\n    "description": "New student orientation."\n  }\n]',
    },
  })

  async function onSubmit(values) {
    const result = await importCalendarEvents(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Calendar import failed')
      return
    }

    toast.success(`Imported ${result.imported || 0} events`)
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Bulk Calendar Import</h3>
      <p className="text-xs text-slate-500">Paste an array of event objects. Limit: 50 records.</p>

      <div>
        <textarea
          rows={12}
          className="field-textarea min-h-64 font-mono text-xs"
          {...form.register('eventsJson')}
        />
        <FormError message={form.formState.errors.eventsJson?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Importing...' : 'Import Events'}
      </Button>
    </form>
  )
}
