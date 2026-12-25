import React, { useRef } from "react";
import ClearIcon from "@mui/icons-material/Clear";

// The round search box. With `onClear`, a clear icon shows at its right while it has
// text; clicking it calls `onClear` and puts the cursor back in the box. Then `style`
// goes on the wrapper around the two, which floats right as the box does without it.
export default function SearchBar(props) {
  const { margin = false, onChange, onClear, value, style } = props;
  const inputRef = useRef(null);

  // (the input is written out twice, as styled-jsx scopes only elements written in
  // the returned JSX, not ones built in a variable)
  return (
    <>
      {onClear ? (
        <span className="search-bar" style={style}>
          <input
            ref={inputRef}
            className="search-box clearable"
            onChange={onChange}
            value={value}
          />
          {value && (
            <button
              type="button"
              className="clear"
              onClick={() => {
                onClear();
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              title="Clear search"
            >
              {/* sized in px: MUI's rem sizes come out small, as Bootstrap sets html to 10px */}
              <ClearIcon sx={{ fontSize: 18, display: "block" }} />
            </button>
          )}
        </span>
      ) : (
        <input
          className="search-box"
          onChange={onChange}
          value={value}
          style={style}
        />
      )}
      <style jsx>{`
        input.search-box {
          float: right;
          width: 250px;
          font-size: 12px;
          line-height: 17px;
          color: #5f5f5f;
          padding: 15px 15px 15px 50px;
          background-position: 15px 15px;
          border: solid 1px #e4e9ed;
          border-radius: 100px;
          margin-right: ${margin ? "30px" : "0"};
        }
        .search-bar {
          position: relative;
          display: block;
          float: right;
          margin-right: ${margin ? "30px" : "0"};
        }
        /* the wrapper floats instead; room on the right for the icon */
        input.search-box.clearable {
          float: none;
          display: block;
          margin-right: 0;
          padding-right: 40px;
        }
        .clear {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          padding: 4px;
          border: none;
          border-radius: 50%;
          background: transparent;
          color: #bebebe; /* the magnifying glass's gray */
          cursor: pointer;
          line-height: 0;
          transition: color 150ms;
        }
        .clear:hover {
          color: #888888;
        }
      `}</style>
    </>
  );
}
