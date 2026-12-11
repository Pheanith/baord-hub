export const PRIORITIES = {
  low: {
    id: 'low',
    label: 'Low',
    bg: '#D7E5D4',
    text: '#3B4D3A',
    dot: '#7FA87C',
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    bg: '#DCECF7',
    text: '#355064',
    dot: '#6BA7CC',
  },
  high: {
    id: 'high',
    label: 'High',
    bg: '#F4C6D0',
    text: '#5B343E',
    dot: '#D97B90',
  },
}

export const PRIORITY_ORDER = {
  high: 3,
  medium: 2,
  low: 1,
}

export const PRIORITY_LIST = [PRIORITIES.low, PRIORITIES.medium, PRIORITIES.high]
