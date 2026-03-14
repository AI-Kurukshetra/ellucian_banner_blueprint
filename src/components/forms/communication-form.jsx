'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ControlledSearchableSelect } from '@/components/ui/controlled-searchable-select'
import { FormError } from '@/components/ui/form-error'
import { createCommunication } from '@/lib/actions/communications'
import { communicationSchema } from '@/lib/validations/communication'

export function CommunicationForm({ students }) {
  const form = useForm({
    resolver: zodResolver(communicationSchema),
    defaultValues: {
      studentId: students?.[0]?.id || '',
      channel: 'portal',
      subject: '',
      message: '',
    },
  })

  async function onSubmit(values) {
    const result = await createCommunication(values)

    if (result?.error) {
      Object.entries(result.error).forEach(([field, message]) => {
        if (field !== '_global' && message?.[0]) {
          form.setError(field, { message: message[0] })
        }
      })

      toast.error(result.error._global?.[0] || 'Could not send communication')
      return
    }

    toast.success('Communication sent')
    form.reset({
      studentId: students?.[0]?.id || '',
      channel: 'portal',
      subject: '',
      message: '',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="form-panel" noValidate>
      <h3 className="font-semibold text-slate-900">Student Communication</h3>

      <div>
        <label htmlFor="recipient-student" className="text-sm font-medium text-slate-700">
          Student
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="studentId"
          id="recipient-student"
          options={(students || []).map((student) => ({
            value: student.id,
            label: `${student.first_name} ${student.last_name}`.trim(),
            keywords: `${student.first_name} ${student.last_name} ${student.email || ''}`,
          }))}
          placeholder={students?.length ? 'Select student' : 'No students found'}
          searchPlaceholder="Search student name or email"
          disabled={!students?.length}
        />
        <FormError message={form.formState.errors.studentId?.message} />
      </div>

      <div>
        <label htmlFor="channel" className="text-sm font-medium text-slate-700">
          Channel
        </label>
        <ControlledSearchableSelect
          control={form.control}
          name="channel"
          id="channel"
          options={[
            { value: 'portal', label: 'Portal' },
            { value: 'email', label: 'Email' },
            { value: 'sms', label: 'SMS' },
          ]}
          searchPlaceholder="Search communication channel"
        />
        <FormError message={form.formState.errors.channel?.message} />
      </div>

      <div>
        <label htmlFor="subject" className="text-sm font-medium text-slate-700">
          Subject
        </label>
        <input
          id="subject"
          {...form.register('subject')}
          className="field-input"
          placeholder="Attendance follow-up"
        />
        <FormError message={form.formState.errors.subject?.message} />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          {...form.register('message')}
          className="field-textarea"
          placeholder="Please meet me after class to discuss your last two submissions."
        />
        <FormError message={form.formState.errors.message?.message} />
      </div>

      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
