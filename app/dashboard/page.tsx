"use client"
import type React from "react"


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboardlayout"
import { Users, UserCog, Building2, BookOpen, TrendingUp, TrendingDown } from "lucide-react"
import ProtectedRoute from "@/components/ProtectedRoute"
import { logout } from "@/lib/auth"

const stats = [
  {
    title: "Total Students",
    value: "2,345",
    change: "+12%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Total Teachers",
    value: "156",
    change: "+3%",
    trend: "up",
    icon: UserCog,
  },
  {
    title: "Total Departments",
    value: "12",
    change: "+1",
    trend: "up",
    icon: Building2,
  },
  {
    title: "Active Classes",
    value: "48",
    change: "-2",
    trend: "down",
    icon: BookOpen,
  },
]

const recentActivity = [
  {
    id: 1,
    student: "Arjun AG",
    action: "Enrolled",
    department: "Computer Science",
    date: "2 hours ago",
    status: "success",
  },
  {
    id: 2,
    student: "Abhishek",
    action: "Enrolled",
    department: "Mathematics",
    date: "4 hours ago",
    status: "info",
  },
  {
    id: 3,
    student: "Anand Kumar",
    action: "Attendance Marked",
    department: "Physics",
    date: "5 hours ago",
    status: "success",
  },
  {
    id: 4,
    student: "Amarnath K",
    action: "Assignment Submitted",
    department: "Chemistry",
    date: "1 day ago",
    status: "info",
  },
  {
    id: 5,
    student: "Gopika V",
    action: "Course Completed",
    department: "Biology",
    date: "1 day ago",
    status: "success",
  },
]
export default function DashboardPage() {


 
  return (
    <ProtectedRoute>
      <div className="p-6">
        <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 mt-1">
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-xs ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {stat.change}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest student activities and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">{activity.student}</TableCell>
                    <TableCell>{activity.action}</TableCell>
                    <TableCell>{activity.department}</TableCell>
                    <TableCell className="text-muted-foreground">{activity.date}</TableCell>
                    <TableCell>
                      <Badge variant={activity.status === "success" ? "default" : "secondary"}>{activity.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
      </div>
    </ProtectedRoute>
  )
}
