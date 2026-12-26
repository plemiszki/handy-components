import React from 'react'
import Modal from 'react-modal'
import Common from './modules/common.jsx'
import Progress from './progress.jsx'

// The modal for a background job: a spinner and progress while it runs, then the
// errors (if it failed, or succeeded with `metadata.useErrorsModalOnSuccess`) or a
// success message (with `metadata.showSuccessMessageModal`). Renders nothing without
// a job. Function components get `job`, `isOpen` and `onClose` from useJob; class
// components render it through Common.renderJobModal.
export default function JobModal({ job, isOpen, onClose }) {
  if (!job) {
    return null;
  }
  const showErrorsModal =
    job.status === 'failed' ||
    (job.status === 'success' && job.metadata.useErrorsModalOnSuccess);
  const showSuccessMessageModal =
    job.status === 'success' && job.metadata.showSuccessMessageModal;

  if (showErrorsModal) {
    return (
      <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        contentLabel="Modal"
        style={Common.jobErrorsModalStyles()}
      >
        <div className="errors-modal">
          <h1>{job.firstLine}</h1>
          {job.errorsText.split('\n').map((error, index) => {
            let greenClass = '';
            if (error.substr(error.length - 3) === ' :)') {
              greenClass = ' green';
              error = error.substr(0, error.length - 3);
            }
            return (
              <div key={index} className={`error${greenClass}`}>
                {error}
              </div>
            );
          })}
        </div>
        <style jsx>{`
          h1 {
            color: #2c2f33;
            font-family: "TeachableSans-SemiBold";
            font-size: 20px;
            line-height: 27px;
            max-width: 350px;
            margin: auto;
            margin-bottom: 10px;
          }
          .error {
            font-size: 14px;
            line-height: 22px;
            background: pink;
            border: solid 1px red;
            border-radius: 5px;
            padding: 3px;
            margin-bottom: 5px;
            color: black;
          }
          .error.green {
            background: lightgreen;
            border: solid 1px green;
          }
        `}</style>
      </Modal>
    );
  }

  if (showSuccessMessageModal) {
    return (
      <Modal
        isOpen={isOpen}
        contentLabel="Modal"
        style={Common.jobSuccessModalStyles()}
      >
        <div>
          <h1>{job.firstLine}</h1>
          <a onClick={onClose}>OK</a>
        </div>
        <style jsx>{`
          h1 {
            color: #2c2f33;
            font-family: "TeachableSans-SemiBold";
            font-size: 20px;
            line-height: 27px;
            max-width: none;
            margin: auto;
            margin-bottom: 20px;
          }
          a {
            display: inline-block;
            text-align: center;
            font-size: 12px;
            border-radius: 100px;
            font-family: "TeachableSans-Bold";
            padding: 15px 40px;
            user-select: none;
            color: white;
            background-color: var(--button-color);
            cursor: pointer;
          }
          a:hover {
            background-color: var(--highlight-color);
          }
        `}</style>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      contentLabel="Modal"
      style={Common.jobModalStyles()}
    >
      <div className="jobs-modal">
        {/* centered at the old spinner's height, above the text */}
        <Progress visible={true} styles={{ top: 'calc(35% - 30px)' }} />
        <div className="first-line">{job.firstLine}</div>
        <div className={'second-line' + (job.secondLine ? '' : ' hidden')}>
          ({job.currentValue || 0} of {job.totalValue || 0})
        </div>
      </div>
    </Modal>
  );
}
