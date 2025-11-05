<template>
  <div id="app">
    <OrganizationTable
      :search-query="searchQuery"
      :sort="sort"
      :current-page="currentPage"
      :total-pages="totalPages"
      :paginated-items="paginatedItems"
      :modal-visible="modalVisible"
      :editing-item="editingItem"
      :modal-data="modalData"
      :is-modal-valid="isModalValid"
      @update:search-query="val => searchQuery = val"
      @update:current-page="val => currentPage = val"
      @sort-by="sortBy"
      @open-add-modal="openAddModal"
      @open-edit-modal="openEditModal"
      @remove-item="removeItem"
      @save-item="saveItem"
      @update:modal-visible="val => modalVisible = val"
    />
  </div>
</template>

<script setup lang="ts">
import { toRefs } from 'vue';
import OrganizationTable from '@/components/OrganizationTable.vue';
import { useOrganizations } from '@/composables/useOrganizations';

const org = useOrganizations();
const {
  searchQuery,
  sort,
  currentPage,
  totalPages,
  paginatedItems,
  modalVisible,
  editingItem,
  modalData,
  isModalValid
} = toRefs(org);

const {
  sortBy,
  openAddModal,
  openEditModal,
  saveItem,
  removeItem
} = org;
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>