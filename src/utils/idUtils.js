import { v4 as uuidv4 } from 'uuid'

export const generateId = (prefix = '') => {
  const id = uuidv4()
  return prefix ? `${prefix}_${id.slice(0, 8)}` : id
}
