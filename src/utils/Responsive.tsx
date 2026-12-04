import { Dimensions } from 'react-native'

const { width, height } = Dimensions.get('window')

const DIAGONAL = Math.sqrt(width * width + height * height)

export const SCREEN_WIDTH = width
export const SCREEN_HEIGHT = height


export const wp = width       
export const hp = height      
export const dgl = DIAGONAL   