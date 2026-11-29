import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FEATURED_PROJECT_DATA } from '../../data/sections/featured-project.data';
import { MadnoliaLayerId } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';
import { CaseStudyDialogContentComponent } from '../case-study-dialog-content/case-study-dialog-content.component';

@Component({
  selector: 'app-featured-project',
  imports: [CaseStudyDialogContentComponent],
  templateUrl: './featured-project.component.html',
  styleUrl: './featured-project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturedProjectComponent {
  private readonly languageService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly modalRef =
    viewChild<ElementRef<HTMLDialogElement>>('caseStudyDialog');
  private readonly tabButtons =
    viewChildren<ElementRef<HTMLButtonElement>>('layerTabBtn');

  readonly project = this.languageService.select(FEATURED_PROJECT_DATA);
  readonly selectedTabId = signal<MadnoliaLayerId>('backend');
  readonly isModalOpen = signal(false);

  private pointerPressedOutside = false;
  private supportsDisplayTransitionCache: boolean | undefined;

  selectTab(id: MadnoliaLayerId): void {
    this.selectedTabId.set(id);
  }

  onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const tabs = this.project().tabs;
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % tabs.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    this.selectTab(nextTab.id);
    this.tabButtons()[nextIndex]?.nativeElement.focus();
  }

  openCaseStudy(): void {
    this.isModalOpen.set(true);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const dialog = this.modalRef()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.classList.remove('hiding');
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
  }

  async closeCaseStudy(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      this.isModalOpen.set(false);
      return;
    }
    const dialog = this.modalRef()?.nativeElement;
    if (!dialog || !dialog.open) {
      this.isModalOpen.set(false);
      return;
    }

    if (!this.supportsTopLayerExit()) {
      dialog.classList.add('hiding');
      const animations = dialog.getAnimations?.({ subtree: true }) ?? [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise<void>((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.classList.contains('hiding')) {
        return;
      }
      dialog.classList.remove('hiding');
    }

    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    this.isModalOpen.set(false);
  }

  onDialogCancel(event: Event): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (event.cancelable && !this.supportsTopLayerExit()) {
      event.preventDefault();
      void this.closeCaseStudy();
    }
  }

  onDialogClose(): void {
    this.isModalOpen.set(false);
  }

  onDialogPointerDown(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const dialog = this.modalRef()?.nativeElement;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    this.pointerPressedOutside = this.isOutsideDialog(event, dialog);
  }

  onDialogPointerUp(event: PointerEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const dialog = this.modalRef()?.nativeElement;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    if (this.pointerPressedOutside && this.isOutsideDialog(event, dialog)) {
      void this.closeCaseStudy();
    }
    this.pointerPressedOutside = false;
  }

  private isOutsideDialog(event: PointerEvent, dialog: HTMLDialogElement): boolean {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }

  private supportsTopLayerExit(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    if (typeof window.CSS?.supports !== 'function') {
      return false;
    }
    return window.CSS.supports('overlay', 'auto') && this.canTransitionDisplay();
  }

  private canTransitionDisplay(): boolean {
    if (this.supportsDisplayTransitionCache !== undefined) {
      return this.supportsDisplayTransitionCache;
    }
    if (
      typeof window.CSS?.supports !== 'function' ||
      !window.CSS.supports('transition-behavior', 'allow-discrete') ||
      !document.body
    ) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText =
      'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    this.supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
    probe.remove();
    return this.supportsDisplayTransitionCache;
  }
}
