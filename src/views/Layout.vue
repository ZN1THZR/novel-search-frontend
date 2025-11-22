<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { SearchOutlined, BookOutlined } from '@ant-design/icons-vue'

const router = useRouter()
const route = useRoute()

const selectedKey = computed(() => [route.name as string])

const menuItems = [
  {
    key: 'search',
    icon: SearchOutlined,
    label: '搜索',
    path: '/',
  },
  {
    key: 'bookshelf',
    icon: BookOutlined,
    label: '书架',
    path: '/bookshelf',
  },
]

const handleMenuClick = (path: string) => {
  router.push(path)
}
</script>

<template>
  <a-layout style="min-height: 100vh; background: #f0f5ff">
    <a-layout-header
      :style="{
        background: '#ffffff',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        padding: 0,
        position: 'sticky',
        top: 0,
        zIndex: 999,
      }"
    >
      <a-row justify="center">
        <a-col :xxl="20" :xl="22" :lg="22" :md="24" :sm="24" :xs="24">
          <a-space :size="48" align="center" style="width: 100%; padding: 0 24px">
            <a-space :size="12" align="center" style="cursor: pointer">
              <BookOutlined :style="{ fontSize: '28px', color: '#1890ff' }" />
              <a-typography-title
                :level="4"
                :style="{ margin: 0, color: '#1890ff', letterSpacing: '1px' }"
              >
                小说阅读
              </a-typography-title>
            </a-space>

            <a-menu
              v-model:selectedKeys="selectedKey"
              mode="horizontal"
              :style="{ flex: 1, lineHeight: '64px', border: 'none', background: 'transparent' }"
            >
              <a-menu-item
                v-for="item in menuItems"
                :key="item.key"
                @click="handleMenuClick(item.path)"
              >
                <component :is="item.icon" />
                {{ item.label }}
              </a-menu-item>
            </a-menu>
          </a-space>
        </a-col>
      </a-row>
    </a-layout-header>

    <a-layout-content :style="{ padding: '24px' }">
      <a-row justify="center">
        <a-col :xxl="20" :xl="22" :lg="22" :md="24" :sm="24" :xs="24">
          <RouterView />
        </a-col>
      </a-row>
    </a-layout-content>
  </a-layout>
</template>
