/** Ask the enquiry form to preselect a kind of shoot (used by the "Ask for a quote" links). */
let picked: string | null = null
export const pickShoot = (type: string) => {
  picked = type
  window.dispatchEvent(new CustomEvent('foxey:shoot', { detail: type }))
}
/** The form loads a moment after the page, so it checks for a choice made before it was ready. */
export const pickedShoot = () => picked

/** A date chosen in "Is your date free?" is filled into the enquiry form too. */
let day: string | null = null
export const pickDate = (date: string) => {
  day = date
  window.dispatchEvent(new CustomEvent('foxey:date', { detail: date }))
}
export const pickedDate = () => day

/** Events ticked in the coverage planner are ticked in the enquiry form too. */
let events: string[] | null = null
export const pickEvents = (list: string[]) => {
  events = list
  window.dispatchEvent(new CustomEvent('foxey:events', { detail: list }))
}
export const pickedEvents = () => events
