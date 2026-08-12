import { dispatchRivEvent, type RivComponent } from '../utils/auto-init.js';

type SortDir = 'ascending' | 'descending' | 'none';

export class SortableTable implements RivComponent {
  private headers: HTMLTableCellElement[] = [];
  private tbody: HTMLTableSectionElement | null = null;
  private handlers = new Map<HTMLTableCellElement, (e: Event) => void>();

  constructor(private root: HTMLTableElement) {}

  init(): void {
    this.tbody = this.root.querySelector('tbody');
    this.headers = Array.from(
      this.root.querySelectorAll<HTMLTableCellElement>('th[data-sortable]'),
    );

    for (const header of this.headers) {
      header.setAttribute('aria-sort', 'none');
      header.tabIndex = 0;
      const handler = () => this.sortBy(header);
      header.addEventListener('click', handler);
      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.sortBy(header);
        }
      });
      this.handlers.set(header, handler);
    }
  }

  private sortBy(header: HTMLTableCellElement): void {
    if (!this.tbody) return;
    const index = header.cellIndex;
    const current = header.getAttribute('aria-sort') as SortDir;
    const next: SortDir = current === 'ascending' ? 'descending' : 'ascending';

    this.headers.forEach((h) => h.setAttribute('aria-sort', h === header ? next : 'none'));

    const rows = Array.from(this.tbody.querySelectorAll('tr'));
    const mult = next === 'ascending' ? 1 : -1;
    rows.sort((a, b) => {
      const aText = a.cells[index]?.textContent?.trim() ?? '';
      const bText = b.cells[index]?.textContent?.trim() ?? '';
      return aText.localeCompare(bText, undefined, { numeric: true }) * mult;
    });
    rows.forEach((row) => this.tbody!.appendChild(row));
    dispatchRivEvent(this.root, 'change', { column: index, direction: next });
  }

  destroy(): void {
    for (const [header, handler] of this.handlers) {
      header.removeEventListener('click', handler);
    }
    this.handlers.clear();
  }
}

export function createSortableTable(el: HTMLElement): SortableTable {
  return new SortableTable(el as HTMLTableElement);
}
