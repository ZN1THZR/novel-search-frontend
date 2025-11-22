<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Modal, message } from 'ant-design-vue'
import { DeleteOutlined, BookOutlined } from '@ant-design/icons-vue'
import { useBookshelfStore } from '../stores/bookshelf'

const router = useRouter()
const bookshelfStore = useBookshelfStore()

const books = computed(() => bookshelfStore.books)

const handleRemove = (bookId: string, bookTitle: string) => {
  Modal.confirm({
    title: '确认移除',
    content: `确定要将《${bookTitle}》从书架中移除吗？`,
    okText: '确认',
    cancelText: '取消',
    onOk() {
      bookshelfStore.removeBook(bookId)
      message.success('已从书架移除')
    },
  })
}

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}
</script>

<template>
  <a-space direction="vertical" :size="24" style="width: 100%; padding: 20px 0">
    <!-- 页面标题 -->
    <a-space direction="vertical" :size="8" align="center" style="width: 100%">
      <a-space :size="12" align="center">
        <BookOutlined :style="{ fontSize: '36px', color: '#1890ff' }" />
        <a-typography-title :level="1" :style="{ color: '#1890ff', margin: 0 }">
          我的书架
        </a-typography-title>
      </a-space>
      <a-typography-text type="secondary" :style="{ fontSize: '16px' }">
        共收藏 {{ books.length }} 本书籍
      </a-typography-text>
    </a-space>

    <!-- 书架列表 -->
    <a-row v-if="books.length > 0" :gutter="[24, 24]">
      <a-col
        v-for="book in books"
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
                <a-typography-text type="secondary" :style="{ fontSize: '12px' }">
                  添加于 {{ formatDate(book.addedAt) }}
                </a-typography-text>
              </a-space>
            </a-col>
          </a-row>
          <template #actions>
            <a-button type="text" danger @click="handleRemove(book.id, book.title)">
              <DeleteOutlined />
              移除
            </a-button>
          </template>
        </a-card>
      </a-col>
    </a-row>

    <!-- 空状态 -->
    <a-empty v-else description="书架空空如也" :style="{ marginTop: '120px' }">
      <template #image>
        <BookOutlined :style="{ fontSize: '64px', color: '#d9d9d9' }" />
      </template>
      <a-button type="primary" @click="router.push('/')"> 去搜索书籍 </a-button>
    </a-empty>
  </a-space>
</template>
