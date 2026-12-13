import { createContext, useContext } from 'react'
import type { AndroidSkin } from '../../../platforms/types'

export const SkinContext = createContext<AndroidSkin>('material')

export function usePreviewSkin() {
  return useContext(SkinContext)
}
