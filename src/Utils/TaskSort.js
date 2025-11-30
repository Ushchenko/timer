export const sortMethods = {
  checked: (a, b) => Number(b.isChecked) - Number(a.isChecked),
  title: (a, b) => a.text.localeCompare(b.text),
  dateCreated: (a, b) => a.id - b.id,
};