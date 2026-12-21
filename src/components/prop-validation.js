export function requiredChildren(props, key, component) {
  return props[key] == null ? new Error(`${component} requires children.`) : null;
}
export function optionalBoolean(props, key, component) {
  return props[key] !== undefined && typeof props[key] !== "boolean" ? new Error(`${component}.${key} must be a boolean.`) : null;
}
export function optionalString(props, key, component) {
  return props[key] !== undefined && typeof props[key] !== "string" ? new Error(`${component}.${key} must be a string.`) : null;
}
export function optionalFunction(props, key, component) {
  return props[key] !== undefined && typeof props[key] !== "function" ? new Error(`${component}.${key} must be a function.`) : null;
}
