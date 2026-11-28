import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArchitectureLayerId } from '../../models/portfolio.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly languageService = inject(LanguageService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly layerTabButtons =
    viewChildren<ElementRef<HTMLButtonElement>>('heroLayerTabBtn');

  readonly contact = this.languageService.contact;
  readonly hero = computed(() => this.languageService.content().hero);

  readonly selectedLayerId = signal<ArchitectureLayerId>('ai');
  readonly isAutoCycling = signal(true);

  readonly selectedLayer = computed(() => {
    const layers = this.hero().layers;
    return layers.find((layer) => layer.id === this.selectedLayerId()) ?? layers[0];
  });

  private cycleIntervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        this.isAutoCycling.set(false);
        return;
      }

      this.startCycleTimer();
      this.destroyRef.onDestroy(() => this.clearCycleTimer());
    });
  }

  selectLayer(id: ArchitectureLayerId): void {
    this.selectedLayerId.set(id);
    this.isAutoCycling.set(false);
    this.clearCycleTimer();
  }

  onLayerTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const layers = this.hero().layers;
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % layers.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + layers.length) % layers.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = layers.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    this.selectLayer(layers[nextIndex].id);
    this.layerTabButtons()[nextIndex]?.nativeElement.focus();
  }

  toggleAutoCycle(): void {
    const nextState = !this.isAutoCycling();
    this.isAutoCycling.set(nextState);
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (nextState) {
      this.advanceLayer();
      this.startCycleTimer();
    } else {
      this.clearCycleTimer();
    }
  }

  private startCycleTimer(): void {
    this.clearCycleTimer();
    this.cycleIntervalId = setInterval(() => {
      if (this.isAutoCycling()) {
        this.advanceLayer();
      }
    }, 4500);
  }

  private clearCycleTimer(): void {
    if (this.cycleIntervalId !== null) {
      clearInterval(this.cycleIntervalId);
      this.cycleIntervalId = null;
    }
  }

  private advanceLayer(): void {
    const layers = this.hero().layers;
    const currentIndex = layers.findIndex((l) => l.id === this.selectedLayerId());
    const nextIndex = (currentIndex + 1) % layers.length;
    this.selectedLayerId.set(layers[nextIndex].id);
  }
}
