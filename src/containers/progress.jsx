import React from 'react'
import CircularProgress from '@mui/material/CircularProgress'

// Like Spinner (same props), but an MUI CircularProgress, in black. Centered in the
// nearest positioned ancestor. It keeps Spinner's `spinner` class, so code (and
// specs) that wait for `.spinner` to go away work with either.
export default function Progress(props) {
  const { spinnerSize = 60, styles = {}, visible } = props;
  if (!visible) {
    return null;
  }
  const style = Object.assign({
    left: `calc(50% - ${spinnerSize / 2}px)`,
    top: `calc(50% - ${spinnerSize / 2}px)`,
  }, styles);
  return (
    <>
      <div className="spinner handy-progress" style={ style }>
        {/* size in px: MUI's rem sizes come out small, as Bootstrap sets html to 10px */}
        <CircularProgress aria-label="Loading…" size={ spinnerSize } sx={{ color: '#000', display: 'block' }} />
      </div>
      <style jsx>{`
        /* not .progress, which is Bootstrap's progress bar (20px tall, clipped) */
        .spinner.handy-progress {
          position: absolute;
          line-height: 0;
          /* the stylesheet gives .spinner Spinner's animated image */
          background-image: none;
        }
      `}</style>
    </>
  );
}
