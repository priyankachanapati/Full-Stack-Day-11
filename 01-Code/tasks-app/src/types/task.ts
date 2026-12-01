export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
  due_date: string | null
}

export interface NewTask {
  title: string
  description: string
}
