import { NextResponse } from "next/server";
import { requireAdminContext } from "@/lib/auth";
import { dbAll, dbGet } from "@/lib/db";
import { withServerTiming } from "@/lib/perf-server";
import { CURRICULUM_MODULES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_QUESTIONS } from "@/data/questions";


export async function GET() {
  return withServerTiming("api/admin/overview#GET", async () => {
    const auth = await requireAdminContext();
    if (auth.errorResponse) return auth.errorResponse;
    const { admin } = auth;

    const [
      userCounts,
      contentCounts,
      activityCounts,
      recentUsers,
      recentActivity,
      studentProgress,
      dailyActivityChart,
    ] = await Promise.all([
      dbGet<{
        total_users: number | string;
        active_users: number | string;
        suspended_users: number | string;
      }>(`
        SELECT COUNT(*) as total_users,
               COALESCE(SUM(CASE WHEN account_status = 'ACTIVE' THEN 1 ELSE 0 END), 0) as active_users,
               COALESCE(SUM(CASE WHEN account_status = 'SUSPENDED' THEN 1 ELSE 0 END), 0) as suspended_users
        FROM users
      `),
      dbGet<{
        custom_modules: number | string;
        unpub_builtin_modules: number | string;
        custom_lessons: number | string;
        unpub_builtin_lessons: number | string;
        custom_questions: number | string;
      }>(`
        SELECT
          (SELECT COUNT(*) FROM managed_modules WHERE is_builtin = 0 AND published = 1) as custom_modules,
          (SELECT COUNT(*) FROM managed_modules WHERE is_builtin = 1 AND published = 0) as unpub_builtin_modules,
          (SELECT COUNT(*) FROM managed_lessons WHERE is_builtin = 0 AND published = 1) as custom_lessons,
          (SELECT COUNT(*) FROM managed_lessons WHERE is_builtin = 1 AND published = 0) as unpub_builtin_lessons,
          (SELECT COUNT(*) FROM managed_questions WHERE is_builtin = 0 AND published = 1) as custom_questions
      `),
      dbGet<{
        total_attempts: number | string;
        total_submissions: number | string;
        open_reports: number | string;
      }>(`
        SELECT
          (SELECT COUNT(*) FROM question_attempts) as total_attempts,
          (SELECT COUNT(*) FROM code_submissions) as total_submissions,
          (SELECT COUNT(*) FROM feedback_reports WHERE status != 'RESOLVED') as open_reports
      `),
      dbAll(
        `SELECT id, name, username, email, role, account_status, xp, streak, created_at
         FROM users ORDER BY created_at DESC LIMIT 8`
      ),
      dbAll(
        `SELECT pa.id, pa.action, pa.details, pa.created_at, u.username, u.email
         FROM platform_activity pa
         LEFT JOIN users u ON u.id = pa.user_id
         ORDER BY pa.created_at DESC LIMIT 20`
      ),
      dbAll(
        `SELECT u.id, u.name, u.username, u.email, u.xp, u.streak, u.account_status,
                COALESCE(lp.lessons_completed, 0) as lessons_completed,
                COALESCE(qa.questions_solved, 0) as questions_solved,
                COALESCE(qa.total_attempts, 0) as total_attempts
         FROM users u
         LEFT JOIN (
           SELECT user_id, COUNT(*) as lessons_completed
           FROM lesson_progress
           WHERE completed = 1
           GROUP BY user_id
         ) lp ON lp.user_id = u.id
         LEFT JOIN (
           SELECT user_id,
                  COUNT(DISTINCT CASE WHEN is_correct = 1 THEN question_id END) as questions_solved,
                  COUNT(*) as total_attempts
           FROM question_attempts
           GROUP BY user_id
         ) qa ON qa.user_id = u.id
         WHERE u.role = 'USER'
         ORDER BY u.xp DESC LIMIT 50`
      ),
      dbAll(
        `SELECT activity_date, SUM(questions_solved) as solved, SUM(lessons_completed) as lessons, SUM(xp_earned) as xp
         FROM study_activity
         GROUP BY activity_date
         ORDER BY activity_date DESC LIMIT 7`
      ),
    ]);

    const customModulesCount = Number(contentCounts?.custom_modules || 0);
    const unpublishedBuiltinModules = Number(contentCounts?.unpub_builtin_modules || 0);
    const customLessonsCount = Number(contentCounts?.custom_lessons || 0);
    const unpublishedBuiltinLessons = Number(contentCounts?.unpub_builtin_lessons || 0);
    const customQuestionsCount = Number(contentCounts?.custom_questions || 0);

    return NextResponse.json({
      admin,
      metrics: {
        totalUsers: Number(userCounts?.total_users || 0),
        activeUsers: Number(userCounts?.active_users || 0),
        suspendedUsers: Number(userCounts?.suspended_users || 0),
        totalModules: Math.max(
          0,
          CURRICULUM_MODULES.length + customModulesCount - unpublishedBuiltinModules
        ),
        publishedLessons: Math.max(
          0,
          ALL_LESSONS.length + customLessonsCount - unpublishedBuiltinLessons
        ),
        totalExercises: ALL_QUESTIONS.length + customQuestionsCount,
        totalAttempts: Number(activityCounts?.total_attempts || 0),
        totalSubmissions: Number(activityCounts?.total_submissions || 0),
        openReports: Number(activityCounts?.open_reports || 0),
      },
      recentUsers,
      recentActivity,
      studentProgress,
      dailyActivityChart,
    });
  });
}
