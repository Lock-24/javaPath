import { NextResponse } from "next/server";
import { requireAdminUser, getStrictAuthenticatedUser } from "@/lib/auth";
import { dbAll, dbGet } from "@/lib/db";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_QUESTIONS } from "@/data/questions";

export async function GET() {
  const sessionUser = await getStrictAuthenticatedUser();
  if (!sessionUser) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const admin = await requireAdminUser();
  if (!admin) return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });

  const countVal = async (sql: string) => Number((await dbGet<{ c: number | string }>(sql))?.c || 0);

  const totalUsers = await countVal("SELECT COUNT(*) as c FROM users");
  const activeUsers = await countVal("SELECT COUNT(*) as c FROM users WHERE account_status = 'ACTIVE'");
  const suspendedUsers = await countVal("SELECT COUNT(*) as c FROM users WHERE account_status = 'SUSPENDED'");

  const customModulesCount = await countVal("SELECT COUNT(*) as c FROM managed_modules WHERE is_builtin = 0 AND published = 1");
  const unpublishedBuiltinModules = await countVal("SELECT COUNT(*) as c FROM managed_modules WHERE is_builtin = 1 AND published = 0");

  const customLessonsCount = await countVal("SELECT COUNT(*) as c FROM managed_lessons WHERE is_builtin = 0 AND published = 1");
  const unpublishedBuiltinLessons = await countVal("SELECT COUNT(*) as c FROM managed_lessons WHERE is_builtin = 1 AND published = 0");

  const customQuestionsCount = await countVal("SELECT COUNT(*) as c FROM managed_questions WHERE is_builtin = 0 AND published = 1");
  const totalAttempts = await countVal("SELECT COUNT(*) as c FROM question_attempts");
  const totalSubmissions = await countVal("SELECT COUNT(*) as c FROM code_submissions");
  const openReports = await countVal("SELECT COUNT(*) as c FROM feedback_reports WHERE status != 'RESOLVED'");

  const recentUsers = await dbAll(
    `SELECT id, name, username, email, role, account_status, xp, streak, created_at
     FROM users ORDER BY created_at DESC LIMIT 8`
  );

  const recentActivity = await dbAll(
    `SELECT pa.id, pa.action, pa.details, pa.created_at, u.username, u.email
     FROM platform_activity pa
     LEFT JOIN users u ON u.id = pa.user_id
     ORDER BY pa.created_at DESC LIMIT 20`
  );

  const studentProgress = await dbAll(
    `SELECT u.id, u.name, u.username, u.email, u.xp, u.streak, u.account_status,
            (SELECT COUNT(*) FROM lesson_progress lp WHERE lp.user_id = u.id AND lp.completed = 1) as lessons_completed,
            (SELECT COUNT(DISTINCT question_id) FROM question_attempts qa WHERE qa.user_id = u.id AND qa.is_correct = 1) as questions_solved,
            (SELECT COUNT(*) FROM question_attempts qa WHERE qa.user_id = u.id) as total_attempts
     FROM users u
     WHERE u.role = 'USER'
     ORDER BY u.xp DESC LIMIT 50`
  );

  const dailyActivityChart = await dbAll(
    `SELECT activity_date, SUM(questions_solved) as solved, SUM(lessons_completed) as lessons, SUM(xp_earned) as xp
     FROM study_activity
     GROUP BY activity_date
     ORDER BY activity_date DESC LIMIT 7`
  );

  return NextResponse.json({
    admin,
    metrics: {
      totalUsers,
      activeUsers,
      suspendedUsers,
      totalModules: Math.max(0, CURRICULUM_MODULES.length + customModulesCount - unpublishedBuiltinModules),
      publishedLessons: Math.max(0, ALL_LESSONS.length + customLessonsCount - unpublishedBuiltinLessons),
      totalExercises: ALL_QUESTIONS.length + customQuestionsCount,
      totalAttempts,
      totalSubmissions,
      openReports,
    },
    recentUsers,
    recentActivity,
    studentProgress,
    dailyActivityChart,
  });
}
