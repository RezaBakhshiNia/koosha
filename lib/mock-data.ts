export interface Lesson {
  id: string
  title: string
  duration: number
  videoUrl: string
  transcript: string
  resources: string[]
  completed: boolean
}

export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  instructorImage: string
  difficulty: 'easy' | 'intermediate' | 'advanced'
  category: string
  rating: number
  reviews: number
  image: string
  price: number
  duration: number
  lessonsCount: number
  enrolledCount: number
  lessons: Lesson[]
  enrolled: boolean
  progress: number
  startDate?: string
  completedAt?: string
}

export interface UserProgress {
  userId: string
  courseId: string
  lessonsCompleted: number
  totalLessons: number
  hoursSpent: number
  completionDate?: string
}

export const MOCK_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'مقدمه به برنامه‌نویسی با Python',
    description: 'یاد بگیرید چگونه برنامه‌های قدرتمند با Python بسازید. این دوره برای مبتدیان طراحی شده است و تمام مبادی را پوشش می‌دهد.',
    instructor: 'علی محمدی',
    instructorImage: '/instructors/ali.jpg',
    difficulty: 'easy',
    category: 'برنامه‌نویسی',
    rating: 4.8,
    reviews: 342,
    image: '/courses/python.jpg',
    price: 299000,
    duration: 40,
    lessonsCount: 12,
    enrolledCount: 5420,
    enrolled: true,
    progress: 65,
    startDate: '۱۴۰۳/۰۸/۱۵',
    lessons: [
      {
        id: 'lesson-1-1',
        title: 'آشنایی با Python',
        duration: 45,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'در این درس به بررسی مبادی Python خواهیم پرداخت. شامل نصب، محیط توسعه و اولین برنامه.',
        resources: ['python-basics.pdf', 'setup-guide.md'],
        completed: true,
      },
      {
        id: 'lesson-1-2',
        title: 'متغیرها و انواع داده',
        duration: 52,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'درس دوم به متغیرها و انواع داده‌های مختلف در Python می‌پردازد.',
        resources: ['variables.pdf', 'data-types.py'],
        completed: true,
      },
      {
        id: 'lesson-1-3',
        title: 'شرط‌ها و حلقه‌ها',
        duration: 58,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'در این درس شرط‌های if/else و حلقه‌های for/while را یاد می‌گیریم.',
        resources: ['conditionals.pdf', 'loops.py'],
        completed: true,
      },
      {
        id: 'lesson-1-4',
        title: 'توابع و ماژول‌ها',
        duration: 65,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'یادگیری نحوه‌ی نوشتن توابع و استفاده از ماژول‌ها در Python.',
        resources: ['functions.pdf', 'modules-guide.md'],
        completed: false,
      },
    ],
  },
  {
    id: 'course-2',
    title: 'طراحی تجربه کاربری (UX/UI)',
    description: 'یاد بگیرید چگونه رابط‌های کاربری زیبا و کاربرپذیر طراحی کنید. دوره‌ای جامع برای طراحان و توسعه‌دهندگان.',
    instructor: 'فاطمه احمدی',
    instructorImage: '/instructors/fatema.jpg',
    difficulty: 'intermediate',
    category: 'طراحی',
    rating: 4.9,
    reviews: 215,
    image: '/courses/ux-design.jpg',
    price: 349000,
    duration: 35,
    lessonsCount: 10,
    enrolledCount: 3120,
    enrolled: true,
    progress: 40,
    startDate: '۱۴۰۳/۰۹/۰۱',
    lessons: [
      {
        id: 'lesson-2-1',
        title: 'اصول طراحی',
        duration: 50,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'بررسی اصول بنیادی طراحی و روانشناسی رنگ.',
        resources: ['design-principles.pdf', 'color-theory.pdf'],
        completed: true,
      },
      {
        id: 'lesson-2-2',
        title: 'Wireframing',
        duration: 55,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'یادگیری نحوه‌ی ایجاد wireframe برای رابط‌های مختلف.',
        resources: ['wireframing-guide.pdf'],
        completed: false,
      },
    ],
  },
  {
    id: 'course-3',
    title: 'مدیریت پروژه و Agile',
    description: 'متدولوژی Agile و نحوه‌ی مدیریت موثر پروژه‌ها را یاد بگیرید.',
    instructor: 'محمد رضایی',
    instructorImage: '/instructors/mohammad.jpg',
    difficulty: 'intermediate',
    category: 'مدیریت',
    rating: 4.7,
    reviews: 189,
    image: '/courses/agile.jpg',
    price: 279000,
    duration: 30,
    lessonsCount: 8,
    enrolledCount: 2840,
    enrolled: false,
    progress: 0,
    lessons: [
      {
        id: 'lesson-3-1',
        title: 'معرفی Agile',
        duration: 40,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'آشنایی با متدولوژی Agile و سود‌مندی آن.',
        resources: ['agile-intro.pdf'],
        completed: false,
      },
    ],
  },
  {
    id: 'course-4',
    title: 'بازاریابی دیجیتال',
    description: 'تکنیک‌های نوین بازاریابی دیجیتال و تحلیل داده‌ها را یاد بگیرید.',
    instructor: 'سارا شریفی',
    instructorImage: '/instructors/sara.jpg',
    difficulty: 'intermediate',
    category: 'بازاریابی',
    rating: 4.6,
    reviews: 267,
    image: '/courses/digital-marketing.jpg',
    price: 319000,
    duration: 38,
    lessonsCount: 11,
    enrolledCount: 4120,
    enrolled: true,
    progress: 25,
    startDate: '۱۴۰۳/۰۹/۱۰',
    lessons: [
      {
        id: 'lesson-4-1',
        title: 'مبادی بازاریابی دیجیتال',
        duration: 48,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'مقدمه‌ای بر جهان بازاریابی دیجیتال.',
        resources: ['digital-marketing-basics.pdf'],
        completed: true,
      },
    ],
  },
  {
    id: 'course-5',
    title: 'تحلیل داده‌ها و Data Science',
    description: 'یاد بگیرید چگونه داده‌ها را تحلیل کنید و بینش‌های معنی‌دار استخراج کنید.',
    instructor: 'حسین کریمی',
    instructorImage: '/instructors/hossein.jpg',
    difficulty: 'advanced',
    category: 'علم داده',
    rating: 4.9,
    reviews: 456,
    image: '/courses/data-science.jpg',
    price: 449000,
    duration: 50,
    lessonsCount: 15,
    enrolledCount: 6230,
    enrolled: false,
    progress: 0,
    lessons: [
      {
        id: 'lesson-5-1',
        title: 'مقدمه‌ای بر Data Science',
        duration: 55,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        transcript: 'آشنایی با علم داده و کاربردهای آن.',
        resources: ['data-science-intro.pdf'],
        completed: false,
      },
    ],
  },
];

