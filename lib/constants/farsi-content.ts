/**
 * Farsi (Persian) Content Strings for Koosha Platform
 * All UI text, labels, placeholders, and messages in Persian
 */

export const FARSI_CONTENT = {
  // Navigation
  nav: {
    home: "صفحه اصلی",
    about: "درباره ما",
    features: "امکانات",
    pricing: "قیمت‌گذاری",
    contact: "تماس با ما",
    login: "ورود",
    signup: "ثبت‌نام",
    teacher: "آموزگار",
    learner: "دانش آموز",
    admin: "مدیر",
  },

  // Common
  common: {
    appName: "کوشا",
    appDescription: "پلتفرم یادگیری آنلاین",
    welcome: "خوش آمدید",
    loading: "در حال بارگیری...",
    error: "خطا",
    success: "موفق",
    submit: "ارسال",
    cancel: "انصراف",
    save: "ذخیره",
    delete: "حذف",
    edit: "ویرایش",
    back: "بازگشت",
    next: "بعدی",
    previous: "قبلی",
    close: "بستن",
    search: "جستجو",
    filter: "فیلتر",
    sort: "مرتب‌سازی",
  },

  // Hero Section
  hero: {
    title: "آموزش بدون مرز، یادگیری بی‌حد",
    subtitle:
      "پلتفرم کوشا به شما کمک می‌کند تا مهارت‌های جدید یاد بگیرید و تجربیات خود را درک شود",
    cta: "شروع کنید",
    learnMore: "بیشتر بدانید",
  },

  // Features
  features: {
    title: "امکانات قدرتمند",

    courses: {
      title: "دوره‌های آنلاین",
      description: "دسترسی به صدها دوره با کیفیت بالا از اساتید مجرب",
    },

    interactive: {
      title: "یادگیری تعاملی",
      description: "شرکت در کلاس‌های زنده و بحث‌های گروهی",
    },

    progress: {
      title: "پیگیری پیشرفت",
      description: "نظارت بر پیشرفت یادگیری و دستاوردهای خود",
    },

    certification: {
      title: "گواهی‌نامه",
      description: "دریافت گواهی‌نامه معتبر پس از اتمام دوره",
    },

    community: {
      title: "انجمن",
      description: "تعامل با یادگیرندگان دیگر و اساتید",
    },

    support: {
      title: "پشتیبانی",
      description: "تیم پشتیبانی مخصوص برای کمک به شما",
    },
  },

  // Pricing
  pricing: {
    title: "طرح‌های قیمت‌گذاری",
    subtitle: "انتخاب طرح مناسب برای نیازهای خود",

    free: {
      name: "رایگان",
      price: "۰",
      description: "برای شروع یادگیری",
      features: [
        "دسترسی به ۱۰ دوره رایگان",
        "انجمن و پشتیبانی",
        "نتایج و پروفایل",
      ],
    },

    pro: {
      name: "حرفه‌ای",
      price: "۹۹۹۰۰",
      period: "ماهیانه",
      description: "برای یادگیرندگان جدی",
      features: [
        "دسترسی نامحدود به دوره‌ها",
        "مشاوره یک به یک",
        "گواهی‌نامه",
        "اولویت پشتیبانی",
      ],
    },

    enterprise: {
      name: "سازمانی",
      price: "پیشنهاد",
      description: "برای تیم‌ها و سازمان‌ها",
      features: [
        "حل‌های سفارشی",
        "مدیریت تیم",
        "تجزیه‌وتحلیل",
        "پشتیبانی اختصاصی",
      ],
    },
  },

  // Contact
  contact: {
    title: "تماس با ما",
    subtitle: "سوالی دارید؟ ما اینجا هستیم تا کمک کنیم",
    name: "نام",
    email: "ایمیل",
    phone: "تلفن",
    message: "پیام",
    send: "ارسال پیام",
    successMessage: "پیام شما با موفقیت ارسال شد",
    errorMessage: "خطایی در ارسال پیام رخ داد",
  },

  // Authentication
  auth: {
    login: {
      title: "ورود به حساب",
      email: "ایمیل",
      password: "رمز عبور",
      rememberMe: "مرا یاد بسپار",
      forgotPassword: "رمز عبور را فراموش کرده‌اید؟",
      noAccount: "حساب ندارید؟",
      signup: "ثبت‌نام کنید",
      loginButton: "ورود",
      invalidEmail: "ایمیل معتبر وارد کنید",
      invalidPassword: "رمز عبور اشتباه است",
    },

    signup: {
      title: "ایجاد حساب جدید",
      firstName: "نام",
      lastName: "نام خانوادگی",
      email: "ایمیل",
      password: "رمز عبور",
      confirmPassword: "تأیید رمز عبور",
      userType: "نوع کاربر",
      learner: "یادگیرنده",
      teacher: "معلم",
      schoolAdmin: "مدیر مدرسه",
      agreeTerms: "موافق با شرایط استفاده هستم",
      haveAccount: "حساب دارید؟",
      login: "ورود کنید",
      signupButton: "ثبت‌نام",
      passwordMismatch: "رمزهای عبور مطابقت ندارند",
    },

    forgotPassword: {
      title: "فراموشی رمز عبور",
      subtitle:
        "ایمیل خود را وارد کنید تا لینک بازیابی رمز عبور را دریافت کنید",
      email: "ایمیل",
      sendReset: "ارسال لینک بازیابی",
      backToLogin: "بازگشت به ورود",
      resetSent: "لینک بازیابی به ایمیل شما ارسال شد",
    },

    resetPassword: {
      title: "بازیابی رمز عبور",
      newPassword: "رمز عبور جدید",
      confirmPassword: "تأیید رمز عبور",
      resetButton: "بازیابی رمز عبور",
      success: "رمز عبور با موفقیت تغییر یافت",
    },
  },

  // About Page
  about: {
    title: "درباره کوشا",
    mission: {
      title: "ماموریت ما",
      description:
        "ما معتقدیم که آموزش باید برای همگی در دسترس باشد. کوشا یک پلتفرم متوازن برای یادگیری آنلاین است که به هزاران دانش‌آموز کمک می‌کند تا مهارت‌های جدید یاد بگیرند و شغل‌های بهتری پیدا کنند.",
    },
    vision: {
      title: "دید و نظر ما",
      description:
        "بسازیم جهانی که جغرافیا یا وسیله‌ی درآمد مانع یادگیری نباشد. جایی که هر فردی بتواند به بهترین درس‌های دنیا دسترسی داشته باشد.",
    },
    values: {
      title: "ارزش‌های ما",
      accessibility: "دسترسی: آموزش برای همه",
      quality: "کیفیت: درس‌های بی‌نقص",
      innovation: "نوآوری: فناوری پیشرفته",
      community: "انجمن: یادگیری با هم",
    },
  },

  // Errors
  errors: {
    notFound: "یافت نشد",
    unauthorized: "دسترسی غیرمجاز",
    serverError: "خطای سرور",
    badRequest: "درخواست نامعتبر",
  },

  // Validation
  validation: {
    required: "این فیلد الزامی است",
    invalidEmail: "ایمیل معتبر وارد کنید",
    passwordTooShort: "رمز عبور باید حداقل ۸ کاراکتر باشد",
    fieldRequired: "{field} الزامی است",
  },

  // Learner Dashboard
  learner: {
    nav: {
      dashboard: "داشبورد",
      courses: "دوره‌ های من",
      progress: "پیشرفت",
      messages: "پیام‌ها",
      profile: "پروفایل",
      settings: "تنظیمات",
      logout: "خروج",
    },

    dashboard: {
      title: "داشبورد یادگیری",
      welcome: "خوش آمدید، {name}!",
      continueLearning: "ادامه‌ی یادگیری",
      recommendedForYou: "پیشنهاد شده برای شما",
      enrolledCourses: "دوره‌های ثبت‌نام شده",
      viewAll: "مشاهده همه",

      stats: {
        hoursLearned: "ساعت یادگیری",
        coursesEnrolled: "دوره‌های ثبت‌نام شده",
        certificatesEarned: "گواهی‌نامه کسب‌شده",
        skillsLearned: "مهارت‌های یاد‌گرفته‌شده",
      },

      noData: "هیچ داده‌ای وجود ندارد",
      emptyState:
        "هنوز دوره‌ای ثبت‌نام نکرده‌اید. برای شروع، یک دوره انتخاب کنید.",
    },

    courses: {
      title: "دوره‌های من",
      searchPlaceholder: "جستجو در دوره‌ها...",
      filterByStatus: "فیلتر بر اساس وضعیت",
      active: "فعال",
      completed: "تکمیل‌شده",
      archived: "بایگانی‌شده",
      startCourse: "شروع دوره",
      continueCourse: "ادامه‌ی دوره",
      completedCourse: "دوره تکمیل‌شد",
      instructor: "مدرس",
      lessons: "درس‌ها",
      duration: "مدت زمان",
      difficulty: "سطح سختی",
      easy: "آسان",
      intermediate: "متوسط",
      advanced: "پیشرفته",
    },

    lessonsPlayer: {
      title: "درس",
      transcript: "متن درس",
      resources: "منابع",
      notes: "یادداشت‌ها",
      discussion: "بحث",
      markComplete: "علامت‌گذاری به‌عنوان تکمیل‌شده",
      markIncomplete: "علامت‌گذاری به‌عنوان تکمیل‌نشده",
      nextLesson: "درس بعدی",
      previousLesson: "درس قبلی",
      completed: "تکمیل‌شد",
      notStarted: "شروع نشده",
      inProgress: "درحال انجام",
      duration: "مدت زمان",
      minutes: "دقیقه",
    },

    progress: {
      title: "پیشرفت یادگیری",
      overall: "پیشرفت کلی",
      bySubject: "بر اساس موضوع",
      learningStreak: "روزهای متوالی یادگیری",
      day: "روز",
      thisWeek: "این هفته",
      totalHours: "کل ساعات",
      skillsAcquired: "مهارت‌های اکتسابی",
    },

    messages: {
      title: "پیام‌ها",
      inbox: "صندوق دریافت",
      sent: "ارسال‌شده",
      noMessages: "هیچ پیام‌ی وجود ندارد",
      newMessage: "پیام جدید",
      messagePlaceholder: "پیام خود را بنویسید...",
      send: "ارسال",
      reply: "پاسخ",
      delete: "حذف",
    },

    profile: {
      title: "پروفایل",
      personalInfo: "اطلاعات شخصی",
      firstName: "نام",
      lastName: "نام خانوادگی",
      email: "ایمیل",
      phone: "تلفن",
      bio: "درباره من",
      avatar: "عکس پروفایل",
      uploadPhoto: "بارگذاری عکس",
      changePassword: "تغییر رمز عبور",
      saveChanges: "ذخیره تغییرات",
      successMessage: "پروفایل با موفقیت به‌روز شد",
    },
  },

  // Teacher Dashboard
  teacher: {
    nav: {
      dashboard: "داشبورد",
      classes: "کلاس‌ها",
      students: "دانش‌آموزان",
      assignments: "تکالیف",
      grading: "نمره‌دهی",
      analytics: "آمار",
      resources: "منابع",
      messages: "پیام‌ها",
      profile: "پروفایل",
      settings: "تنظیمات",
      logout: "خروج",
    },

    dashboard: {
      title: "داشبورد معلم",
      welcome: "خوش آمدید، {name}!",
      myClasses: "کلاس‌های من",
      upcomingAssignments: "تکالیف آینده",
      recentActivity: "فعالیت‌های اخیر",
      totalStudents: "کل دانش‌آموزان",
      activeClasses: "کلاس‌های فعال",
      pendingGrading: "تکالیف در انتظار نمره‌دهی",
      classPerformance: "عملکرد کلاس",
      viewDetails: "مشاهده جزئیات",

      stats: {
        totalStudents: "کل دانش‌آموزان",
        totalClasses: "کل کلاس‌ها",
        assignmentsGiven: "تکالیف داده شده",
        averageScore: "میانگین نمرات",
      },
    },

    classes: {
      title: "کلاس‌های من",
      createClass: "ایجاد کلاس جدید",
      editClass: "ویرایش کلاس",
      deleteClass: "حذف کلاس",
      className: "نام کلاس",
      classCode: "کد کلاس",
      grade: "پایه",
      subject: "درس",
      schedule: "برنامه‌ی کلاس",
      capacity: "ظرفیت",
      enrolledStudents: "دانش‌آموزان ثبت‌نام‌شده",
      description: "توضیحات",
      createSuccess: "کلاس با موفقیت ایجاد شد",
      deleteConfirm: "آیا مطمئنید که می‌خواهید این کلاس را حذف کنید؟",
      noClasses: "هیچ کلاسی وجود ندارد",
    },

    assignments: {
      title: "تکالیف",
      createAssignment: "ایجاد تکلیف جدید",
      editAssignment: "ویرایش تکلیف",
      deleteAssignment: "حذف تکلیف",
      assignmentTitle: "عنوان تکلیف",
      description: "توضیحات",
      dueDate: "تاریخ تحویل",
      totalPoints: "کل امتیازات",
      submissions: "تحویل‌ها",
      submitted: "تحویل داده شده",
      notSubmitted: "تحویل نداده شده",
      grade: "نمره",
      feedback: "بازخورد",
      viewSubmissions: "مشاهده‌ی تحویل‌ها",
      noAssignments: "هیچ تکلیفی وجود ندارد",
    },

    grading: {
      title: "نمره‌دهی",
      selectAssignment: "یک تکلیف انتخاب کنید",
      selectStudent: "یک دانش‌آموز انتخاب کنید",
      score: "نمره",
      maxScore: "حداکثر نمره",
      feedback: "بازخورد",
      rubric: "معیار نمره‌دهی",
      submitGrade: "ثبت نمره",
      gradeSuccess: "نمره با موفقیت ثبت شد",
      gradesReleased: "نمرات منتشر شده",
      releaseGrades: "انتشار نمرات",
    },

    students: {
      title: "دانش‌آموزان",
      viewDetails: "مشاهده جزئیات",
      removeStudent: "حذف دانش‌آموز",
      enrollStudent: "ثبت نام دانش‌آموز جدید",
      firstName: "نام",
      lastName: "نام خانوادگی",
      email: "ایمیل",
      enrollmentDate: "تاریخ ثبت نام",
      status: "وضعیت",
      active: "فعال",
      inactive: "غیرفعال",
      performance: "عملکرد",
      excellent: "عالی",
      good: "خوب",
      average: "متوسط",
      needsHelp: "نیاز به کمک",
      noStudents: "هیچ دانش‌آموزی وجود ندارد",
    },

    resources: {
      title: "منابع",
      uploadResource: "بارگذاری منبع",
      deleteResource: "حذف منبع",
      resourceName: "نام منبع",
      description: "توضیحات",
      uploadDate: "تاریخ بارگذاری",
      download: "دانلود",
      share: "اشتراک‌گذاری",
      noResources: "هیچ منبعی وجود ندارد",
    },

    profile: {
      title: "پروفایل",
      personalInfo: "اطلاعات شخصی",
      firstName: "نام",
      lastName: "نام خانوادگی",
      email: "ایمیل",
      phone: "تلفن",
      bio: "درباره من",
      avatar: "عکس پروفایل",
      uploadPhoto: "بارگذاری عکس",
      changePassword: "تغییر رمز عبور",
      saveChanges: "ذخیره تغییرات",
      successMessage: "پروفایل با موفقیت به‌روز شد",
    },
  },

  // School Admin Dashboard
  admin: {
    nav: {
      dashboard: "داشبورد",
      organization: "سازمان",
      users: "کاربران",
      teachers: "معلمان",
      students: "دانش‌آموزان",
      classes: "کلاس‌ها",
      reporting: "گزارش‌ها",
      analytics: "آمار",
      settings: "تنظیمات",
      profile: "پروفایل",
      logout: "خروج",
    },

    dashboard: {
      title: "داشبورد مدیر",
      welcome: "خوش آمدید، {name}!",
      schoolStats: "آمار مدرسه",
      userManagement: "مدیریت کاربران",
      systemHealth: "سلامت سیستم",
      recentActivity: "فعالیت‌های اخیر",

      stats: {
        totalTeachers: "کل معلمان",
        totalStudents: "کل دانش‌آموزان",
        activeClasses: "کلاس‌های فعال",
        totalCourses: "کل دوره‌ها",
        enrollmentRate: "درصد ثبت‌نام",
        completionRate: "درصد تکمیل",
      },
    },

    organization: {
      title: "مدیریت سازمان",
      schoolInfo: "اطلاعات مدرسه",
      schoolName: "نام مدرسه",
      schoolCode: "کد مدرسه",
      address: "نشانی",
      city: "شهر",
      province: "استان",
      phoneNumber: "شماره تلفن",
      email: "ایمیل",
      principalName: "نام مدیر",
      establishedYear: "سال تاسیس",
      logo: "لوگو",
      uploadLogo: "بارگذاری لوگو",
      saveChanges: "ذخیره تغییرات",
      successMessage: "اطلاعات مدرسه با موفقیت به‌روز شد",
    },

    users: {
      title: "مدیریت کاربران",
      addUser: "افزودن کاربر جدید",
      editUser: "ویرایش کاربر",
      deleteUser: "حذف کاربر",
      firstName: "نام",
      lastName: "نام خانوادگی",
      email: "ایمیل",
      role: "نقش",
      admin: "مدیر",
      teacher: "معلم",
      student: "دانش‌آموز",
      status: "وضعیت",
      active: "فعال",
      inactive: "غیرفعال",
      joinDate: "تاریخ پیوستن",
      viewDetails: "مشاهده جزئیات",
      resetPassword: "بازنشانی رمز عبور",
      sendInvite: "ارسال دعوت",
      searchUsers: "جستجو در کاربران",
      noUsers: "هیچ کاربری وجود ندارد",
    },

    reporting: {
      title: "گزارش‌ها",
      generateReport: "تولید گزارش",
      reportType: "نوع گزارش",
      academicPerformance: "عملکرد تحصیلی",
      enrollmentTrends: "روند ثبت‌نام",
      teacherPerformance: "عملکرد معلمان",
      courseCompletion: "تکمیل دوره‌ها",
      studentEngagement: "تعامل دانش‌آموزان",
      dateRange: "بازه زمانی",
      exportReport: "خروجی گزارش",
      shareReport: "اشتراک‌گذاری گزارش",
      noData: "هیچ داده‌ای برای این گزارش وجود ندارد",
    },

    analytics: {
      title: "آمار و آنالیتیک‌ها",
      overallEngagement: "تعامل کلی",
      courseProgress: "پیشرفت دوره‌ها",
      userActivity: "فعالیت کاربران",
      performanceMetrics: "شاخص‌های عملکرد",
      thisMonth: "این ماه",
      thisYear: "این سال",
      allTime: "کل دوران",
      averageScore: "میانگین نمره",
      passRate: "درصد قبولی",
      dropoutRate: "درصد ترک‌تحصیل",
    },

    settings: {
      title: "تنظیمات سیستم",
      generalSettings: "تنظیمات عمومی",
      securitySettings: "تنظیمات امنیتی",
      emailSettings: "تنظیمات ایمیل",
      notificationSettings: "تنظیمات اطلاع‌رسانی",
      accessControl: "کنترل دسترسی",
      enableTwoFactor: "فعال‌کردن احراز هویت دو مرحله‌ای",
      passwordPolicy: "سیاست رمز عبور",
      minPasswordLength: "حداقل طول رمز عبور",
      sessionTimeout: "زمان انقضای جلسه",
      dataBackup: "پشتیبان‌گیری داده‌ها",
      saveSettings: "ذخیره تنظیمات",
    },
  },
} as const;

/**
 * Helper to access content with type safety
 */
export const t = (key: string): string => {
  const keys = key.split(".");
  let value: any = FARSI_CONTENT;

  for (const k of keys) {
    value = value[k];
  }

  return typeof value === "string" ? value : key;
};
