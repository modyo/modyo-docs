export type CloneNode<T, A> = (node: T, attrs: A, mergeRef: boolean) => T

export function rootWithAttrs<T, A>(children: T[] | undefined, attrs: A, clone: CloneNode<T, A>): T[] {
  return (children ?? []).map((node) => clone(node, attrs, true))
}
