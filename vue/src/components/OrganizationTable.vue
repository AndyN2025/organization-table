<template>
  <div class="controls">
    <input
      :value="searchQuery"
      @input="onSearchInput"
      placeholder="Найти по ФИО..."
    />
    <button @click="onAddClick">Добавить</button>
  </div>

  <table>
    <thead>
      <tr>
        <th @click="onSortNameClick">
          Название
          <span v-if="sort.field === 'name'">{{ sort.dir === 'asc' ? '↑' : '↓' }}</span>
        </th>
        <th @click="onSortDirectorClick">
          ФИО директора
          <span v-if="sort.field === 'director'">{{ sort.dir === 'asc' ? '↑' : '↓' }}</span>
        </th>
        <th>Номер телефона</th>
        <th>Адрес</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="item in paginatedItems"
        :key="item.id"
        @click="onRowClick(item)"
        class="table-row"
      >
        <td>{{ item.name }}</td>
        <td>{{ item.director }}</td>
        <td>{{ item.phone }}</td>
        <td>{{ item.address.city }}, {{ item.address.street }}, д. {{ item.address.house }}</td>
        <td @click.stop="onDeleteClick(item.id)" class="delete-cell">✕</td>
      </tr>
    </tbody>
  </table>

  <div class="pagination">
    <button
      :disabled="currentPage <= 1"
      @click="onPrevPageClick"
    >
      Назад
    </button>
    <span>Стр. {{ currentPage }} из {{ totalPages }}</span>
    <button
      :disabled="currentPage >= totalPages"
      @click="onNextPageClick"
    >
      Вперёд
    </button>
  </div>

  <OrganizationForm
  v-if="modalVisible"
    :model-value="modalVisible"
    :editing-item="editingItem"
    :modal-data="modalData"
    :is-modal-valid="isModalValid"
    @update:model-value="onModalUpdate"
    @save="onSaveClick"
  />
</template>

<script setup lang="ts">
import type { Organization } from '@/types';
import OrganizationForm from './OrganizationForm.vue';

const props = defineProps<{
  searchQuery: string;
  sort: { field: string; dir: 'asc' | 'desc' };
  currentPage: number;
  totalPages: number;
  paginatedItems: Organization[];
  modalVisible: boolean;
  editingItem: Organization | null;
  modalData: Organization;
  isModalValid: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:searchQuery', value: string): void;
  (e: 'update:currentPage', value: number): void;
  (e: 'sortBy', field: keyof Organization): void;
  (e: 'openAddModal'): void;
  (e: 'openEditModal', item: Organization): void;
  (e: 'removeItem', id: string): void;
  (e: 'saveItem'): void;
  (e: 'update:modalVisible', value: boolean): void;
}>();

const onSearchInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit('update:searchQuery', target.value);
};

const onAddClick = () => {
  emit('openAddModal');
};

const onSortNameClick = () => {
  emit('sortBy', 'name');
};

const onSortDirectorClick = () => {
  emit('sortBy', 'director');
};

const onRowClick = (item: Organization) => {
  emit('openEditModal', item);
};

const onDeleteClick = (id: string) => {
  emit('removeItem', id);
};

const onPrevPageClick = () => {
  if (props.currentPage > 1) {
    emit('update:currentPage', props.currentPage - 1);
  }
};

const onNextPageClick = () => {
  if (props.currentPage < props.totalPages) {
    emit('update:currentPage', props.currentPage + 1);
  }
};

const onModalUpdate = (value: boolean) => {
  emit('update:modalVisible', value);
};

const onSaveClick = () => {
  emit('saveItem');
};
</script>

<style scoped>
.controls {
  margin-bottom: 16px;
}
.controls input,
.controls button {
  padding: 6px 10px;
  margin-right: 8px;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 10px 0;
}
th,
td {
  border: 1px solid #ccc;
  padding: 10px;
  text-align: left;
}
.table-row {
  cursor: pointer;
}
tbody tr {
  background-color: #ffffff;
}
tbody tr:nth-child(even) {
  background-color: #f8f8f8;
}
.delete-cell {
  cursor: pointer;
  color: red;
  font-weight: bold;
  text-align: center;
}
.pagination {
  margin-top: 16px;
  text-align: center;
}
.pagination button {
  margin: 0 6px;
  padding: 6px 12px;
}
</style>