interface Address {
    city: string;
    street: string;
    house: string;
  }
  
  interface Organization {
    id: string;
    name: string;
    director: string;
    phone: string;
    address: Address;
  }
  
  type SortableField = 'name' | 'director';

  class OrganizationDirectory {
    private items: Organization[] = [];
    private filteredAndSorted: Organization[] = [];
    private currentPage = 1;
    private readonly itemsPerPage = 10;
    private sortField: SortableField = 'name';
    private sortDir: 'asc' | 'desc' = 'asc';
    private editingItem: Organization | null = null;
  
    private readonly searchInput = document.getElementById('search') as HTMLInputElement;
    private readonly tbody = document.getElementById('tbody')!;
    private readonly pageInfo = document.getElementById('page-info')!;
    private readonly prevBtn = document.getElementById('prev') as HTMLButtonElement;
    private readonly nextBtn = document.getElementById('next') as HTMLButtonElement; 
  
    private readonly modal = document.getElementById('modal')!;
    private readonly overlay = document.getElementById('overlay')!;
    private readonly modalTitle = document.getElementById('modal-title')!;
    private readonly nameInput = document.getElementById('name') as HTMLInputElement;
    private readonly directorInput = document.getElementById('director') as HTMLInputElement;
    private readonly phoneInput = document.getElementById('phone') as HTMLInputElement;
    private readonly cityInput = document.getElementById('city') as HTMLInputElement;
    private readonly streetInput = document.getElementById('street') as HTMLInputElement;
    private readonly houseInput = document.getElementById('house') as HTMLInputElement;
    private readonly saveBtn = document.getElementById('save') as HTMLButtonElement;
    private readonly cancelBtn = document.getElementById('cancel')!;
  
    constructor() {
      this.initItems();
      this.bindEvents();
      this.render();
    }
  
    private initItems(): void {
      const generateId = () => Math.random().toString(36).substr(2, 9);
      this.items = [
        {
          id: generateId(),
          name: 'ООО "Вектор"',
          director: 'Иванов И.И.',
          phone: '+7 000 123 45 67',
          address: { city: 'г. Москва', street: 'ул. Ленина', house: '1' }
        },
        {
          id: generateId(),
          name: 'ИП Сидоров',
          director: 'Сидоров С.С.',
          phone: '+7 000 56 78 99',
          address: { city: 'г. Санкт-Петербург', street: 'пр. Невский', house: '2' }
        }
      ];
    }
  
    private bindEvents(): void {
      this.searchInput.addEventListener('input', () => {
        this.currentPage = 1;
        this.render();
      });
  
      document.getElementById('addBtn')!.addEventListener('click', () => this.openAddModal());
      document.getElementById('sort-name')!.addEventListener('click', () => this.setSort('name'));
      document.getElementById('sort-director')!.addEventListener('click', () => this.setSort('director'));
  
      this.prevBtn.addEventListener('click', () => {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.render();
        }
      });
  
      this.nextBtn.addEventListener('click', () => {
        if (this.currentPage < this.totalPages()) {
          this.currentPage++;
          this.render();
        }
      });
  
      this.overlay.addEventListener('click', () => this.closeModal());
      this.cancelBtn.addEventListener('click', () => this.closeModal());
      this.saveBtn.addEventListener('click', () => this.saveItem());
  
      const inputs = [this.nameInput, this.directorInput, this.phoneInput, this.cityInput, this.streetInput, this.houseInput];
      inputs.forEach(input => {
        input.addEventListener('input', () => {
          this.saveBtn.disabled = !this.isFormValid();
        });
      });
    }
  
    private setSort(field: SortableField): void {
      if (this.sortField === field) {
        this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortField = field;
        this.sortDir = 'asc';
      }
      this.currentPage = 1;
      this.render();
    }
  
    private totalPages(): number {
      return Math.ceil(this.filteredAndSorted.length / this.itemsPerPage);
    }
  
    private render(): void {
      let result = [...this.items];
      const query = this.searchInput.value.trim().toLowerCase();
      if (query) {
        result = result.filter(item => item.director.toLowerCase().includes(query));
      }
  
      result.sort((a, b) => {
        const aVal = a[this.sortField].toLowerCase();
        const bVal = b[this.sortField].toLowerCase();
        if (aVal < bVal) return this.sortDir === 'asc' ? -1 : 1;
        if (aVal > bVal) return this.sortDir === 'asc' ? 1 : -1;
        return 0;
      });
  
      this.filteredAndSorted = result;
  
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const pageItems = this.filteredAndSorted.slice(start, start + this.itemsPerPage);
  
      this.tbody.innerHTML = '';
      pageItems.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${item.name}</td>
          <td>${item.director}</td>
          <td>${item.phone}</td>
          <td>${item.address.city}, ${item.address.street}, д. ${item.address.house}</td>
          <td style="cursor:pointer;">x</td>
        `;
        tr.addEventListener('click', (e) => {
          if ((e.target as HTMLElement).closest('td:last-child')) {
            e.stopPropagation();
            this.removeItem(item.id);
          } else {
            this.openEditModal(item);
          }
        });
        this.tbody.appendChild(tr);
      });
  
      this.pageInfo.textContent = `Стр. ${this.currentPage} из ${this.totalPages()}`;
      this.prevBtn.disabled = this.currentPage === 1;
      this.nextBtn.disabled = this.currentPage === this.totalPages();
    }
  
    private openAddModal(): void {
      this.editingItem = null;
      this.modalTitle.textContent = 'Добавить организацию';
      this.nameInput.value = '';
      this.directorInput.value = '';
      this.phoneInput.value = '';
      this.cityInput.value = '';
      this.streetInput.value = '';
      this.houseInput.value = '';
      this.saveBtn.disabled = true;
      this.modal.style.display = 'block';
      this.overlay.style.display = 'block';
    }
  
    private openEditModal(item: Organization): void {
      this.editingItem = { ...item };
      this.modalTitle.textContent = 'Редактировать организацию';
      this.nameInput.value = item.name;
      this.directorInput.value = item.director;
      this.phoneInput.value = item.phone;
      this.cityInput.value = item.address.city;
      this.streetInput.value = item.address.street;
      this.houseInput.value = item.address.house;
      this.saveBtn.disabled = false;
      this.modal.style.display = 'block';
      this.overlay.style.display = 'block';
    }
  
    private closeModal(): void {
      this.modal.style.display = 'none';
      this.overlay.style.display = 'none';
    }
  
    private isFormValid(): boolean {
      return Boolean(
        this.nameInput.value &&
        this.directorInput.value &&
        this.phoneInput.value &&
        this.cityInput.value &&
        this.streetInput.value &&
        this.houseInput.value
      );
    }
  
    private saveItem(): void {
      const newItem: Organization = {
        id: this.editingItem?.id || Math.random().toString(36).substr(2, 9),
        name: this.nameInput.value,
        director: this.directorInput.value,
        phone: this.phoneInput.value,
        address: {
          city: this.cityInput.value,
          street: this.streetInput.value,
          house: this.houseInput.value
        }
      };
  
      if (this.editingItem) {
        const idx = this.items.findIndex(i => i.id === this.editingItem!.id);
        this.items[idx] = newItem;
      } else {
        this.items.push(newItem);
      }
  
      this.closeModal();
      this.render();
    }
  
    private removeItem(id: string): void {
      this.items = this.items.filter(i => i.id !== id);
      if (this.currentPage > this.totalPages()) {
        this.currentPage = this.totalPages() || 1;
      }
      this.render();
    }
  }
  
  new OrganizationDirectory();