const ProgressBar = ({ progress, liveProgress }) => {
  // console.log("Progress value:", liveProgress); {this log is to see the live progress when the progress bar is dragged}
  return (
    <div className="progress-bar-container">
      <div
        className="progress-bar-fill"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
