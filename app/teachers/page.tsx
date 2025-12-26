"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboardlayout"
import { mockTeachers, mockDepartments, type Teacher } from "@/lib/mock-data"
import { Plus, Pencil, Trash2, Search, UserCog, Filter, X } from "lucide-react"

const availableSubjects = [
  "Data Structures",
  "Algorithms",
  "Programming",
  "Calculus",
  "Linear Algebra",
  "Statistics",
  "Quantum Physics",
  "Mechanics",
  "Thermodynamics",
  "Organic Chemistry",
  "Inorganic Chemistry",
  "Biochemistry",
  "Molecular Biology",
  "Genetics",
  "Ecology",
  "Modern Literature",
  "Shakespeare",
  "Creative Writing",
  "World History",
  "American History",
  "European History",
  "Microeconomics",
  "Macroeconomics",
  "Business Economics",
  "Machine Learning",
  "AI",
  "Database Systems",
  "Geometry",
  "Trigonometry",
  "Number Theory",
]

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers)
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>(mockTeachers)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    subjects: [] as string[],
    experience: "",
    phone: "",
  })


  const handleSearch = (query: string) => {
    setSearchQuery(query)
    applyFilters(query, departmentFilter)
  }

  const handleDepartmentFilter = (department: string) => {
    setDepartmentFilter(department)
    applyFilters(searchQuery, department)
  }

  const applyFilters = (query: string, department: string) => {
    let filtered = teachers

    if (query) {
      filtered = filtered.filter(
        (teacher) =>
          teacher.name.toLowerCase().includes(query.toLowerCase()) ||
          teacher.email.toLowerCase().includes(query.toLowerCase()),
      )
    }

    if (department !== "all") {
      filtered = filtered.filter((teacher) => teacher.department === department)
    }

    setFilteredTeachers(filtered)
  }

  const handleAddSubject = (subject: string) => {
    if (!formData.subjects.includes(subject)) {
      setFormData({ ...formData, subjects: [...formData.subjects, subject] })
    }
  }

  const handleRemoveSubject = (subject: string) => {
    setFormData({ ...formData, subjects: formData.subjects.filter((s) => s !== subject) })
  }

  const handleCreate = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.department ||
      formData.subjects.length === 0 ||
      !formData.experience ||
      !formData.phone
    ) {
    
      return
    }

    const newTeacher: Teacher = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      department: formData.department,
      subjects: formData.subjects,
      experience: Number.parseInt(formData.experience),
      phone: formData.phone,
    }

    const updatedTeachers = [...teachers, newTeacher]
    setTeachers(updatedTeachers)
    setFilteredTeachers(updatedTeachers)
    setIsCreateOpen(false)
    setFormData({ name: "", email: "", department: "", subjects: [], experience: "", phone: "" })
    
  }

  const handleEdit = () => {
    if (
      !selectedTeacher ||
      !formData.name ||
      !formData.email ||
      !formData.department ||
      formData.subjects.length === 0 ||
      !formData.experience ||
      !formData.phone
    ) {
     
      return
    }

    const updatedTeachers = teachers.map((teacher) =>
      teacher.id === selectedTeacher.id
        ? {
            ...teacher,
            name: formData.name,
            email: formData.email,
            department: formData.department,
            subjects: formData.subjects,
            experience: Number.parseInt(formData.experience),
            phone: formData.phone,
          }
        : teacher,
    )
    setTeachers(updatedTeachers)
    applyFilters(searchQuery, departmentFilter)
    setIsEditOpen(false)
    setSelectedTeacher(null)
    setFormData({ name: "", email: "", department: "", subjects: [], experience: "", phone: "" })
    
  }

  const handleDelete = () => {
    if (!selectedTeacher) return

    const updatedTeachers = teachers.filter((teacher) => teacher.id !== selectedTeacher.id)
    setTeachers(updatedTeachers)
    applyFilters(searchQuery, departmentFilter)
    setIsDeleteOpen(false)
    setSelectedTeacher(null)
   
  }

  const openEditDialog = (teacher: Teacher) => {
    setSelectedTeacher(teacher)
    setFormData({
      name: teacher.name,
      email: teacher.email,
      department: teacher.department,
      subjects: teacher.subjects,
      experience: teacher.experience.toString(),
      phone: teacher.phone,
    })
    setIsEditOpen(true)
  }

  const openDeleteDialog = (teacher: Teacher) => {
    setSelectedTeacher(teacher)
    setIsDeleteOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Teachers</h1>
            <p className="text-muted-foreground mt-1">Manage teaching staff and their information</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Teacher
          </Button>
        </div>

        {/* Filters */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search teachers by name or email..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
              <Select value={departmentFilter} onValueChange={handleDepartmentFilter}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {mockDepartments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.name}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Teachers Table */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>All Teachers</CardTitle>
            <CardDescription>
              Showing {filteredTeachers.length} of {teachers.length} teachers
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredTeachers.length === 0 ? (
              <div className="text-center py-12">
                <UserCog className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No teachers found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {teachers.length === 0
                    ? "Get started by adding a new teacher"
                    : "Try adjusting your search or filters"}
                </p>
                {teachers.length === 0 && (
                  <Button onClick={() => setIsCreateOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Teacher
                  </Button>
                )}
              </div>
            ) : (
              <div className="rounded-md border border-border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Subjects</TableHead>
                      <TableHead>Experience</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTeachers.map((teacher) => (
                      <TableRow key={teacher.id}>
                        <TableCell className="font-medium">{teacher.name}</TableCell>
                        <TableCell>{teacher.email}</TableCell>
                        <TableCell>{teacher.department}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1 max-w-200px">
                            {teacher.subjects.slice(0, 2).map((subject) => (
                              <Badge key={subject} variant="secondary" className="text-xs">
                                {subject}
                              </Badge>
                            ))}
                            {teacher.subjects.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{teacher.subjects.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{teacher.experience} years</TableCell>
                        <TableCell>{teacher.phone}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={() => openEditDialog(teacher)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openDeleteDialog(teacher)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Teacher Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Teacher</DialogTitle>
            <DialogDescription>Add a new teacher to the school system</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="create-name">Full Name</Label>
                <Input
                  id="create-name"
                  placeholder="Dr. John Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="create-email">Email</Label>
                <Input
                  id="create-email"
                  type="email"
                  placeholder="john.smith@school.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="create-department">Department</Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) => setFormData({ ...formData, department: value })}
                >
                  <SelectTrigger id="create-department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDepartments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.name}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="create-experience">Years of Experience</Label>
                <Input
                  id="create-experience"
                  type="number"
                  min="0"
                  placeholder="10"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-subjects">Subjects (Select multiple)</Label>
              <Select onValueChange={handleAddSubject}>
                <SelectTrigger id="create-subjects">
                  <SelectValue placeholder="Select subjects to teach" />
                </SelectTrigger>
                <SelectContent>
                  {availableSubjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formData.subjects.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2 p-3 bg-secondary/30 rounded-md">
                  {formData.subjects.map((subject) => (
                    <Badge key={subject} variant="secondary" className="gap-1">
                      {subject}
                      <button
                        type="button"
                        onClick={() => handleRemoveSubject(subject)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-phone">Phone</Label>
              <Input
                id="create-phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Add Teacher</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Teacher Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Teacher</DialogTitle>
            <DialogDescription>Update teacher information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Full Name</Label>
                <Input
                  id="edit-name"
                  placeholder="Dr. John Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  placeholder="john.smith@school.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-department">Department</Label>
                <Select
                  value={formData.department}
                  onValueChange={(value) => setFormData({ ...formData, department: value })}
                >
                  <SelectTrigger id="edit-department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDepartments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.name}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-experience">Years of Experience</Label>
                <Input
                  id="edit-experience"
                  type="number"
                  min="0"
                  placeholder="10"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-subjects">Subjects (Select multiple)</Label>
              <Select onValueChange={handleAddSubject}>
                <SelectTrigger id="edit-subjects">
                  <SelectValue placeholder="Select subjects to teach" />
                </SelectTrigger>
                <SelectContent>
                  {availableSubjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formData.subjects.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2 p-3 bg-secondary/30 rounded-md">
                  {formData.subjects.map((subject) => (
                    <Badge key={subject} variant="secondary" className="gap-1">
                      {subject}
                      <button
                        type="button"
                        onClick={() => handleRemoveSubject(subject)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">Phone</Label>
              <Input
                id="edit-phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the teacher record for
              {selectedTeacher && ` "${selectedTeacher.name}"`}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  )
}
