export interface Department {
  id: string
  name: string
  head: string
  studentsCount: number
  description?: string
}

export interface Student {
  id: string
  name: string
  email: string
  department: string
  grade: string
  phone: string
  dob: string
}

export interface Teacher {
  id: string
  name: string
  email: string
  department: string
  subjects: string[]
  experience: number
  phone: string
}

export const mockDepartments: Department[] = [
  { id: "1", name: "Computer Science", head: "Asst prof.Manoj", studentsCount: 450 },
  { id: "2", name: "Mathematics", head: "Prof. Sharan", studentsCount: 380 },
  { id: "3", name: "Physics", head: "Dr. Karthik", studentsCount: 320 },
  { id: "4", name: "Chemistry", head: "Prof. Amal", studentsCount: 290 },
  { id: "5", name: "Biology", head: "Dr. Ramesh", studentsCount: 310 },
  { id: "6", name: "English Literature", head: "Prof. Sidharth", studentsCount: 280 },
  { id: "7", name: "History", head: "Dr. Bilgates", studentsCount: 240 },
  { id: "8", name: "Economics", head: "Prof. Lalu", studentsCount: 195 },
]

export const mockStudents: Student[] = [
  {
    id: "1",
    name: "Arjun AG",
    email: "arjun1234@gmail.com",
    department: "Computer Science",
    grade: "A",
    phone: "9847332912",
    dob: "2005-03-15",
  },
  {
    id: "2",
    name: "Abhishek",
    email: "abhishek5656@gmail.com",
    department: "Mathematics",
    grade: "A+",
    phone: "9635402134",
    dob: "2004-07-22",
  },
  {
    id: "3",
    name: "Anand Kumar",
    email: "Anand8888@gmail.com",
    department: "Physics",
    grade: "B+",
    phone: "7659087345",
    dob: "2005-11-08",
  },
  {
    id: "4",
    name: "Amarnath k",
    email: "amar2004@gmail.com",
    department: "Chemistry",
    grade: "A",
    phone: "9656472934",
    dob: "2004-12-19",
  },
  {
    id: "5",
    name: "Gopika V",
    email: "gopika0007@gmail.com",
    department: "Biology",
    grade: "A+",
    phone: "9854620145",
    dob: "2005-01-30",
  },
  {
    id: "6",
    name: "Roy Mathew",
    email: "roymathew4@gmail.com",
    department: "Computer Science",
    grade: "B",
    phone: "9864567383",
    dob: "2004-09-14",
  },
  {
    id: "7",
    name: "Pranav",
    email: "pranav88@gmail.com",
    department: "English Literature",
    grade: "A",
    phone: "8736459032",
    dob: "2005-06-25",
  },
  {
    id: "8",
    name: "Micheal",
    email: "micheal@gmail.com",
    department: "History",
    grade: "B+",
    phone: "7745903215",
    dob: "2004-04-11",
  },
]

export const mockTeachers: Teacher[] = [
  {
    id: "1",
    name: "Dr. Veena",
    email: "veena@gmail.com",
    department: "Computer Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    experience: 15,
    phone: "9876459032",
  },
  {
    id: "2",
    name: "Prof.Manoj sharma",
    email: "manoj009@gmail.com",
    department: "Mathematics",
    subjects: ["Calculus", "Linear Algebra", "Statistics"],
    experience: 12,
    phone: "9875608432",
  },
  {
    id: "3",
    name: "Dr. Binoy George",
    email: "binoy778@gmail.com",
    department: "Physics",
    subjects: ["Quantum Physics", "Mechanics", "Thermodynamics"],
    experience: 10,
    phone: "7759320987",
  },
  {
    id: "4",
    name: "Prof. Akash",
    email: "akash@gmail.com",
    department: "Chemistry",
    subjects: ["Organic Chemistry", "Inorganic Chemistry", "Biochemistry"],
    experience: 14,
    phone: "9746530987",
  },
  {
    id: "5",
    name: "Dr. Nevin George",
    email: "nevin9987@gmail.com",
    department: "Biology",
    subjects: ["Molecular Biology", "Genetics", "Ecology"],
    experience: 11,
    phone: "9064893267",
  },
  {
    id: "6",
    name: "Prof. Mithun",
    email: "mithun@gmail.com",
    department: "English Literature",
    subjects: ["Modern Literature", "Shakespeare", "Creative Writing"],
    experience: 13,
    phone: "9873833390",
  },
  {
    id: "7",
    name: "Dr. Jijeesh",
    email: "jijeesh@gmail.com",
    department: "History",
    subjects: ["World History", "American History", "European History"],
    experience: 9,
    phone: "9874092134",
  },
  {
    id: "8",
    name: "Prof. Karthi k",
    email: "karthik32@gmail.com",
    department: "Economics",
    subjects: ["Microeconomics", "Macroeconomics", "Business Economics"],
    experience: 8,
    phone: "9875083234",
  },
  {
    id: "9",
    name: "Dr. Rajesh M",
    email: "rajesh876@gmail.com",
    department: "Computer Science",
    subjects: ["Machine Learning", "AI", "Database Systems"],
    experience: 7,
    phone: "8760348213",
  },
  {
    id: "10",
    name: "Prof. Ranjith",
    email: "ranjith878@gmail.com",
    department: "Mathematics",
    subjects: ["Geometry", "Trigonometry", "Number Theory"],
    experience: 10,
    phone: "9876094321",
  },
]
