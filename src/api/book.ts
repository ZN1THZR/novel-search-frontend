// 书籍 API 接口配置

// 后端API基础地址（自动根据环境切换）
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

// 搜索参数接口
export interface BookSearchParams {
  keyword: string
  page?: number
  pageSize?: number
}

// 后端返回的书籍信息接口（与C#后端BookInfo对应）
export interface BookInfo {
  bookId: string
  bookTitle: string
  authorName: string
  coverImageUrl?: string
  bookDescription?: string
  bookCategory?: string
  latestChapter?: string
  updatedAt?: string
}

// 后端API响应接口（与C#后端ApiResponse对应）
interface ApiResponse<T> {
  isSuccess: boolean
  message: string
  data: T
}

// 前端使用的书籍结果接口
export interface BookSearchResult {
  id: string
  title: string
  author: string
  cover?: string
  description?: string
}

/**
 * 搜索书籍
 * @param params 搜索参数
 * @returns 书籍列表
 */
export async function searchBooks(params: BookSearchParams): Promise<BookSearchResult[]> {
  try {
    const queryParams = new URLSearchParams({
      searchKeyword: params.keyword,
      pageNumber: (params.page || 1).toString(),
      pageSize: (params.pageSize || 10).toString(),
    })

    const response = await fetch(`${API_BASE_URL}/Book/search?${queryParams}`)

    if (!response.ok) {
      throw new Error(`HTTP错误: ${response.status}`)
    }

    const apiResponse: ApiResponse<BookInfo[]> = await response.json()

    if (!apiResponse.isSuccess) {
      throw new Error(apiResponse.message)
    }

    // 将后端数据格式转换为前端格式
    return (apiResponse.data || []).map((book) => ({
      id: book.bookId,
      title: book.bookTitle,
      author: book.authorName,
      cover: book.coverImageUrl,
      description: book.bookDescription,
    }))
  } catch (error) {
    console.error('搜索书籍失败:', error)
    throw error
  }
}