export const MOCK_USER_PROGRESS: UserProgress[] = [
  {
    userId: 'user-1',
    courseId: 'course-1',
    lessonsCompleted: 3,
    totalLessons: 12,
    hoursSpent: 5.5,
    completionDate: undefined,
  },
  {
    userId: 'user-1',
    courseId: 'course-2',
    lessonsCompleted: 1,
    totalLessons: 10,
    hoursSpent: 1.2,
    completionDate: undefined,
  },
  {
    userId: 'user-1',
    courseId: 'course-4',
    lessonsCompleted: 1,
    totalLessons: 11,
    hoursSpent: 0.8,
    completionDate: undefined,
  },
];

export function getCourseById(courseId: string): Course | undefined {
  return MOCK_COURSES.find((course) => course.id === courseId);
}

export function getEnrolledCourses(userId: string): Course[] {
  return MOCK_COURSES.filter((course) => course.enrolled);
}

export function getAllCourses(): Course[] {
  return MOCK_COURSES;
}

export function getUserProgress(userId: string): UserProgress[] {
  return MOCK_USER_PROGRESS.filter((progress) => progress.userId === userId);
}

export function getCoursesWithProgress(userId: string): (Course & { progress: number })[] {
  const enrolled = getEnrolledCourses(userId);
  return enrolled.map((course) => ({
    ...course,
    progress: course.progress,
  }));
}

// ========== TEACHER DATA ==========
export interface Class {
  id: string;
  name: string;
  code: string;
  grade: string;
  subject: string;
  description: string;
  teacherId: string;
  enrolledStudents: number;
  capacity: number;
  schedule: string;
  createdAt: string;
  averageScore: number;
}

export interface Assignment {
  id: string;
  classId: string;
  title: string;
  description: string;
  totalPoints: number;
  dueDate: string;
  createdAt: string;
  submissions: number;
  submitted: number;
}

export interface ClassStudent {
  id: string;
  userId: string;
  classId: string;
  firstName: string;
  lastName: string;
  email: string;
  enrollmentDate: string;
  averageScore: number;
  status: 'active' | 'inactive';
}

export interface StudentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  score?: number;
  feedback?: string;
  status: 'submitted' | 'pending' | 'graded';
}

