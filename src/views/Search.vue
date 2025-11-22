<script setup lang="ts">
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { SearchOutlined, PlusOutlined, CheckOutlined } from '@ant-design/icons-vue'
import { useBookshelfStore } from '../stores/bookshelf'
import type { BookSearchResult } from '../api/book'

const bookshelfStore = useBookshelfStore()

const searchKeyword = ref('')
const loading = ref(false)
const searchResults = ref<BookSearchResult[]>([])

const handleSearch = async () => {
  if (!searchKeyword.value.trim()) {
    message.warning('请输入搜索关键词')
    return
  }

  loading.value = true

  try {
    const { searchBooks } = await import('../api/book')
    const results = await searchBooks({ keyword: searchKeyword.value })
    searchResults.value = results
  } catch (error) {
    message.error('搜索失败，请稍后重试')
    console.error(error)
  } finally {
    loading.value = false
  }
}

const handleAddToBookshelf = (book: BookSearchResult) => {
  const success = bookshelfStore.addBook(book)
  if (success) {
    message.success('已添加到书架')
  } else {
    message.info('该书籍已在书架中')
  }
}
</script>

<template>
  <a-space direction="vertical" :size="24" style="width: 100%; padding: 20px 0">
    <!-- 页面标题 -->
    <a-space direction="vertical" :size="8" align="center" style="width: 100%">
      <a-typography-title :level="1" :style="{ color: '#1890ff', margin: 0 }">
        发现好书
      </a-typography-title>
      <a-typography-text type="secondary" :style="{ fontSize: '16px' }">
        搜索你喜欢的小说
      </a-typography-text>
    </a-space>

    <!-- 搜索框 -->
    <a-row justify="center">
      <a-col :xxl="12" :xl="14" :lg="16" :md="20" :sm="24" :xs="24">
        <a-input-search
          v-model:value="searchKeyword"
          placeholder="输入书名或作者名"
          size="large"
          :loading="loading"
          @search="handleSearch"
        >
          <template #enterButton>
            <a-button type="primary" size="large">
              <SearchOutlined />
              搜索
            </a-button>
          </template>
        </a-input-search>
      </a-col>
    </a-row>

    <!-- 搜索结果 -->
    <div v-if="searchResults.length > 0" style="width: 100%">
      <a-space :size="12" style="margin-bottom: 24px">
        <a-typography-title :level="3" :style="{ margin: 0 }">
          搜索结果
        </a-typography-title>
        <a-tag color="blue">共 {{ searchResults.length }} 本</a-tag>
      </a-space>

      <a-row :gutter="[24, 24]">
        <a-col
          v-for="book in searchResults"
          :key="book.id"
          :xxl="12"
          :xl="12"
          :lg="12"
          :md="24"
          :sm="24"
          :xs="24"
        >
          <a-card :hoverable="true" :body-style="{ padding: '20px' }">
            <a-row :gutter="20">
              <a-col :flex="'120px'">
                <a-image
                  :src="book.cover"
                  :alt="book.title"
                  :width="120"
                  :height="160"
                  :style="{ borderRadius: '8px' }"
                />
              </a-col>
              <a-col :flex="'auto'">
                <a-space direction="vertical" :size="12" style="width: 100%">
                  <a-typography-title :level="4" :style="{ margin: 0 }">
                    {{ book.title }}
                  </a-typography-title>
                  <a-typography-text type="secondary">
                    作者：{{ book.author }}
                  </a-typography-text>
                  <a-typography-paragraph
                    :ellipsis="{ rows: 3 }"
                    :style="{ margin: 0, color: '#595959' }"
                  >
                    {{ book.description }}
                  </a-typography-paragraph>
                  <div>
                    <a-button
                      v-if="!bookshelfStore.isInBookshelf(book.id)"
                      type="primary"
                      @click="handleAddToBookshelf(book)"
                    >
                      <PlusOutlined />
                      加入书架
                    </a-button>
                    <a-button v-else disabled>
                      <CheckOutlined />
                      已在书架
                    </a-button>
                  </div>
                </a-space>
              </a-col>
            </a-row>
          </a-card>
        </a-col>
      </a-row>
    </div>

    <!-- 空状态 -->
    <a-empty
      v-else-if="!loading && searchKeyword"
      description="暂无搜索结果"
      :style="{ marginTop: '80px' }"
    />
  </a-space>
</template>
