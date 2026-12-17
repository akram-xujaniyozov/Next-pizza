import { Story, StoryItem } from '@/prisma/generated/client'
import { axiosInstance } from './instance'

export type IStory = Story & {
  items: StoryItem[]
}

export const getAll = async () => {
  const { data } = await axiosInstance.get<IStory[]>('/stories')

  return data
}
