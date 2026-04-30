"use client";

import { FARSI_CONTENT } from "@/lib/constants/farsi-content";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
// import { useAuth } from "@/context/auth-context";
import { getTeacherClasses, MOCK_ASSIGNMENTS } from "@/lib/mock-data";
import {
  Users,
  BookOpen,
  ClipboardList,
  TrendingUp,
  Calendar,
  AlertCircle,
} from "lucide-react";

export default function TeacherDashboard() {
  // const { user } = useAuth()
  const classes = getTeacherClasses("teacher-1");
  const totalAssignments = MOCK_ASSIGNMENTS.length;
  const pendingGrading = MOCK_ASSIGNMENTS.reduce(
    (sum, a) => sum + (a.submissions - a.submitted),
    0,
  );
  const totalStudents = classes.reduce((sum, c) => sum + c.enrolledStudents, 0);
  const averageClassScore = (
    classes.reduce((sum, c) => sum + c.averageScore, 0) / classes.length
  ).toFixed(1);

  const stats = [
    {
      label: FARSI_CONTENT.teacher.dashboard.stats.totalStudents,
      value: totalStudents,
      icon: Users,
      color: "text-blue-500",
    },
    {
      label: FARSI_CONTENT.teacher.dashboard.stats.totalClasses,
      value: classes.length,
      icon: BookOpen,
      color: "text-green-500",
    },
    {
      label: FARSI_CONTENT.teacher.dashboard.stats.assignmentsGiven,
      value: totalAssignments,
      icon: ClipboardList,
      color: "text-purple-500",
    },
    {
      label: FARSI_CONTENT.teacher.dashboard.stats.averageScore,
      value: `${averageClassScore}%`,
      icon: TrendingUp,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          {FARSI_CONTENT.teacher.dashboard.welcome.replace("{name}", "معلم")}
        </h1>
        <p className="text-muted-foreground mt-2">یکشنبه، ۱۲ اسفند ۱۴۰۳</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">
                    {stat.value}
                  </p>
                </div>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Alert for Pending Grading */}
      {pendingGrading > 0 && (
        <Card className="p-4 bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800">
          <div className="flex items-start gap-4">
            <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-amber-900 dark:text-amber-100">
                {pendingGrading} تکلیف در انتظار نمره‌دهی
              </h3>
              <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
                لطفاً تکالیف ارسال‌شده را بررسی کنید و نمره‌دهی کنید
              </p>
              <Link href="/teacher/grading" className="mt-3 inline-block">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-amber-600 text-amber-600">
                  برو به نمره‌دهی
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* My Classes Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">
            {FARSI_CONTENT.teacher.dashboard.myClasses}
          </h2>
          <Link href="/teacher/classes">
            <Button variant="outline" size="sm">
              {FARSI_CONTENT.teacher.dashboard.viewDetails}
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <Card
              key={cls.id}
              className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {cls.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {cls.subject} - {cls.grade}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">دانش‌آموزان</span>
                    <span className="font-semibold">
                      {cls.enrolledStudents}/{cls.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{
                        width: `${(cls.enrolledStudents / cls.capacity) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">میانگین نمرات</span>
                  <span className="font-semibold">{cls.averageScore}%</span>
                </div>

                <div className="flex gap-2 mt-4">
                  <Link href={`/teacher/classes/${cls.id}`} className="flex-1">
                    <Button size="sm" variant="outline" className="w-full">
                      مشاهده
                    </Button>
                  </Link>
                  <Link
                    href={`/teacher/classes/${cls.id}/edit`}
                    className="flex-1">
                    <Button size="sm" className="w-full">
                      ویرایش
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Upcoming Assignments Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">
            {FARSI_CONTENT.teacher.dashboard.upcomingAssignments}
          </h2>
          <Link href="/teacher/assignments">
            <Button variant="outline" size="sm">
              مشاهده همه
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {MOCK_ASSIGNMENTS.slice(0, 5).map((assignment) => {
            const cls = classes.find((c) => c.id === assignment.classId);
            return (
              <Card key={assignment.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {cls?.name} • موعد: {assignment.dueDate}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-primary">
                      {assignment.submitted}/{assignment.submissions}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      تحویل داده شده
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity Section */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          {FARSI_CONTENT.teacher.dashboard.recentActivity}
        </h2>
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 dark:bg-blue-900 rounded-full p-3">
                <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  دانش‌آموز جدید در کلاس ریاضی ثبت‌نام کرد
                </p>
                <p className="text-sm text-muted-foreground mt-1">۲ ساعت پیش</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900 rounded-full p-3">
                <ClipboardList className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  ۱۵ دانش‌آموز تکلیف خود را تحویل دادند
                </p>
                <p className="text-sm text-muted-foreground mt-1">۴ ساعت پیش</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-purple-100 dark:bg-purple-900 rounded-full p-3">
                <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  نمرات کلاس علوم منتشر شد
                </p>
                <p className="text-sm text-muted-foreground mt-1">۱ روز پیش</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
