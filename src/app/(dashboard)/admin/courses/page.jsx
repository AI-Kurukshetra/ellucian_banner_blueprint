import { CourseForm } from '@/components/forms/course-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAdminCoursesData, requireAuthenticatedUser } from '@/lib/data'

export default async function AdminCoursesPage() {
  await requireAuthenticatedUser()
  const data = await getAdminCoursesData()

  const departmentLookup = data.departments.reduce((map, department) => {
    map[department.id] = department.name
    return map
  }, {})

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.45fr]">
      <CourseForm departments={data.departments} terms={data.terms} />

      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Course Catalog</CardTitle>
        </CardHeader>
        <CardContent>
          {data.courses.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Department</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.courses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>{course.course_code}</TableCell>
                    <TableCell>{course.title}</TableCell>
                    <TableCell>{course.credits}</TableCell>
                    <TableCell>{departmentLookup[course.department_id] || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500">No courses added yet.</p>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
