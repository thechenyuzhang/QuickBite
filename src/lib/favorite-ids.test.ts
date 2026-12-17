import { expect, it } from 'vitest'
import { parseFavoriteIds } from './favorite-ids'

it('keeps the first occurrence of each integer ID in saved order', () => {
  expect(parseFavoriteIds('[8,3,8,2.5,"3",null,9007199254740992,7]')).toEqual([8, 3, 7])
})

it('tolerates empty, malformed and incorrectly shaped data', () => {
  for (const raw of [null, '', '{', '{}', 'null']) expect(parseFavoriteIds(raw)).toEqual([])
})
