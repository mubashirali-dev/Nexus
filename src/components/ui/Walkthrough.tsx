import React, { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';
import { useAuth } from '../../context/AuthContext';

interface WalkthroughProps {
  steps: Step[];
  pageKey: string; // Unique key for localStorage to track if tour has been seen
  run?: boolean; // Optional prop to force run (e.g. from a "Show Tour" button)
}

export const Walkthrough: React.FC<WalkthroughProps> = ({ steps, pageKey, run = false }) => {
  const [runTour, setRunTour] = useState(false);
  const { user } = useAuth(); // Could be used to prefix keys if needed

  useEffect(() => {
    // Check if tour has been seen
    const hasSeenTour = localStorage.getItem(`tour_seen_${pageKey}`);
    
    if (!hasSeenTour || run) {
      setRunTour(true);
    }
  }, [pageKey, run]);

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      setRunTour(false);
      localStorage.setItem(`tour_seen_${pageKey}`, 'true');
    }
  };

  return (
    <Joyride
      steps={steps}
      run={runTour}
      continuous
      showSkipButton
      showProgress
      styles={{
        options: {
          primaryColor: '#0F172A', // Slate-900 (primary theme color)
          textColor: '#334155',
          zIndex: 1000,
        },
        buttonNext: {
            backgroundColor: '#0F172A',
        },
        buttonBack: {
            color: '#64748B',
        }
      }}
      callback={handleJoyrideCallback}
      locale={{
        last: 'Finish',
        skip: 'Skip',
      }}
    />
  );
};
