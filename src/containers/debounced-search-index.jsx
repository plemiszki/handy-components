import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { snakeCase, camelCase } from "change-case";
import Common from "./modules/common.jsx";
import SearchBar from "./search-bar.jsx";
import IconButton from "@mui/material/IconButton";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import JobModal from "./job-modal.jsx";
import NestedHeader from "./nested-header.jsx";
import Progress from "./progress.jsx";
import GrayedOut from "./grayed-out.jsx";
import Table from "./table.jsx";
import WarningBox from "./warning-box.jsx";
import { titleCase } from "./utils/convert.js";
import { fetchEntities, sendRequest } from "./utils/requests.js";
import { useJob } from "./utils/use-job.js";

// the filter modal: light gray, with the filter's own padding
const filterModalStyles = ({ width, height }) => ({
  overlay: {
    background: "rgba(0, 0, 0, 0.50)",
  },
  content: {
    background: "#F5F6F7",
    padding: 0,
    margin: "auto",
    maxWidth: width,
    height,
  },
});

// a filter is active when any of its values is set: a non-empty list, or any other
// value that isn't blank
const isFilterActive = (values) =>
  Object.values(values).some((value) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value),
  );

export default function DebouncedSearchIndex(props) {
  const {
    children,
    entityName,
    header,
    // pages above this one, as links before the header with chevrons between them
    // (see NestedHeader): [{ label, href }]
    headerParents,
    linkComponent, // renders headerParents' links, with `to` (e.g. react-router's Link)
    beforeSearchBar, // an element for the header row, between the heading and the search bar
    includeNewButton,
    includeExportButton, // exports the entities matching the search and filter, through POST /api/<directory>/export
    includeSearchBar = true,
    modalDimensions,
    modalRows,
    addButtonText,
    data, // query params for the index request, e.g. { filmType: 'Feature' }
    perPage = 14,
    debounceDelay = 300,
    filterModalDimensions = { width: 1000, height: 420 },
    links = true, // false: the rows don't link to the entities' pages
    defaultSortColumn, // the name of the column to sort by at first (default: the first)
    // the param the filter's values go under (e.g. "searchCriteria", for a
    // SearchCriteria filter); without it they're params of their own
    filterParam,
    filterRows, // a SearchCriteria filter's rows of fields, which set its modal's height
    preserveFilter, // keep the applied filter (in localStorage) for the next visit
    // on a page with other sections: the first load's spinner gets a box of its own,
    // instead of covering the page's column
    embedded,
  } = props;

  const entityNamePlural = props.entityNamePlural || `${entityName}s`;
  const directory = props.directory || snakeCase(entityNamePlural);
  const arrayName = camelCase(entityNamePlural);

  const columns = props.columns.map((column) => {
    if (typeof column === "string") {
      return {
        name: column,
      };
    } else {
      return column;
    }
  });

  const [spinner, setSpinner] = useState(true);
  const [entities, setEntities] = useState([]);
  const [searchText, setSearchText] = useState(""); // what's in the search box
  const [search, setSearch] = useState(""); // what was last searched for
  const [page, setPage] = useState(1);
  const firstSortColumn =
    columns.find((column) => column.name === defaultSortColumn) || columns[0];
  const [orderColumnName, setOrderColumnName] = useState(firstSortColumn.name);
  const [orderDir, setOrderDir] = useState(firstSortColumn.sortDir || "asc");
  const [pageCount, setPageCount] = useState(1);
  const [reloads, setReloads] = useState(0); // bumped to fetch the current page again
  const [loaded, setLoaded] = useState(false); // the first page has arrived
  const [newEntityModalOpen, setNewEntityModalOpen] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  // the rest of the latest response, for the filter (e.g. the films API's lists of
  // alternate lengths, audio tracks and subtitles)
  const [responseExtras, setResponseExtras] = useState({});
  // the filter's applied values, set when the filter closes
  const storageKey = `${entityNamePlural}Filter`;
  const [filterValues, setFilterValues] = useState(() => {
    if (!preserveFilter) return {};
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      return {};
    }
  });
  const { startJob, jobModalProps } = useJob();

  // Children: the form for a new entity is the one with an `initialEntity` prop (as in
  // SearchIndex); any other is the filter, shown in a modal by the filter icon (which
  // only appears with one). The filter gets the latest response's other fields
  // (everything but the entities and `pagination`) and the applied `values`, to start
  // its own state from. It applies its values by passing them to `onClose(values)`,
  // which closes the modal; closing the modal any other way (Escape, or clicking
  // outside it) discards them.
  const childArray = React.Children.toArray(children);
  const newEntityChild = childArray.find((child) => child.props.initialEntity);
  const filterChild = childArray.find((child) => !child.props.initialEntity);

  const newEntityForm =
    newEntityChild &&
    React.cloneElement(newEntityChild, {
      entityName,
      entityNamePlural,
      callback: () => {
        reload();
      },
    });
  const openFilter = () => setFilterModalOpen(true);
  const closeFilter = () => setFilterModalOpen(false);
  // the index request sends the values as params, alongside the search
  const applyFilter = (values) => {
    setFilterValues(values);
    setPage(1);
    closeFilter();
    if (preserveFilter) {
      localStorage.setItem(storageKey, JSON.stringify(values));
    }
  };
  // a SearchCriteria filter (it has `fields`) also needs its rows, and the entities'
  // name, to fetch the options for its modal fields from /api/<entities>/new
  const isSearchCriteria = Boolean(filterChild && filterChild.props.fields);
  const filter =
    filterChild &&
    React.cloneElement(filterChild, {
      ...responseExtras,
      ...(isSearchCriteria ? { rows: filterRows, entityNamePlural } : {}),
      values: filterValues,
      onClose: applyFilter,
    });
  const filterActive = isFilterActive(filterValues);

  // search once typing pauses, from the first page
  useEffect(() => {
    const query = searchText.trim();
    if (query === search) return;
    const timeout = window.setTimeout(() => {
      setSearch(query);
      setPage(1);
    }, debounceDelay);
    return () => window.clearTimeout(timeout);
  }, [searchText]);

  const orderColumn =
    columns.find((column) => column.name === orderColumnName) || columns[0];

  // sort by a column, from the first page; clicking the sorted column reverses it
  const clickHeader = (column) => {
    if (column.name === orderColumnName) {
      setOrderDir((dir) => (dir === "asc" ? "desc" : "asc"));
    } else {
      setOrderColumnName(column.name);
      setOrderDir(column.sortDir || "asc");
    }
    setPage(1);
  };

  // what's shown, whatever the page: the `data` params, the filter, the search and the
  // sort. The index request adds the page; the export sends just this.
  const query = {
    ...data,
    ...(filterParam ? { [filterParam]: filterValues } : filterValues),
    search,
    orderBy: orderColumn.dbName || snakeCase(orderColumn.name),
    orderDir,
  };

  useEffect(() => {
    // a slow response for an earlier search or page mustn't replace a newer one
    let stale = false;
    setSpinner(true);
    fetchEntities({
      directory,
      data: { ...query, page, perPage },
    }).then((response) => {
      if (stale) return;
      const { [arrayName]: pageEntities, pagination, ...extras } = response;
      setEntities(pageEntities);
      setResponseExtras(extras);
      setPage(pagination.page);
      setPageCount(pagination.pageCount);
      setSpinner(false);
      setLoaded(true);
    });
    return () => {
      stale = true;
    };
  }, [search, page, orderColumnName, orderDir, filterValues, reloads]);

  const reload = () => {
    setNewEntityModalOpen(false);
    setReloads((count) => count + 1);
  };

  // exports every entity matching the search and filter (on every page, not just this
  // one), then shows the job's progress; the browser downloads the file when it's done
  const clickExport = () => {
    setSpinner(true);
    sendRequest(`/api/${directory}/export`, {
      method: "POST",
      data: query,
    }).then((response) => {
      setSpinner(false);
      startJob(response.job);
    });
  };

  const addText = addButtonText || `Add ${titleCase(entityName)}`;
  const exportText = `Export ${titleCase(entityNamePlural)}`;

  // Until the first page arrives, just a spinner, centered in the nearest positioned
  // ancestor (in film-manager, the page's column). Later requests gray out the table
  // and show the spinner over it.
  if (!loaded) {
    return (
      <div className={`initial-load${embedded ? " embedded" : ""}`}>
        <Progress visible={true} />
        <style jsx>{`
          .initial-load {
            position: absolute;
            inset: 0;
          }
          .initial-load.embedded {
            position: relative;
            height: 200px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="handy-component debounced-search-index">
      {/* the heading, search bar and icons share the search bar's height and are
          centered on it; the search bar's bottom margin spaces the row from the table */}
      <div className="header-row">
        <h1>
          {headerParents ? (
            <NestedHeader
              parents={headerParents}
              text={header || titleCase(entityNamePlural)}
              linkComponent={linkComponent}
            />
          ) : (
            header || titleCase(entityNamePlural)
          )}
        </h1>
        {beforeSearchBar && (
          <div className="before-search-bar">{beforeSearchBar}</div>
        )}
        {includeSearchBar && (
          <SearchBar
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
            value={searchText}
            onClear={() => {
              // shows every result straight away, rather than after the debounce
              setSearchText("");
              if (search !== "") {
                setSearch("");
                setPage(1);
              }
            }}
            style={{ float: "none", marginBottom: 12 }}
          />
        )}
        <div className="icon-buttons">
          {/* sized in px: MUI's rem sizes come out small, as Bootstrap sets html to 10px */}
          {includeNewButton && (
            <IconButton
              onClick={() => {
                setNewEntityModalOpen(true);
              }}
              disabled={spinner}
              aria-label={addText}
              title={addText}
            >
              <AddBoxOutlinedIcon sx={{ fontSize: 26, display: "block" }} />
            </IconButton>
          )}
          {filter && (
            <IconButton
              className={filterActive ? "filter-active" : undefined}
              onClick={openFilter}
              disabled={spinner}
              aria-label="Filter"
              title={filterActive ? "Filter (active)" : "Filter"}
            >
              {/* the struck-through icon until a filter is applied */}
              {filterActive ? (
                <FilterAltIcon sx={{ fontSize: 26, display: "block" }} />
              ) : (
                <FilterAltOffIcon sx={{ fontSize: 26, display: "block" }} />
              )}
            </IconButton>
          )}
          {includeExportButton && (
            <IconButton
              onClick={clickExport}
              disabled={spinner}
              aria-label={exportText}
              title={exportText}
            >
              <FileDownloadOutlinedIcon
                sx={{ fontSize: 26, display: "block" }}
              />
            </IconButton>
          )}
        </div>
      </div>
      {/* the results, grayed out under the spinner while a request loads; or a notice
          when there are none, which stays as it is while loading */}
      {entities.length > 0 ? (
        <div className="white-box">
          <GrayedOut visible={spinner} />
          <Progress visible={spinner} />
          {/* the server sorts and filters; the table highlights the sorted column */}
          <Table
            columns={columns}
            rows={entities}
            searchText=""
            sortedColumn={orderColumnName}
            onClickHeader={clickHeader}
            links={links}
            urlPrefix={snakeCase(entityNamePlural)}
          />
          <PageLinks
            page={page}
            pageCount={pageCount}
            disabled={spinner}
            onChange={setPage}
          />
        </div>
      ) : (
        <WarningBox>No results to display.</WarningBox>
      )}
      {includeNewButton && (
        <Modal
          isOpen={newEntityModalOpen}
          onRequestClose={() => {
            setNewEntityModalOpen(false);
          }}
          contentLabel="Modal"
          style={Common.newEntityModalStyles(modalDimensions, modalRows)}
        >
          {newEntityForm}
        </Modal>
      )}
      {filter && (
        <Modal
          isOpen={filterModalOpen}
          onRequestClose={closeFilter}
          contentLabel="Filter"
          style={
            isSearchCriteria
              ? Common.searchModalStyles(filterModalDimensions, filterRows)
              : filterModalStyles(filterModalDimensions)
          }
        >
          {filter}
        </Modal>
      )}
      <JobModal {...jobModalProps} />
      <style jsx>{`
        /* more specific than the stylesheet's .handy-component .white-box (36px 32px) */
        .debounced-search-index .white-box {
          padding-top: 32px;
          padding-bottom: 32px;
        }
        /* the Table's header cells (20px): puts the header text as far above the
           divider as the first row's text is below it (22px) */
        .debounced-search-index :global(thead th) {
          padding-bottom: 19px;
          white-space: nowrap; /* each column is at least as wide as its header */
        }
        /* a minimum gap between columns: they still size to their content, but on
           a wide table (e.g. bookings) the browser shrinks them down to it, and
           without this the values in neighboring columns run together */
        .debounced-search-index :global(th:not(:last-child)),
        .debounced-search-index :global(td:not(:last-child)) {
          padding-right: 30px;
        }
        .header-row {
          display: flex;
          align-items: flex-start;
        }
        /* the search bar's height, so the text is centered on it */
        h1 {
          flex: 1;
          display: flex;
          align-items: center;
          height: 49px;
          margin: 0;
        }
        /* centered on the search bar, like the heading */
        .before-search-bar {
          display: flex;
          align-items: center;
          height: 49px; /* the search bar's height */
          margin-right: 20px;
        }
        .icon-buttons {
          display: flex;
          align-items: center;
          gap: 10px;
          height: 49px; /* the search bar's height */
          margin-left: 10px;
        }
        .icon-buttons :global(.MuiIconButton-root) {
          color: rgba(
            0,
            0,
            0,
            0.9
          ); /* near-black, like the sidebar's nav icons */
          transition: color 150ms;
        }
        /* no gray circle on hover; the icon takes the sorted column header's color */
        .icon-buttons :global(.MuiIconButton-root:hover) {
          background-color: transparent;
          color: var(--highlight-color, #000);
        }
        /* red while a filter is applied, like the table's red values */
        .icon-buttons :global(.MuiIconButton-root.filter-active),
        .icon-buttons :global(.MuiIconButton-root.filter-active:hover) {
          color: red;
        }
        .icon-buttons :global(.MuiIconButton-root.Mui-disabled) {
          color: rgba(0, 0, 0, 0.26);
        }
      `}</style>
    </div>
  );
}

// The pages to link to: the first and last, and the current page with two either side,
// with null for each gap, e.g. 1 … 4 5 [6] 7 8 … 20.
const pageItems = (page, pageCount) => {
  const pages = [
    ...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pageCount]),
  ]
    .filter((p) => p >= 1 && p <= pageCount)
    .sort((a, b) => a - b);
  return pages.reduce((items, p, index) => {
    if (index > 0 && p - pages[index - 1] > 1) {
      items.push(null);
    }
    items.push(p);
    return items;
  }, []);
};

function PageLinks({ page, pageCount, disabled, onChange }) {
  if (pageCount <= 1) {
    return null;
  }
  return (
    <nav className="page-links" aria-label="Pages">
      <button
        type="button"
        className="arrow"
        disabled={disabled || page === 1}
        onClick={() => {
          onChange(page - 1);
        }}
        aria-label="Previous page"
      >
        <ChevronLeftIcon sx={{ fontSize: 20, display: "block" }} />
      </button>
      {pageItems(page, pageCount).map((p, index) =>
        p === null ? (
          <span key={`gap-${index}`} className="gap">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={p === page ? "current" : undefined}
            disabled={disabled && p !== page}
            onClick={() => {
              if (p !== page) onChange(p);
            }}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        className="arrow"
        disabled={disabled || page === pageCount}
        onClick={() => {
          onChange(page + 1);
        }}
        aria-label="Next page"
      >
        <ChevronRightIcon sx={{ fontSize: 20, display: "block" }} />
      </button>
      <style jsx>{`
        .page-links {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          /* the same as the gap between the header's divider and the first row */
          margin-top: 10px;
          /* puts the page numbers' text as far below this divider as the last row's
             text is above it (23px): 13.5px here, plus 9.5px inside the 32px buttons */
          padding-top: 13.5px;
          border-top: 1px solid #e4e9ed;
          font-size: 12px;
        }
        button {
          min-width: 32px;
          height: 32px;
          padding: 0 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 4px;
          background: transparent;
          color: rgba(0, 0, 0, 0.9);
          cursor: pointer;
          transition: color 150ms;
        }
        button:hover:not(:disabled):not(.current) {
          color: var(--highlight-color, #000);
        }
        button.current {
          color: var(--highlight-color, #000);
          font-family: "TeachableSans-ExtraBold";
          cursor: default;
        }
        button:disabled:not(.current) {
          color: rgba(0, 0, 0, 0.26);
          cursor: default;
        }
        .gap {
          min-width: 20px;
          text-align: center;
          color: #96939b;
        }
      `}</style>
    </nav>
  );
}
