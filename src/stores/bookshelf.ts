import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Book {
  id: string
  title: string
  author: string
  cover?: string
  description?: string
  addedAt: number
}

export const useBookshelfStore = defineStore('bookshelf', () => {
  const books = ref<Book[]>([])

  // 从 localStorage 加载书架
  const loadBooks = () => {
    const saved = localStorage.getItem('bookshelf')
    if (saved) {
      books.value = JSON.parse(saved)
    }
  }

  // 保存到 localStorage
  const saveBooks = () => {
    localStorage.setItem('bookshelf', JSON.stringify(books.value))
  }

  // 添加书籍到书架
  const addBook = (book: Omit<Book, 'addedAt'>) => {
    const exists = books.value.find((b) => b.id === book.id)
    if (!exists) {
      books.value.unshift({
        ...book,
        addedAt: Date.now(),
      })
      saveBooks()
      return true
    }
    return false
  }

  // 从书架移除书籍
  const removeBook = (bookId: string) => {
    books.value = books.value.filter((b) => b.id !== bookId)
    saveBooks()
  }

  // 检查书籍是否在书架中
  const isInBookshelf = (bookId: string) => {
    return books.value.some((b) => b.id === bookId)
  }

  // 初始化时加载
  loadBooks()

  return {
    books,
    addBook,
    removeBook,
    isInBookshelf,
  }
})
