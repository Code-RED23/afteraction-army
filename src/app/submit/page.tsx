import type { Metadata } from 'next';
import { SalarySubmissionForm } from '@/components/submit/SalarySubmissionForm';
import { getSchoolNames } from '@/lib/data/schools';

export const metadata: Metadata = {
  title: 'Submit your salary | GradComp',
  description: 'Share your post-grad compensation anonymously to help future students.',
};

export default function SubmitPage() {
  const schoolNames = getSchoolNames();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Share your salary</h1>
        <p className="text-muted-foreground">
          Help future students understand what graduate programs actually pay. Submissions are
          anonymous by default and go through a quick automated review before appearing in{' '}
          Browse with a &quot;Pending review&quot; badge.
        </p>
      </div>
      <SalarySubmissionForm schoolNames={schoolNames} />
    </div>
  );
}
