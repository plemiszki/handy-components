import React from "react";
import JobModal from "../job-modal.jsx";

const Common = {
  changeState(property, value) {
    this.setState({
      [property]: value,
    });
  },

  changeStateToTarget(property, e) {
    this.setState({
      [property]: e.target.value,
    });
  },

  checkForMessage() {
    let message = localStorage.getItem("message");
    if (message) {
      this.setState(
        {
          message,
          messageColor: localStorage.getItem("message-color"),
        },
        () => {
          localStorage.removeItem("message");
          localStorage.removeItem("message-color");
        }
      );
    }
  },

  closeModals() {
    let keys = Object.keys(this.state).filter((key) => {
      return key.slice(-9) === "ModalOpen";
    });
    let result = {};
    keys.forEach((key) => {
      result[key] = false;
    });
    this.setState(result);
  },

  deleteModalStyles() {
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "#FFFFFF",
        margin: "auto",
        maxWidth: 540,
        height: 207,
        border: "solid 1px red",
        borderRadius: "6px",
        textAlign: "center",
        color: "#5F5F5F",
        paddingTop: "36px",
      },
    };
  },

  firstElementPropertyOrBlank(array, property) {
    if (array && array.length > 0) {
      return array[0][property];
    } else {
      return "";
    }
  },

  jobModalStyles() {
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
        zIndex: 5,
      },
      content: {
        background: "white",
        margin: "auto",
        maxWidth: 540,
        height: 217,
        border: "solid 1px black",
        borderRadius: "6px",
        textAlign: "center",
        color: "black",
        fontSize: 18,
        fontWeight: "bold",
        paddingTop: 130,
        lineHeight: "30px",
      },
    };
  },

  jobErrorsModalStyles() {
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "#FFFFFF",
        margin: "auto",
        maxWidth: 800,
        height: 550,
        border: "solid 1px #5F5F5F",
        borderRadius: "6px",
        textAlign: "center",
        color: "#5F5F5F",
        padding: 20,
      },
    };
  },

  jobSuccessModalStyles() {
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "#FFFFFF",
        margin: "auto",
        maxWidth: 540,
        height: 140,
        border: "solid 1px #5F5F5F",
        borderRadius: "6px",
        textAlign: "center",
        color: "#5F5F5F",
        padding: 20,
      },
    };
  },

  messageModalStyles() {
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "#FFFFFF",
        margin: "auto",
        maxWidth: 540,
        height: 207,
        border: "solid 1px black",
        borderRadius: "6px",
        textAlign: "center",
        color: "#5F5F5F",
        paddingTop: "36px",
      },
    };
  },

  newEntityModalStyles(modalDimensions, rows) {
    const buttonHeight = 47;
    const paddingHeight = 36;
    const borderHeight = 1;
    const constantHeight = buttonHeight + paddingHeight * 2 + borderHeight * 2;

    let height;
    if (rows) {
      height = constantHeight + rows * 119.33;
    } else {
      height = modalDimensions.height || 240;
    }
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "white",
        padding: 0,
        margin: "auto",
        maxWidth: modalDimensions.width || 1000,
        height: height,
      },
    };
  },

  renderDisabledButtonClass: function (condition) {
    return condition ? " disabled" : "";
  },

  renderInactiveButtonClass: function (condition) {
    return condition ? " inactive" : "";
  },

  renderGrayedOut: function (visible, marginTop, marginLeft, borderRadius) {
    var grayedOutStyle = {
      position: "absolute",
      backgroundColor: "gray",
      opacity: 0.1,
      width: "100%",
      height: "100%",
      borderRadius: borderRadius || 0,
      top: 0,
      left: 0,
    };
    if (visible) {
      return React.createElement("div", {
        className: "grayed-out",
        style: grayedOutStyle,
      });
    }
  },

  // the job modal for a class component, from its state (see updateJobModal)
  renderJobModal: function (job) {
    return (
      <JobModal
        job={job}
        isOpen={this.state.jobModalOpen}
        onClose={Common.closeModals.bind(this)}
      />
    );
  },

  renderSpinner: (visible, args = {}) => {
    const { spinnerSize = 90, styles = {} } = args;
    const spinnerStyle = Object.assign(
      {
        width: spinnerSize,
        height: spinnerSize,
        left: "calc(50% - " + spinnerSize / 2 + "px)",
        top: "calc(50% - " + spinnerSize / 2 + "px)",
      },
      styles
    );
    if (visible) {
      return (
        <>
          <div className="spinner" style={spinnerStyle}></div>
          <style jsx>{`
            position: absolute;
            background-position: center;
            opacity: 0.75;
          `}</style>
        </>
      );
    }
  },

  renderSwitchComponent(args = {}) {
    const {
      height = 34,
      width = 60,
      circleSize = 26,
      color,
      inputClassName = null,
    } = args;
    const GUTTER_SIZE = 4;
    const translateX = width - circleSize - GUTTER_SIZE * 2;
    return (
      <>
        <label>
          <input
            type="checkbox"
            onChange={args.onChange}
            checked={args.checked}
            data-entity={args.entity}
            data-field={args.property}
            disabled={args.readOnly}
            className={inputClassName}
          />
          <div className="oval" data-test={args.testLabel}></div>
        </label>
        <style jsx>{`
          label {
            position: relative;
            display: inline-block;
            vertical-align: middle;
            width: ${width}px;
            height: ${height}px;
          }
          input {
            display: none !important;
          }
          input:checked + div.oval {
            background-color: ${color ? `#${color}` : "var(--button-color)"};
          }
          input:checked + div.oval:before {
            -webkit-transform: translateX(${translateX}px);
            -ms-transform: translateX(${translateX}px);
            transform: translateX(${translateX}px);
          }
          div.oval {
            position: absolute;
            cursor: pointer;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: gray;
            -webkit-transition: 0.4s;
            transition: 0.4s;
            border-radius: 34px;
          }
          div.oval:before {
            position: absolute;
            content: "";
            height: ${circleSize}px;
            width: ${circleSize}px;
            left: 4px;
            bottom: 4px;
            background-color: white;
            -webkit-transition: 0.4s;
            transition: 0.4s;
            border-radius: 50%;
          }
        `}</style>
      </>
    );
  },

  searchModalStyles(modalDimensions, rows) {
    const rowHeight = 119;
    const buttonHeight = 47;
    const paddingHeight = 36;
    const borderHeight = 1;
    const hrHeight = 31;
    const constantHeight =
      hrHeight + buttonHeight + paddingHeight * 2 + borderHeight * 2;

    let height;
    if (rows) {
      height = constantHeight + rows * rowHeight;
    } else {
      height = modalDimensions.height || 240;
    }
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "white",
        padding: 0,
        margin: "auto",
        maxWidth: modalDimensions.width || 1000,
        height: height,
      },
    };
  },

  selectModalStyles: function () {
    return {
      overlay: {
        background: "rgba(0, 0, 0, 0.50)",
      },
      content: {
        background: "#FFFFFF",
        margin: "auto",
        maxWidth: 540,
        height: "90%",
        border: "solid 1px #5F5F5F",
        borderRadius: "6px",
        textAlign: "center",
        color: "#5F5F5F",
      },
    };
  },

  updateJobModal: function (args) {
    args = args || {};
    const { job, processedFinishedJob } = this.state;
    if (job) {
      if (job.status === "running" && !this.state.updateJobInterval) {
        const updateJobInterval = window.setInterval(() => {
          // failed requests are skipped, and the next tick tries again
          fetch(`/api/jobs/${job.id}`)
            .then((response) => (response.ok ? response.json() : null))
            .catch(() => null)
            .then((response) => {
              if (!response) return;
              const { job } = response;
              const jobFinished = job.status != "running";
              if (jobFinished) {
                clearInterval(this.state.updateJobInterval);
                Common.finishJob.call(this, Object.assign(args, { job }));
              } else {
                this.setState({
                  processedFinishedJob: false,
                  job,
                });
              }
            });
        }, 1500);
        this.setState({
          updateJobInterval,
        });
      } else if (
        (job.status === "success" || job.status === "failed") &&
        !processedFinishedJob
      ) {
        Common.finishJob.call(this, Object.assign(args, { job }));
      }
    }
  },

  finishJob: function (args) {
    const { job, successCallback, failureCallback, ensureCallback } = args;
    let newState = {
      processedFinishedJob: true,
      updateJobInterval: null,
      job,
    };
    if (job.status === "success") {
      if (job.metadata) {
        if (
          !job.metadata.useErrorsModalOnSuccess &&
          !job.metadata.showSuccessMessageModal
        ) {
          newState.jobModalOpen = false;
        }
      } else {
        newState.jobModalOpen = false;
      }
    }
    if (job.metadata && job.metadata.updateEntity) {
      if (job.metadata.entityName) {
        let newEntity = Object.assign(
          this.state[job.metadata.entityName],
          job.metadata.updateEntity
        );
        let newEntitySaved = Object.assign(
          this.state[`${job.metadata.entityName}Saved`],
          job.metadata.updateEntity
        );
        newState[job.metadata.entityName] = newEntity;
        newState[`${job.metadata.entityName}Saved`] = newEntitySaved;
      } else {
        throw "entityName key missing in job metadata";
      }
    }
    this.setState(newState);
    if (job.status === "success") {
      if (job.metadata.url) {
        window.location.href = job.metadata.url;
      } else if (successCallback) {
        successCallback.call(this, job);
      }
    }
    if (job.status === "failed" && failureCallback) {
      failureCallback.call(this, job);
    }
    if (ensureCallback) {
      ensureCallback.call(this, job);
    }
  },
};

export default Common;
