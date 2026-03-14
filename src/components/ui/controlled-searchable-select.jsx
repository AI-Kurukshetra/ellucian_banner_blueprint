'use client'

import { Controller } from 'react-hook-form'
import { SearchableSelect } from '@/components/ui/searchable-select'

export function ControlledSearchableSelect({ control, name, ...props }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <SearchableSelect
          {...props}
          value={field.value}
          onChange={(value) => field.onChange(value)}
        />
      )}
    />
  )
}
