// A query string in the same format as jQuery's $.param, which Rails parses into
// nested params: { a: { b: 1 }, c: [1, 2], d: [{ e: 3 }] } becomes
// a[b]=1&c[]=1&c[]=2&d[0][e]=3. (URLSearchParams can't nest.)
const isPlainObject = (value) =>
  Object.prototype.toString.call(value) === '[object Object]'

const addParams = (prefix, value, add) => {
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      if (/\[\]$/.test(prefix)) {
        add(prefix, item)
      } else {
        // objects and arrays need an index to keep their fields together
        const key = typeof item === 'object' && item != null ? index : ''
        addParams(`${prefix}[${key}]`, item, add)
      }
    })
  } else if (isPlainObject(value)) {
    Object.keys(value).forEach((name) => addParams(`${prefix}[${name}]`, value[name], add))
  } else {
    add(prefix, value)
  }
}

export const toQueryString = (params) => {
  const parts = []
  const add = (key, value) => {
    const resolved = typeof value === 'function' ? value() : value
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(resolved == null ? '' : resolved)}`)
  }
  Object.keys(params).forEach((key) => addParams(key, params[key], add))
  // spaces as +, like jQuery
  return parts.join('&').replace(/%20/g, '+')
}