export const MOCK_CLASSES: Class[] = [
  {
    id: 'class-1',
    name: 'ریاضی پایه نهم',
    code: 'MATH-9-A',
    grade: 'نهم',
    subject: 'ریاضی',
    description: 'دروس جبر و هندسه برای پایه نهم',
    teacherId: 'teacher-1',
    enrolledStudents: 32,
    capacity: 35,
    schedule: 'شنبه، دوشنبه، چهارشنبه 8:00 صبح',
    createdAt: '2024-09-01',
    averageScore: 78.5,
  },
  {
    id: 'class-2',
    name: 'علوم پایه دهم',
    code: 'SCI-10-A',
    grade: 'دهم',
    subject: 'علوم',
    description: 'فیزیک و شیمی برای پایه دهم',
    teacherId: 'teacher-1',
    enrolledStudents: 28,
    capacity: 30,
    schedule: 'یکشنبه، سه‌شنبه، پنج‌شنبه 10:00 صبح',
    createdAt: '2024-09-02',
    averageScore: 75.2,
  },
  {
    id: 'class-3',
    name: 'فارسی پایه نهم',
    code: 'PER-9-B',
    grade: 'نهم',
    subject: 'فارسی',
    description: 'ادبیات و دستور زبان فارسی',
    teacherId: 'teacher-1',
    enrolledStudents: 30,
    capacity: 32,
    schedule: 'شنبه، دوشنبه، سه‌شنبه 1:00 بعد‌ازظهر',
    createdAt: '2024-09-03',
    averageScore: 82.0,
  },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: 'assign-1',
    classId: 'class-1',
    title: 'حل مسائل فصل ۳',
    description: 'حل تمام مسائل فصل سوم از کتاب درسی',
    totalPoints: 20,
    dueDate: '2024-10-15',
    createdAt: '2024-10-05',
    submissions: 28,
    submitted: 25,
  },
  {
    id: 'assign-2',
    classId: 'class-1',
    title: 'آزمون فصل ۲',
    description: 'آزمون مختصر برای ارزیابی درک مطالب',
    totalPoints: 15,
    dueDate: '2024-10-20',
    createdAt: '2024-10-10',
    submissions: 32,
    submitted: 30,
  },
  {
    id: 'assign-3',
    classId: 'class-2',
    title: 'پروژه آزمایشی شیمی',
    description: 'انجام آزمایش و نوشتن گزارش',
    totalPoints: 25,
    dueDate: '2024-10-25',
    createdAt: '2024-10-08',
    submissions: 15,
    submitted: 10,
  },
];

export const MOCK_CLASS_STUDENTS: ClassStudent[] = [
  {
    id: 'student-1',
    userId: 'user-101',
    classId: 'class-1',
    firstName: 'علی',
    lastName: 'محمدی',
    email: 'ali.mohammadi@school.edu',
    enrollmentDate: '2024-09-01',
    averageScore: 85.5,
    status: 'active',
  },
  {
    id: 'student-2',
    userId: 'user-102',
    classId: 'class-1',
    firstName: 'فاطمه',
    lastName: 'حسینی',
    email: 'fateme.hosseini@school.edu',
    enrollmentDate: '2024-09-01',
    averageScore: 92.0,
    status: 'active',
  },
  {
    id: 'student-3',
    userId: 'user-103',
    classId: 'class-1',
    firstName: 'محمد',
    lastName: 'رضایی',
    email: 'mohammad.rezaei@school.edu',
    enrollmentDate: '2024-09-01',
    averageScore: 78.5,
    status: 'active',
  },
  {
    id: 'student-4',
    userId: 'user-104',
    classId: 'class-1',
    firstName: 'زهرا',
    lastName: 'شریفی',
    email: 'zahra.sharifi@school.edu',
    enrollmentDate: '2024-09-01',
    averageScore: 88.0,
    status: 'active',
  },
  {
    id: 'student-5',
    userId: 'user-105',
    classId: 'class-2',
    firstName: 'سارا',
    lastName: 'احمدی',
    email: 'sara.ahmadi@school.edu',
    enrollmentDate: '2024-09-02',
    averageScore: 81.5,
    status: 'active',
  },
];

export const MOCK_SUBMISSIONS: StudentSubmission[] = [
  {
    id: 'sub-1',
    assignmentId: 'assign-1',
    studentId: 'student-1',
    studentName: 'علی محمدی',
    submittedAt: '2024-10-13',
    score: 18,
    feedback: 'پاسخ‌های خوبی. کمی بیشتر توجه به جزئیات کنید.',
    status: 'graded',
  },
  {
    id: 'sub-2',
    assignmentId: 'assign-1',
    studentId: 'student-2',
    studentName: 'فاطمه حسینی',
    submittedAt: '2024-10-12',
    score: 20,
    feedback: 'عالی! پاسخ‌های کامل و درست.',
    status: 'graded',
  },
  {
    id: 'sub-3',
    assignmentId: 'assign-1',
    studentId: 'student-3',
    studentName: 'محمد رضایی',
    submittedAt: '2024-10-14',
    status: 'submitted',
  },
  {
    id: 'sub-4',
    assignmentId: 'assign-2',
    studentId: 'student-1',
    studentName: 'علی محمدی',
    submittedAt: '2024-10-19',
    status: 'submitted',
  },
];

export function getTeacherClasses(teacherId: string): Class[] {
  return MOCK_CLASSES.filter((c) => c.teacherId === teacherId);
}

export function getClassById(classId: string): Class | undefined {
  return MOCK_CLASSES.find((c) => c.id === classId);
}

export function getClassAssignments(classId: string): Assignment[] {
  return MOCK_ASSIGNMENTS.filter((a) => a.classId === classId);
}

export function getClassStudents(classId: string): ClassStudent[] {
  return MOCK_CLASS_STUDENTS.filter((s) => s.classId === classId);
}

export function getAssignmentSubmissions(assignmentId: string): StudentSubmission[] {
  return MOCK_SUBMISSIONS.filter((s) => s.assignmentId === assignmentId);
}
