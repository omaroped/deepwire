/* ============================================================
   SEO search texts (titles, snippets, schema labels) — AR source
   of truth + EN mirror. These are what a learner sees in a Google
   result, so they use the words learners actually search with:
   AR "تعلم … بالعربي", "شرح …", "للمبتدئين", "من الصفر";
   EN "learn … ", "… explained", "for beginners".
   Kept out of the UI catalog on purpose: no on-screen string
   changes here, only <title>/<meta>/JSON-LD.
   Keyword research notes: docs/seo/SEO-PLAN.md.
   ============================================================ */
import type { Locale } from "@/lib/i18n/locale-path";
import type { ModuleId } from "@/content/types";

export interface CourseSeo {
  /** <title> of the course hub (/<locale>/<course>) */
  title: string;
  /** meta description, ≤ 155 chars */
  description: string;
  /** schema.org Course.name */
  courseName: string;
}

export const COURSE_SEO: Record<Locale, Record<ModuleId, CourseSeo>> = {
  ar: {
    networking: {
      title: "تعلم الشبكات بالعربي للمبتدئين — شرح بالرسوم المتحركة | ديب وير",
      description:
        "شرح أساسيات الشبكات بالعربي خطوة بخطوة: عنوان IP و DNS والمنافذ و NAT و DHCP ونموذج OSI و TCP و UDP و HTTPS — دروس تفاعلية متحركة مجانية.",
      courseName: "أساسيات الشبكات بالعربي",
    },
    robotics: {
      title: "تعلم الروبوتات بالعربي — شرح تفاعلي بالرسوم المتحركة | ديب وير",
      description:
        "دورة روبوتات بالعربي للمبتدئين: المحركات والحساسات والتحكم PID والحركة والتموضع و SLAM و ROS — دروس متحركة تفاعلية مجانية.",
      courseName: "أساسيات الروبوتات بالعربي",
    },
    python: {
      title: "تعلم بايثون بالعربي من الصفر — دروس تفاعلية متحركة | ديب وير",
      description:
        "تعلم البرمجة بلغة بايثون بالعربي للمبتدئين: المتغيرات والشروط والحلقات والدوال والقوائم والقواميس والملفات — دروس متحركة وتمارين تفاعلية مجانية.",
      courseName: "بايثون للمبتدئين بالعربي",
    },
  },
  en: {
    networking: {
      title: "Learn Networking — Animated Lessons for Beginners | DeepWire",
      description:
        "Computer networking explained step by step: IP addresses, DNS, ports, NAT, DHCP, the OSI model, TCP vs UDP and HTTPS — free interactive animated lessons.",
      courseName: "Networking Fundamentals",
    },
    robotics: {
      title: "Learn Robotics — Interactive Animated Lessons | DeepWire",
      description:
        "Robotics for beginners: motors, sensors, PID control, kinematics, localization, SLAM and ROS — free interactive animated lessons in English and Arabic.",
      courseName: "Robotics Fundamentals",
    },
    python: {
      title: "Learn Python from Scratch — Interactive Animated Lessons | DeepWire",
      description:
        "Python for beginners: variables, conditions, loops, functions, lists, dictionaries and files — free animated lessons with code you run in the browser.",
      courseName: "Python for Beginners",
    },
  },
};

export const SEO_LABELS: Record<
  Locale,
  {
    home: string;
    /** the brand in the other script (schema.org alternateName) */
    altName: string;
    /** concept <title> pattern: AR learners search "شرح X" */
    conceptTitle: (concept: string, course: string) => string;
    orgDescription: string;
    otherCourses: string;
    moreInCourse: string;
    breadcrumb: string;
  }
> = {
  ar: {
    home: "ديب وير",
    altName: "DeepWire",
    conceptTitle: (concept, course) => `شرح ${concept} — ${course} | ديب وير`,
    orgDescription: "منصة عربية مجانية تشرح الشبكات والروبوتات وبايثون بالرسوم المتحركة التفاعلية.",
    otherCourses: "الدورات",
    moreInCourse: "دروس أخرى في هذه الدورة",
    breadcrumb: "مسار التنقل",
  },
  en: {
    home: "DeepWire",
    altName: "ديب وير",
    conceptTitle: (concept, course) => `${concept} Explained — ${course} | DeepWire`,
    orgDescription: "A free Arabic-first platform that explains networking, robotics and Python through interactive animation.",
    otherCourses: "Courses",
    moreInCourse: "More lessons in this course",
    breadcrumb: "Breadcrumb",
  },
};
