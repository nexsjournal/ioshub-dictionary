/**
 * demo 注册表：entry.demo（字符串 key）→ 演示组件。
 * 每个分类一个文件，互不干扰；新增词条时在对应分类文件里加一项。
 */
import type { ComponentType } from 'react'
import { lazyDemos } from './generated'

export type DemoComponent = ComponentType<Record<string, never>>

/** 懒加载注册表：按分类分 chunk，词条卡进入视口才下载对应分类的 demo 代码 */
export const demoRegistry = lazyDemos

export function getDemo(key: string): DemoComponent | undefined {
  return demoRegistry[key]
}

export const demoKeys = Object.keys(demoRegistry)
