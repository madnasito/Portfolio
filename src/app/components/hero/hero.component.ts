import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { HERO_DATA } from '../../data/sections/hero.data';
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

  private readonly layerTabButtons =
    viewChildren<ElementRef<HTMLButtonElement>>('heroLayerTabBtn');

  readonly contact = this.languageService.contact;
  readonly hero = this.languageService.select(HERO_DATA);
  readonly activeCvPdfPath = this.languageService.cvPdfPath;

  readonly selectedLayerId = signal<ArchitectureLayerId>('ai');
  readonly isMotionPaused = signal(false);

  readonly selectedLayer = computed(() => {
    const layers = this.hero().layers;
    return layers.find((layer) => layer.id === this.selectedLayerId()) ?? layers[0];
  });

  selectLayer(id: ArchitectureLayerId): void {
    this.selectedLayerId.set(id);
  }

  toggleMotion(): void {
    this.isMotionPaused.update((paused) => !paused);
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
}
