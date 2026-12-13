import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { CommandPaletteAction } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-command-palette',
  imports: [],
  template: `
    <dialog
      #paletteDialog
      class="dialog cmd-dialog p-0 overflow-hidden"
      closedby="any"
      aria-labelledby="cmd-palette-title"
      (close)="onNativeClose()"
      (pointerdown)="onPointerDown($event)"
      (pointerup)="onPointerUp($event)"
    >
      <div class="d-flex flex-column">
        <header class="d-flex align-items-center gap-3 px-4 py-3 border-bottom bg-2">
          <span class="font-monospace fs-xs fw-bold fg-primary" aria-hidden="true">⌘K</span>
          <h1 id="cmd-palette-title" class="visually-hidden">{{ copy().title }}</h1>
          <input
            #searchInput
            type="search"
            class="cmd-input flex-grow-1 bg-transparent border-0 fg-body fs-sm"
            autofocus
            [attr.aria-label]="copy().title"
            [placeholder]="copy().searchPlaceholder"
            [value]="query()"
            (input)="onQueryInput($event)"
            (keydown)="onInputKeydown($event)"
          />
          <button
            type="button"
            class="btn-outline btn-sm theme-secondary font-monospace fs-xs"
            (click)="requestClose()"
          >
            {{ copy().closeLabel }}
          </button>
        </header>

        <div class="cmd-list p-2" role="listbox" [attr.aria-label]="copy().title">
          @for (action of filteredActions(); track action.id; let idx = $index) {
            <button
              type="button"
              role="option"
              class="cmd-row w-100 d-flex align-items-center justify-content-between gap-3 px-3 py-2 rounded-3 border-0 text-start"
              [attr.aria-selected]="activeIndex() === idx"
              [class.is-active]="activeIndex() === idx"
              (mouseenter)="activeIndex.set(idx)"
              (click)="executeAction(action)"
            >
              <span class="fs-sm fw-medium fg-body">{{ action.label }}</span>
              <span class="font-monospace fs-xs fg-2">{{ action.hint }}</span>
            </button>
          } @empty {
            <p class="font-monospace fs-xs fg-2 text-center py-5 mb-0">{{ copy().emptyLabel }}</p>
          }
        </div>
      </div>

      <div class="visually-hidden" role="status" aria-live="polite">{{ statusMessage() }}</div>
    </dialog>
  `,
  styles: `
    .cmd-dialog {
      inline-size: min(92dvw, 34rem);
      margin-block-start: min(14vh, 6rem);
      border-radius: 1rem;
      border: 1px solid rgba(110, 125, 171, 0.38);
      background-color: var(--bg-1);
      color: var(--fg-body);
    }

    .cmd-input {
      outline: none;
      min-inline-size: 0;
    }

    .cmd-list {
      max-block-size: min(55dvh, 22rem);
      overflow-y: auto;
    }

    .cmd-row {
      background: transparent;
      transition: background-color 0.12s ease;
    }

    .cmd-row.is-active,
    .cmd-row:hover {
      background-color: rgba(87, 98, 213, 0.22);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommandPaletteComponent {
  private readonly router = inject(Router);
  private readonly languageService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('paletteDialog');
  private readonly searchInputRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  readonly open = input.required<boolean>();
  readonly closed = output<void>();

  readonly copy = computed(() => this.languageService.shell().commandPalette);
  readonly query = signal('');
  readonly activeIndex = signal(0);
  readonly statusMessage = signal('');

  readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.copy().actions;
    if (!q) {
      return list;
    }
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false) ||
        (item.target?.toLowerCase().includes(q) ?? false),
    );
  });

  private pointerPressedOutside = false;

  constructor() {
    effect(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog) {
        return;
      }
      if (this.open()) {
        this.query.set('');
        this.activeIndex.set(0);
        if (!dialog.open) {
          if (typeof dialog.showModal === 'function') {
            dialog.showModal();
          } else {
            dialog.setAttribute('open', '');
          }
          queueMicrotask(() => this.searchInputRef()?.nativeElement.focus());
        }
      } else if (dialog.open) {
        this.closeDialogEl(dialog);
      }
    });
  }

  onQueryInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.query.set(value);
    this.activeIndex.set(0);
  }

  onInputKeydown(event: KeyboardEvent): void {
    const items = this.filteredActions();
    if (items.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex.update((i) => (i + 1) % items.length);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex.update((i) => (i - 1 + items.length) % items.length);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const target = items[this.activeIndex()] ?? items[0];
      if (target) {
        void this.executeAction(target);
      }
    }
  }

  async executeAction(action: CommandPaletteAction): Promise<void> {
    if (action.kind === 'route' && action.target) {
      this.requestClose();
      await this.router.navigateByUrl(action.target);
      return;
    }

    if (action.kind === 'external' && action.target && isPlatformBrowser(this.platformId)) {
      window.open(action.target, '_blank', 'noopener,noreferrer');
      this.requestClose();
      return;
    }

    if (action.kind === 'toggle-lang') {
      this.languageService.toggleLanguage();
      this.requestClose();
      return;
    }

    if (action.kind === 'download-cv' && isPlatformBrowser(this.platformId)) {
      const link = document.createElement('a');
      link.href = this.languageService.cvPdfPath();
      link.download = '';
      link.click();
      this.requestClose();
      return;
    }

    if (action.kind === 'copy-email' && isPlatformBrowser(this.platformId)) {
      try {
        await navigator.clipboard?.writeText(this.languageService.contact.email);
        this.statusMessage.set(this.languageService.contact.email);
      } catch {
        // Ignore clipboard errors in restricted environments.
      }
      this.requestClose();
    }
  }

  requestClose(): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog) {
      this.closeDialogEl(dialog);
    }
    this.closed.emit();
  }

  onNativeClose(): void {
    this.closed.emit();
  }

  onPointerDown(event: PointerEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    this.pointerPressedOutside = this.isOutside(event, dialog);
  }

  onPointerUp(event: PointerEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    if (this.pointerPressedOutside && this.isOutside(event, dialog)) {
      this.requestClose();
    }
    this.pointerPressedOutside = false;
  }

  private closeDialogEl(dialog: HTMLDialogElement): void {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  private isOutside(event: PointerEvent, dialog: HTMLDialogElement): boolean {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }
}
