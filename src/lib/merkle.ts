import { sha256 } from '@noble/hashes/sha2.js'

export type Hash = Uint8Array
export type Tree = Hash[][]

const encoder = new TextEncoder()

export const hashText = (text: string) => sha256(encoder.encode(text))
export const hashLeaf = (page: string) => sha256(new Uint8Array([0, ...encoder.encode(page)]))
export const hashJoin = (left: Hash, right: Hash) => sha256(new Uint8Array([1, ...left, ...right]))

export const toHex = (hash: Hash) => [...hash].map((byte) => byte.toString(16).padStart(2, '0')).join('')
export const isSameHash = (a: Hash, b: Hash) => toHex(a) === toHex(b)

export const buildTree = (pages: string[]): Tree => {
  const tree: Tree = [pages.map(hashLeaf)]
  for (let level = tree[0]; level.length > 1; level = tree[tree.length - 1]) {
    const parents: Hash[] = []
    for (let i = 0; i < level.length; i += 2) parents.push(hashJoin(level[i], level[i + 1]))
    tree.push(parents)
  }
  return tree
}

export const buildEightPageTree = (scribbled: number[]) =>
  buildTree(Array.from({ length: 8 }, (_, i) => `page ${i + 1}${scribbled.includes(i) ? ' (scribbled)' : ''}`))

export const cleanTree = buildEightPageTree([])
