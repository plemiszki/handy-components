import NiceSelect from 'nice-select2'

// Styled dropdowns for <select>s, via nice-select2. It hides each select (the
// `hidden-select` class, see fields.scss) and inserts a div.nice-select after it.
//
// `func` gets the select's change event, as it did with jQuery Nice Select. That
// plugin's change events never reached React, so React onChange props on these
// selects never ran (and some would break if they did). nice-select2 fires a real,
// bubbling change event, so the listener here stops it at the select to keep it
// that way.

// the old plugin's look: no search box
const OPTIONS = { searchable: false, showSelectedItems: false }

const setUpOne = (select, func) => {
  const instance = new NiceSelect(select, OPTIONS)
  // the first build ignores selections made through the DOM `selected` property,
  // which is how React marks a controlled <select>'s value; update() reads them
  instance.update()
  const listener = (e) => {
    e.stopPropagation()
    func(e)
  }
  select.addEventListener('change', listener)
  select._niceSelectChange = listener
}

const isSetUp = (select) => select.nextElementSibling?.classList.contains('nice-select')

export const destroyNiceSelect = (obj) => {
  document.querySelectorAll(obj.selector).forEach((select) => {
    select._niceSelect?.destroy()
    delete select._niceSelect
    // destroy() leaves the plugin's own change listener, which would then fail
    select.removeEventListener('change', NiceSelect.prototype.update)
    if (select._niceSelectChange) {
      select.removeEventListener('change', select._niceSelectChange)
      delete select._niceSelectChange
    }
  })
}

// rebuild every matching select's dropdown, e.g. after its options change
export const resetNiceSelect = (obj) => {
  destroyNiceSelect(obj)
  document.querySelectorAll(obj.selector).forEach((select) => setUpOne(select, obj.func))
}

// set up the matching selects that don't have a dropdown yet
export const setUpNiceSelect = (obj) => {
  document.querySelectorAll(obj.selector).forEach((select) => {
    if (!isSetUp(select)) setUpOne(select, obj.func)
  })
}
