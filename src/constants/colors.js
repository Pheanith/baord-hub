export const PASTEL_PALETTE = [
  {
    id: 'nude',
    name: 'Nude Beige',
    bg: '#E8CFC4',
    soft: '#F7EBE5',
    border: '#DEC0B3',
    text: '#48434A',
  },
  {
    id: 'blush',
    name: 'Blush Pink',
    bg: '#F4C6D0',
    soft: '#F8E1E5',
    border: '#E9B1BD',
    text: '#48434A',
  },
  {
    id: 'sky',
    name: 'Sky Blue',
    bg: '#B9DDF2',
    soft: '#DCECF7',
    border: '#9ECBE6',
    text: '#3F4750',
  },
  {
    id: 'sage',
    name: 'Sage Green',
    bg: '#D7E5D4',
    soft: '#EAF2E8',
    border: '#BFD4BB',
    text: '#424943',
  },
  {
    id: 'butter',
    name: 'Butter Cream',
    bg: '#F4E5B8',
    soft: '#FAF2D8',
    border: '#E6D29B',
    text: '#4E4738',
  },
  {
    id: 'lavender',
    name: 'Soft Lavender',
    bg: '#DFD3EE',
    soft: '#EFE8F8',
    border: '#CBBBE0',
    text: '#46414E',
  },
]

export const getColorOption = (colorId) =>
  PASTEL_PALETTE.find((c) => c.id === colorId) || PASTEL_PALETTE[0]
