import { useEffect, useState } from 'react'

// A background job, for function components (class components use
// Common.updateJobModal). Call startJob with the job an API request returns: the
// modal opens and the job is polled until it finishes. On success the modal closes
// (unless the job asks for its errors or a success message to be shown) and, if the
// job made a file, the browser downloads it. Render <JobModal {...jobModalProps} />.
export const useJob = () => {
  const [job, setJob] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const running = job?.status === 'running';

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      // failed requests are skipped, and the next tick tries again
      fetch(`/api/jobs/${job.id}`)
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null)
        .then((response) => {
          if (response) setJob(response.job);
        });
    }, 1500);
    return () => window.clearInterval(interval);
  }, [job?.id, running]);

  // when it finishes
  useEffect(() => {
    if (job?.status !== 'success') return;
    const { metadata = {} } = job;
    if (!metadata.useErrorsModalOnSuccess && !metadata.showSuccessMessageModal) {
      setIsOpen(false);
    }
    if (metadata.url) {
      window.location.href = metadata.url;
    }
  }, [job?.id, job?.status]);

  const startJob = (newJob) => {
    setJob(newJob);
    setIsOpen(true);
  };

  return {
    startJob,
    jobModalProps: { job, isOpen, onClose: () => setIsOpen(false) },
  };
};
